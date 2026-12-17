// ------------------------------------------------------------------ registry: lessons and the shared glossary
// G: shared definitions, key -> [term, kind, definition]. Lessons add their own in lesson.defs (a lesson's own entry wins inside that lesson).
const LESSONS = {};
function LESSON(def) { LESSONS[def.id] = def; }
const G = {};
function DEFS(obj) { Object.assign(G, obj); }
