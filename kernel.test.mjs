import { test, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as K from './kernel.mjs';
import { parseSpec, validateSpec, buildOutline, generateOutline } from './kernel.mjs';

// kernel.test.mjs
// No import statements – the test runner injects the globals and the exports

test("parseSpec – happy path", () => {
  const src = '{"project":"Alpha","owner":"Bob","deliverables":["doc"]}';
  const res = parseSpec(src);
  assert.equal(res.ok, true);
  assert.deepEqual(res.data, {
    project: "Alpha",
    owner: "Bob",
    deliverables: ["doc"],
  });
});

test("parseSpec – bad JSON", () => {
  const res = parseSpec('{"project":}');
  assert.equal(res.ok, false);
  assert.equal(res.why, "invalid JSON");
});

test("parseSpec – null JSON value", () => {
  const src = "null";
  const res = parseSpec(src);
  assert.equal(res.ok, false);
  assert.equal(res.why, "spec must be a JSON object");
});

test("validateSpec – missing field", () => {
  const spec = { project: "X", owner: "Y" };
  const res = validateSpec(spec);
  assert.equal(res.ok, false);
  assert.equal(res.why, 'missing required field "deliverables"');
});

test("validateSpec – null input", () => {
  const res = validateSpec(null);
  assert.equal(res.ok, false);
  assert.equal(res.why, "spec must be an object");
});

test("validateSpec – empty deliverables", () => {
  const spec = { project: "X", owner: "Y", deliverables: [] };
  const res = validateSpec(spec);
  assert.equal(res.ok, false);
  assert.equal(res.why, "deliverables must be a non‑empty array");
});

test("buildOutline – produces 5 phases", () => {
  const spec = {
    project: "Z",
    owner: "C",
    deliverables: ["a", "b"],
  };
  const out = buildOutline(spec);
  const lines = out.split("\n");
  assert.equal(lines.length, 5);
  assert.match(lines[0], /Discover/);
  assert.match(lines[4], /Deliver/);
});

test("generateOutline – full integration, bad input", () => {
  const bad = "";
  const res = generateOutline(bad);
  assert.equal(res.ok, false);
  assert.equal(res.why, "spec is empty");
});
