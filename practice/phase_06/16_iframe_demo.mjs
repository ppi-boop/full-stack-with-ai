// Phase 6, Topic 16 (see it): a header is a note, and the browser obeys it.
// Run:  cd practice/phase_06 && npm install && node 16_iframe_demo.mjs   (stop with Ctrl + C)
// Then open the two "bad website" links it prints.
import express from "express";
import helmet from "helmet";

const SHOP_PAGE = `<!doctype html><meta charset="utf-8"><title>Shop</title>
<body style="font-family:sans-serif;padding:16px;background:#fff7e6">
<h2>My Shop</h2><p>Your account page.</p><button>Delete my account</button></body>`;

// Shop 1: plain Express, no safety notes.
const plainShop = express();
plainShop.get("/", (req, res) => res.type("html").send(SHOP_PAGE));

// Shop 2: the same page, with helmet() adding the safety notes.
const safeShop = express();
safeShop.use(helmet());
safeShop.get("/", (req, res) => res.type("html").send(SHOP_PAGE));

// The bad website: it puts a shop inside its own page (an iframe).
const badSite = express();
const badPage = (shopUrl, title) => `<!doctype html><meta charset="utf-8"><title>Bad website</title>
<body style="font-family:sans-serif;padding:16px">
<h2>${title}</h2>
<p>This is the BAD website. The box below shows a shop inside it:</p>
<iframe src="${shopUrl}" width="420" height="220" style="border:2px solid red"></iframe></body>`;
badSite.get("/plain", (req, res) => res.type("html").send(badPage("http://127.0.0.1:4605/", "Shop WITHOUT safety notes")));
badSite.get("/safe", (req, res) => res.type("html").send(badPage("http://127.0.0.1:4607/", "Shop WITH helmet()")));

plainShop.listen(4605, "127.0.0.1");
badSite.listen(4606, "127.0.0.1");
safeShop.listen(4607, "127.0.0.1", () => {
  console.log("Open these two links and compare the red boxes:");
  console.log("  http://127.0.0.1:4606/plain");
  console.log("  http://127.0.0.1:4606/safe");
});
