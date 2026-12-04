type Customer = {
  id: string;
  defaultEmailAddress: {emailAddress: string; marketingState: string} | null;
};
type Outcome = "confirmed" | "pending" | "unavailable";
type GraphQL = <T>(query: string, variables: Record<string, unknown>) => Promise<T>;

const shop = "smuvkt-u2.myshopify.com";
const endpoint = `https://${shop}/admin/api/2026-10/graphql.json`;
const fields = "id defaultEmailAddress { emailAddress marketingState }";

const lookup = `query FindNewsletterCustomer($query: String!) {
  customers(first: 3, query: $query) { nodes { ${fields} } }
}`;
const readBack = `query ConfirmNewsletterCustomer($id: ID!) {
  customer(id: $id) { ${fields} }
}`;
const create = `mutation CreateNewsletterCustomer($input: CustomerInput!) {
  customerCreate(input: $input) { customer { id } userErrors { field } }
}`;
const update = `mutation SetNewsletterConsent($input: CustomerEmailMarketingConsentUpdateInput!) {
  customerEmailMarketingConsentUpdate(input: $input) { userErrors { field } }
}`;

export function adminClient(accessToken: string): GraphQL {
  return async function <T>(query: string, variables: Record<string, unknown>): Promise<T> {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {"Content-Type": "application/json", "X-Shopify-Access-Token": accessToken},
      body: JSON.stringify({query, variables}),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) throw new Error("shopify_http");
    const result = await response.json() as {data?: T; errors?: unknown[]};
    if (!result.data || result.errors?.length) throw new Error("shopify_graphql");
    return result.data;
  };
}

function isExact(customer: Customer, email: string) {
  return customer.defaultEmailAddress?.emailAddress?.toLowerCase() === email;
}
export async function subscribe(graphql: GraphQL, email: string): Promise<Outcome> {
  const confirm = async (id: string) => {
    const {customer} = await graphql<{customer: Customer | null}>(readBack, {id});
    if (!customer || !isExact(customer, email)) return "unavailable";
    return customer.defaultEmailAddress?.marketingState === "SUBSCRIBED" ? "confirmed"
      : customer.defaultEmailAddress?.marketingState === "PENDING" ? "pending" : "unavailable";
  };
  const existing = async () => {
    const {customers} = await graphql<{customers: {nodes: Customer[]}}>(lookup, {
      query: `email:"${email}"`, // Validated before lookup: no quoting or search operators.
    });
    const exact = customers.nodes.filter((c) => isExact(c, email));
    if (exact.length > 1) throw new Error("ambiguous_newsletter_customer");
    return exact[0];
  };
  const consent = {
    marketingState: "SUBSCRIBED",
    marketingOptInLevel: "SINGLE_OPT_IN",
    consentUpdatedAt: new Date().toISOString(),
  };
  let customer = await existing();
  if (!customer) {
    const result = await graphql<{customerCreate: {customer: {id: string} | null; userErrors: unknown[]}}>(
      create, {input: {email, emailMarketingConsent: consent}},
    );
    if (!result.customerCreate.userErrors.length && result.customerCreate.customer) {
      return confirm(result.customerCreate.customer.id);
    }
    // Shopify owns uniqueness. Re-read on a rejected create (e.g. simultaneous signup).
    // If Shopify hasn't indexed a concurrent create yet, fail closed; a later retry is safe.
    customer = await existing();
    if (!customer) return "unavailable";
  }
  const state = customer.defaultEmailAddress?.marketingState;
  if (state === "SUBSCRIBED" || state === "PENDING") return confirm(customer.id);
  if (state !== "UNSUBSCRIBED" && state !== "NOT_SUBSCRIBED") return "unavailable";
  const result = await graphql<{customerEmailMarketingConsentUpdate: {userErrors: unknown[]}}>(update, {
    input: {customerId: customer.id, emailMarketingConsent: consent},
  });
  return result.customerEmailMarketingConsentUpdate.userErrors.length ? "unavailable" : confirm(customer.id);
}
