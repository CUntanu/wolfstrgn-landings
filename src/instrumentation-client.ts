import {initBotId} from "botid/client/core";
import {NEWSLETTER_PATH} from "./lib/newsletter/shared";

if (process.env.NEXT_PUBLIC_NEWSLETTER_STATIC !== "1") {
  initBotId({protect: [{path: NEWSLETTER_PATH, method: "POST"}]});
}
