import test from "node:test";
import assert from "node:assert/strict";
import { loadConfigs, validateConfigs } from "./config-validation.js";
import { parseConfig } from "../src/utils/parseConfig.js";

test("current configuration and asset references are valid", () => {
  assert.deepEqual(validateConfigs(loadConfigs()), []);
});

test("JSONC supports comments without corrupting strings", () => {
  const source = '{ // heading\n "url": "https://example.com/*keep*/", /* note */ "value": 1 }';
  assert.equal(parseConfig(source, "theme.jsonc", true).url, "https://example.com/*keep*/");
  assert.throws(() => parseConfig(source, "content.json"), /content.json:1:/);
});

test("missing required fields report their file and location", () => {
  const config = loadConfigs();
  delete config["hero.json"].primaryLinks;
  assert.match(validateConfigs(config).join("\n"), /hero.json.*primaryLinks/);
});

test("duplicate publication IDs and unknown preview IDs are rejected", () => {
  const config = loadConfigs();
  config["publications.json"][1].id = config["publications.json"][0].id;
  config["publication-previews.json"].unknown = { template: "basic" };
  const errors = validateConfigs(config).join("\n");
  assert.match(errors, /duplicate ID/);
  assert.match(errors, /unknown: no publication/);
});

test("publications without custom previews are valid", () => {
  const config = loadConfigs();
  config["publication-previews.json"] = {};
  assert.deepEqual(validateConfigs(config), []);
});

test("missing assets are rejected", () => {
  const config = loadConfigs();
  assert.match(validateConfigs(config, () => false).join("\n"), /asset not found/);
});

test("unknown configuration keys are rejected", () => {
  const config = loadConfigs();
  config["education.json"].enable = true;
  assert.match(validateConfigs(config).join("\n"), /additionalProperty.*enable/);
});

test("a minimal basic paper preview remains valid", () => {
  const config = loadConfigs();
  const id = config["publications.json"][0].id;
  config["publication-previews.json"][id] = { template: "basic", abstractExpanded: true };
  assert.deepEqual(validateConfigs(config), []);
});
