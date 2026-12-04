import test from "node:test";
import assert from "node:assert/strict";
import {handleSignup} from "../src/lib/newsletter/request.ts";
import {subscribe} from "../src/lib/newsletter/shopify.ts";

const email = "test@example.com";
const fake = (state) => ({id:"gid://shopify/Customer/1",defaultEmailAddress:{emailAddress:email,marketingState:state}});
function send(data={}, headers={}) {
  return new Request("https://preview.example/api/newsletter",{
    method:"POST",
    headers:{origin:"https://preview.example",host:"preview.example","sec-fetch-site":"same-origin","content-type":"application/json",...headers},
    body:JSON.stringify({email:" Test@Example.COM ",consent:true,website:"",...data}),
  });
}
const opts = {configured:true, human:async()=>true, save:async (address)=>{assert.equal(address,email);return "confirmed";}};
test("valid request confirms only the confirmed provider result",async()=>{
  const r=await handleSignup(send(),opts);
  assert.equal(r.status,200);assert.deepEqual(await r.json(),{result:"confirmed"});
  assert.equal(r.headers.get("cache-control"),"no-store");
});
test("accepts same-origin browsers that omit Origin, but rejects a foreign referrer", async () => {
  const request = send({}, {referer:"https://preview.example/"});
  request.headers.delete("origin");
  assert.equal((await handleSignup(request,opts)).status,200);
  const foreign = send({}, {referer:"https://other.example/"});
  foreign.headers.delete("origin");
  assert.equal((await handleSignup(foreign,opts)).status,403);
});
test("rejects no consent, invalid emails, oversized body, bots, no config and cross-origin before touching Shopify",async()=>{
  const config={...opts,save:async()=>{assert.fail("Unexpected write");}};
  for (const [req,o,status] of [
    [send({consent:false}),config,400],
    [send({email:'a" OR b@example.com'}),config,400],
    [send({junk:"a".repeat(2200)}),config,400],
    [send({website:"spam"}),config,403],
    [send(),{...config,human:async()=>false},403],
    [send(),{...config,configured:false},503],
    [send({}, {origin:"https://not-preview.example"}),config,403],
    [send({}, {"sec-fetch-site":"cross-site"}),config,403],
  ]) assert.equal((await handleSignup(req,o)).status,status);
});
test("does not claim success on pending, rejected or timed out providers",async()=>{
  for (const [save,status] of [[async()=>"pending",409],[async()=>"unavailable",503],[async()=>{throw Error("offline");},503]]) {
    assert.equal((await handleSignup(send(),{...opts,save})).status,status);
  }
});
test("creates once, reads back consent, retries without duplicate creation or consent writes",async()=>{
  let state, writes=0, reads=0;
  const gql=async(query,varb)=>{
    if(query.includes("FindNewsletterCustomer"))return {customers:{nodes:state?[fake(state)]:[]}};
    if(query.includes("CreateNewsletterCustomer")){
      writes++;assert.equal(varb.input.emailMarketingConsent.marketingOptInLevel,"SINGLE_OPT_IN");state="SUBSCRIBED";
      return {customerCreate:{customer:{id:fake(state).id},userErrors:[]}};
    }
    if(query.includes("ConfirmNewsletterCustomer")) { reads++; return {customer:fake(state)}; }
    assert.fail(query);
  };
  assert.equal(await subscribe(gql,email),"confirmed");
  assert.equal(await subscribe(gql,email),"confirmed");
  assert.equal(writes,1);
  assert.equal(reads,2);
});
test("reuses customer after a duplicate race or new explicit consent; leaves pending intact",async()=>{
  let state="UNSUBSCRIBED";
  const gql=async(query,vars)=>{
    if(query.includes("FindNewsletterCustomer"))return {customers:{nodes:[fake(state)]}};
    if(query.includes("ConfirmNewsletterCustomer"))return {customer:fake(state)};
    assert.ok(query.includes("SetNewsletterConsent"));
    assert.equal(vars.input.customerId,fake(state).id);
    state="SUBSCRIBED";
    return {customerEmailMarketingConsentUpdate:{userErrors:[]}};
  };
  assert.equal(await subscribe(gql,email),"confirmed");
  state="PENDING";
  assert.equal(await subscribe(gql,email),"pending");
  let looks=0;
  const concurrent=async(query)=>{
    if(query.includes("FindNewsletterCustomer"))return {customers:{nodes:looks++?[fake("SUBSCRIBED")]:[]}};
    if(query.includes("CreateNewsletterCustomer"))return {customerCreate:{customer:null,userErrors:[{field:["email"]}]}};
    if(query.includes("ConfirmNewsletterCustomer"))return {customer:fake("SUBSCRIBED")};
    assert.fail(query);
  };
  assert.equal(await subscribe(concurrent,email),"confirmed");
});
test("write receipt without persisted Shopify subscription is not success",async()=>{
  const gql=async(query)=>{
    if(query.includes("FindNewsletterCustomer"))return {customers:{nodes:[]}};
    if(query.includes("CreateNewsletterCustomer"))return {customerCreate:{customer:{id:fake("").id},userErrors:[]}};
    if(query.includes("ConfirmNewsletterCustomer"))return {customer:fake("NOT_SUBSCRIBED")};
    assert.fail(query);
  };
  assert.equal(await subscribe(gql,email),"unavailable");
});
