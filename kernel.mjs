// kernel.mjs
// Pure helper library – no I/O, no imports

/**
 * Safely parse a JSON‑encoded konomi build spec.
 * @param {string} text – raw file contents
 * @returns {{ok:boolean, data?:object, why?:string}}
 */
export function parseSpec(text) {
  if (typeof text !== "string") {
    return { ok: false, why: "input must be a string" };
  }
  const trimmed = text.trim();
  if (!trimmed) {
    return { ok: false, why: "spec is empty" };
  }
  try {
    const data = JSON.parse(trimmed);
    if (typeof data !== "object" || data === null) {
      return { ok: false, why: "spec must be a JSON object" };
    }
    return { ok: true, data };
  } catch (e) {
    return { ok: false, why: "invalid JSON" };
  }
}

/**
 * Validate that a spec object contains the minimal keys we need.
 * @param {object} spec
 * @returns {{ok:boolean, why?:string}}
 */
export function validateSpec(spec) {
  if (typeof spec !== "object" || spec === null) {
    return { ok: false, why: "spec must be an object" };
  }
  const required = ["project", "owner", "deliverables"];
  for (const key of required) {
    if (!(key in spec)) {
      return { ok: false, why: `missing required field "${key}"` };
    }
  }
  if (!Array.isArray(spec.deliverables) || spec.deliverables.length === 0) {
    return { ok: false, why: "deliverables must be a non‑empty array" };
  }
  return { ok: true };
}

/**
 * Build a 5‑phase consulting outline from a validated spec.
 * Phase order: Discover → Define → Design → Deploy → Deliver
 * @param {object} spec – validated spec object
 * @returns {string}
 */
export function buildOutline(spec) {
  const phases = [
    {
      name: "Discover",
      verb: "listen",
      goal: `understand ${spec.project} context`,
    },
    {
      name: "Define",
      verb: "clarify",
      goal: `agree on success criteria with ${spec.owner}`,
    },
    {
      name: "Design",
      verb: "prototype",
      goal: `draft ${spec.deliverables.length} deliverable concepts`,
    },
    {
      name: "Deploy",
      verb: "implement",
      goal: `build the agreed deliverables`,
    },
    {
      name: "Deliver",
      verb: "handoff",
      goal: `transfer ownership and capture lessons`,
    },
  ];

  const lines = phases.map(
    (p) => `* ${p.name} – ${p.verb.toUpperCase()}: ${p.goal}`
  );
  return lines.join("\n");
}

/**
 * High‑level helper: take raw spec text and return a ready‑to‑copy outline.
 * @param {string} rawSpec
 * @returns {{ok:boolean, outline?:string, why?:string}}
 */
export function generateOutline(rawSpec) {
  const parsed = parseSpec(rawSpec);
  if (!parsed.ok) return { ok: false, why: parsed.why };
  const valid = validateSpec(parsed.data);
  if (!valid.ok) return { ok: false, why: valid.why };
  const outline = buildOutline(parsed.data);
  return { ok: true, outline };
}
