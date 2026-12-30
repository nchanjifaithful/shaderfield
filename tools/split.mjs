// Reads shaderfield.js and takes it apart into units: every top-level statement, every table entry and every helper,
// with the names each one uses. tools/build.mjs turns the units into modules and lets esbuild put them back together.
import { parse } from "acorn";

const isFn = (n) => /Function/.test(n.type);
const children = (n) => Object.entries(n).flatMap(([k, v]) => (k === "type" || !v || typeof v !== "object" ? [] : Array.isArray(v) ? v.filter((x) => x && x.type) : v.type ? [v] : []));

// Every name a pattern declares
export function bound(p, out = []) {
  if (!p) return out;
  if (p.type === "Identifier") out.push(p.name);
  else if (p.type === "ObjectPattern") p.properties.forEach((q) => bound(q.type === "RestElement" ? q.argument : q.value, out));
  else if (p.type === "ArrayPattern") p.elements.forEach((q) => bound(q, out));
  else if (p.type === "AssignmentPattern") bound(p.left, out);
  else if (p.type === "RestElement") bound(p.argument, out);
  return out;
}

// Names a piece of code uses but does not declare, the ones it assigns, and the members it reads from them
export function free(root) {
  const uses = new Set(), sets = new Set(), members = new Map();
  const declare = (list, into) => list.forEach((s) => { if (s.type === "VariableDeclaration") s.declarations.forEach((d) => bound(d.id).forEach((x) => into.add(x))); else if ((s.type === "FunctionDeclaration" || s.type === "ClassDeclaration") && s.id) into.add(s.id.name); });
  const walk = (n, scopes, parent) => {
    if (!n) return;
    const known = (x) => scopes.some((s) => s.has(x));
    if (n.type === "Identifier") {
      if (parent && ((parent.type === "MemberExpression" && parent.property === n && !parent.computed) || ((parent.type === "Property" || parent.type === "MethodDefinition" || parent.type === "PropertyDefinition") && parent.key === n && !parent.computed && !parent.shorthand) || /^(Labeled|Break|Continue)Statement$/.test(parent.type))) return;
      if (!known(n.name)) uses.add(n.name); return;
    }
    if (n.type === "AssignmentExpression" || n.type === "UpdateExpression") { const t = n.left || n.argument; (t.type === "Identifier" ? [t.name] : /Pattern/.test(t.type) ? bound(t) : []).forEach((x) => { if (!known(x)) { sets.add(x); uses.add(x); } }); }
    if (n.type === "MemberExpression" && n.object.type === "Identifier" && !n.computed && !known(n.object.name)) { if (!members.has(n.object.name)) members.set(n.object.name, new Set()); members.get(n.object.name).add(n.property.name); }
    if (isFn(n)) {
      const own = new Set(n.type === "ArrowFunctionExpression" ? [] : ["arguments"]); n.params.forEach((p) => bound(p).forEach((x) => own.add(x))); if (n.id && n.type === "FunctionExpression") own.add(n.id.name);
      const vars = (m) => { if (m !== n && isFn(m)) return; if (m.type === "VariableDeclaration" && m.kind === "var") declare([m], own); children(m).forEach(vars); }; vars(n);
      const next = [own, ...scopes]; n.params.forEach((p) => walk(p, next, n)); walk(n.body, next, n); return;
    }
    if (n.type === "BlockStatement" || n.type === "StaticBlock") { const own = new Set(); declare(n.body, own); n.body.forEach((s) => walk(s, [own, ...scopes], n)); return; }
    if (n.type === "SwitchStatement") { const own = new Set(); n.cases.forEach((c) => declare(c.consequent, own)); walk(n.discriminant, scopes, n); n.cases.forEach((c) => walk(c, [own, ...scopes], n)); return; }
    if (/^For/.test(n.type)) { const own = new Set(), head = n.init || n.left; if (head && head.type === "VariableDeclaration") declare([head], own); children(n).forEach((c) => walk(c, [own, ...scopes], n)); return; }
    if (n.type === "CatchClause") { const own = new Set(bound(n.param)); walk(n.body, [own, ...scopes], n); return; }
    if (n.type === "ClassExpression" && n.id) scopes = [new Set([n.id.name]), ...scopes];
    children(n).forEach((c) => walk(c, scopes, n));
  };
  walk(root, [], null);
  const top = new Set(); declare([root], top); top.forEach((x) => { uses.delete(x); sets.delete(x); });
  if (root.type === "VariableDeclarator") bound(root.id).forEach((x) => { uses.delete(x); sets.delete(x); });
  return { uses, sets, members };
}

