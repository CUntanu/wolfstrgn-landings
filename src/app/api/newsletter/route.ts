import {checkBotId} from "botid/server";
import {handleSignup} from "@/lib/newsletter/request";
import {adminClient, subscribe} from "@/lib/newsletter/shopify";

export const runtime = "nodejs";
export const maxDuration = 30;

export function POST(request: Request) {
  const token = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
  // Do not turn native double opt-in into single opt-in. Enable only after
  // checking the live Shopify setting explicitly; unknown/mismatched fails closed.
  const configured = process.env.VERCEL === "1" && !!token && process.env.SHOPIFY_NEWSLETTER_OPT_IN === "single";
  return handleSignup(request, {
    configured,
    human: async () => {
      const result = await checkBotId({advancedOptions: {checkLevel: "basic"}});
      return result.isHuman && !result.isBot && !result.bypassed;
    },
    save: (email) => subscribe(adminClient(token!), email),
  });
}
