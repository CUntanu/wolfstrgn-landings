import {initBotId} from "botid/client/core";
import {NEWSLETTER_PATH} from "./lib/newsletter/shared";

// Vercel routes its verification scripts on preview and production, not loopback.
// The server never writes to Shopify from a local run.
const loopback = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
if (!loopback && process.env.NEXT_PUBLIC_NEWSLETTER_STATIC !== "1") {
  initBotId({protect: [{path: NEWSLETTER_PATH, method: "POST"}]});
}
