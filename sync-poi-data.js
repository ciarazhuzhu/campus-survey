#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const root = __dirname;
const zh = JSON.parse(fs.readFileSync(path.join(root, "poi-regions-chinese.json"), "utf8"));
const en = JSON.parse(fs.readFileSync(path.join(root, "poi-regions-english.json"), "utf8"));

const block =
  "    const POI_CONFIG = " +
  JSON.stringify({ zh, en }, null, 2).split("\n").map((line, i) => (i === 0 ? line : "    " + line)).join("\n") +
  ";";

const indexPath = path.join(root, "index.html");
let html = fs.readFileSync(indexPath, "utf8");
const start = "    // POI_CONFIG_START\n";
const end = "    // POI_CONFIG_END\n";
const i0 = html.indexOf(start);
const i1 = html.indexOf(end);
if (i0 < 0 || i1 < 0 || i1 <= i0) {
  console.error("POI_CONFIG markers not found in index.html");
  process.exit(1);
}
html = html.slice(0, i0 + start.length) + block + "\n" + html.slice(i1);
fs.writeFileSync(indexPath, html);
console.log("Embedded poi-regions-chinese.json and poi-regions-english.json into index.html");
