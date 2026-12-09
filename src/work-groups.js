/* The ways into the work: used by the filter bar in Selected Work and by the Work menu in the drawer,
   so both always list the same groups with the same counts. Links look like /#work/live. */
import { content as c } from './content.js';

// which projects have a case study page (file names only, nothing is loaded here)
const CASE_IDS = new Set(Object.keys(import.meta.glob('./cases/*.json')).map((f) => f.match(/([\w-]+)\.json$/)[1]));
export const hasCase = (id) => CASE_IDS.has(id);

// projects show once they have somewhere to go: a live site or their code
export const PROJECTS = c.projects.filter((p) => p.link || p.repo);

// [key, label, menu note, test]. "Live" is the opening view.
const DEFS = [
  ['live', 'Live', 'Live projects', 'Real products people use today. Try them', (p) => p.featured],
  ['all', 'All', 'All work', 'Everything, with more live sites from my GitHub', () => true],
  ['case', 'Case studies', 'Case studies', 'Problems, decisions and fixes, project by project', (p) => hasCase(p.id)],
  ['client', 'Client work', null, null, (p) => p.cat === 'client' && !p.extra],
  ['product', 'Products', null, null, (p) => p.cat === 'product' && !p.extra],
  ['tool', 'Open source', 'Open source', 'Tools other developers can build with', (p) => p.cat === 'tool'],
  ['lab', 'Motion lab', 'Motion lab', 'Interactive and animated experiments', (p) => p.cat === 'lab'],
];

export const GROUPS = DEFS
  .map(([k, label, menu, note, test]) => ({ k, label, menu, note, items: PROJECTS.filter(test) }))
  .filter((g) => g.items.length);

// the menu shows the groups that have a menu label
export const MENU_GROUPS = GROUPS.filter((g) => g.menu);

// read "#work/<key>" from the address, if it names a group
export const groupFromHash = (hash = location.hash) => {
  const m = hash.match(/^#work\/([\w-]+)/);
  return m && GROUPS.some((g) => g.k === m[1]) ? m[1] : null;
};