const PACKS = ["TOOLS", "UI", "KT", "SCROLL", "DETAIL", "LIVING", "EDIT", "REELS", "THEMING", "BUILDER", "TOUCH", "HANDS"];
const TABLES = ["CAMERA", "GRADES", "FX", "LIGHT", "ART", "BG"];
const LAST = new Set(["ORDER", "STYLES", "PARAM_KEYS", "HELPERS", "motion", "scoped", "BASE_URL"]);   // written by the build instead

export function split(source) {
  const ast = parse(source, { ecmaVersion: 2022 }), cut = (n) => source.slice(n.start, n.end);
  const body = ast.body.find((n) => n.type === "ExpressionStatement" && n.expression.type === "CallExpression").expression.callee.body.body;
  const units = [], effects = new Map(), helpers = new Map(), kit = new Map();
  const root = { names: new Map(), up: null, label: "top" };
  const unit = (scope, code, node, names = [], extra = {}) => { const u = { id: units.length, scope, code, names, ...free(node), needs: new Set(), effect: false, ...extra }; units.push(u); names.forEach((x) => scope.names.set(x, u)); return u; };
  const merge = (into, code, node) => { const f = free(node); into.code += "\n" + code; f.uses.forEach((x) => into.uses.add(x)); f.sets.forEach((x) => into.sets.add(x)); f.members.forEach((m, k) => into.members.set(k, new Set([...(into.members.get(k) || []), ...m]))); };
  const entries = (obj, what) => obj.properties.map((p) => { if (p.type !== "Property" || p.computed) throw new Error(`${what}: only plain entries can be split`); return [p.key.name ?? p.key.value, p]; });
  const isCallTo = (n, a, b) => n.type === "CallExpression" && n.callee.type === "MemberExpression" && cut(n.callee) === a && n.arguments[0]?.name === b;

  function take(list, scope, pack) {
    for (let s of list) {
      if (s.type === "FunctionDeclaration" || s.type === "ClassDeclaration") { unit(scope, cut(s), s, [s.id.name]); continue; }
      if (s.type === "VariableDeclaration") {
        for (const d of s.declarations) {
          const names = bound(d.id), name = names[0];
          if (!pack && names.some((x) => LAST.has(x))) continue;
          if (!pack && PACKS.includes(name)) { const inner = { names: new Map(), up: root, label: name }; take(d.init.callee.body.body, inner, name); continue; }
          if (!pack && name === "EFFECTS") { unit(scope, "const EFFECTS = {};", { type: "EmptyStatement" }, ["EFFECTS"]); entries(d.init, name).forEach(([id, p]) => effects.set(id, unit(scope, `EFFECTS[${JSON.stringify(id)}] = ({ ${cut(p)} })[${JSON.stringify(id)}];`, p.value, [], { effect: true }))); [...effects.values()].forEach((u) => u.uses.add("EFFECTS")); continue; }
          if (!pack && TABLES.includes(name)) { tables.set(name, entries(d.init, name)); continue; }
          if (pack && d.init?.type === "Identifier" && d.init.name === "KIT") { names.forEach((x) => scope.names.set(x, { alias: x })); continue; }   // const { make, … } = KIT
          unit(scope, `${s.kind} ${cut(d)};`, d, names);
        }
        continue;
      }
      if (s.type === "ReturnStatement" && pack) continue;
      if (s.type === "IfStatement" && !pack && s.consequent.type === "ReturnStatement") continue;
      if (s.type === "ForInStatement" && !pack && TABLES.includes(s.right.name)) {
        const T = s.right.name, add = unit(scope, `function add${T}(${T}) { ${cut(s)} }`, s, [`add${T}`]); add.uses.delete(T);
        tables.get(T).forEach(([id, p]) => { const u = unit(scope, `add${T}({ ${cut(p)} });`, p.value, [], { effect: true }); u.uses.add(`add${T}`); effects.set(id, u); }); continue;
      }
      if (s.type === "ForInStatement" && !pack && s.right.name === "HELPERS") continue;
      if (s.type === "ExpressionStatement") {
        const e = s.expression;
        if (e.type === "Literal") continue;
        if (isCallTo(e, "Object.assign", "EFFECTS")) { entries(e.arguments[1], "EFFECTS").forEach(([id, p]) => { const u = unit(scope, `EFFECTS[${JSON.stringify(id)}] = ({ ${cut(p)} })[${JSON.stringify(id)}];`, p.value, [], { effect: true }); u.uses.add("EFFECTS"); effects.set(id, u); }); continue; }
        if (isCallTo(e, "Object.assign", "KIT")) { entries(e.arguments[1], "KIT").forEach(([id]) => kit.set(id, scope)); continue; }
        if (e.type === "AssignmentExpression" && e.left.type === "MemberExpression") {
          let o = e.left; while (o.type === "MemberExpression") o = o.object;
          if (cut(e.left).startsWith("window.Shaderfield") || cut(e).startsWith("Object.keys(EFFECTS)")) continue;
          if (cut(e.left) === `KIT.${e.left.property.name}`) { kit.set(e.left.property.name, scope); continue; }
          if (pack && e.left.object.type === "Identifier" && !e.left.computed && /^[A-Z]$/.test(o.name)) { const n = e.left.property.name, u = unit(scope, cut(s), s, [], { effect: true, member: `${o.name}.${n}` }); (scope.members ||= new Map()).set(`${o.name}.${n}`, u); u.holder = o.name; helpers.set(n, u); continue; }
          const mine = pack && e.left.object.type === "MemberExpression" && helpers.get(e.left.object.property.name); if (mine) { merge(mine, cut(s), s); continue; }   // D.uiTheme.list = …
          const to = scope.names.get(o.name); if (to) { merge(to, cut(s), s); continue; }
        }
        if (cut(e).startsWith("Object.keys(EFFECTS)")) continue;
      }
      // Anything else changes something declared earlier: it stays with the first name of that kind that it sets or fills
      const f = free(s), to = [...f.sets, ...f.uses].map((x) => scope.names.get(x)).find((u) => u && !u.alias);
      if (s.type === "IfStatement" && !pack && /customElements/.test(cut(s.test))) { element = unit(scope, cut(s), s, [], { effect: true }); continue; }
      if (!to) throw new Error("Cannot place: " + cut(s).slice(0, 90)); merge(to, cut(s), s);
    }
  }
  const tables = new Map(); let element = null; take(body, root, null);

  // Top-level functions that are helpers: whatever HELPERS lists by name
  const list = body.find((s) => s.type === "VariableDeclaration" && s.declarations[0].id.name === "HELPERS").declarations[0].init.properties;
  for (const p of list) if (p.type === "Property") { const u = root.names.get(p.value.name); if (!u) throw new Error("Unknown helper " + p.value.name); helpers.set(p.key.name, { from: u, name: p.value.name }); }

  // Point every used name at the unit that declares it
  const find = (scope, x) => { for (let s = scope; s; s = s.up) { const u = s.names.get(x); if (u) return u.alias ? find(kit.get(u.alias), u.alias) : [u, x]; } return null; };
  // Units that assign a shared variable belong with its declaration
  const lead = new Map(), head = (u) => { while (lead.has(u)) u = lead.get(u); return u; };
  for (const u of units) for (const x of u.sets) { const t = find(u.scope, x); if (t) { const a = head(t[0]), b = head(u); if (a !== b) { if (u.effect) throw new Error(`${u.member || u.code.slice(0, 60)} assigns the shared variable ${x}`); lead.set(b, a); } } }
  for (const u of units) {
    u.links = new Map(); for (const x of u.uses) { if (x === "KIT") { [...(u.members.get("KIT") || [])].forEach((m) => { const t = find(kit.get(m), m); u.needs.add(head(t[0])); (u.kit ||= new Map()).set(m, t[0]); }); continue; } const t = find(u.scope, x); if (t) u.links.set(x, head(t[0])); }
    for (const [o, ms] of u.members) for (const m of ms) { const t = u.scope.members?.get(`${o}.${m}`); if (t && t !== u) u.needs.add(t); }
  }
  const groups = new Map(); units.forEach((u) => { const h = head(u); if (!groups.has(h)) groups.set(h, []); groups.get(h).push(u); });
  return { units, groups, effects, helpers, element, root, head };
}
