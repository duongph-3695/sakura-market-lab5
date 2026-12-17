// Tiện ích dùng chung: đọc field / item của GitHub Project và ghi giá trị field qua `gh project item-edit`.
import { execFileSync } from 'node:child_process';

export const OWNER = 'duongph-3695';
export const NUMBER = '2';
export const PROJECT_ID = 'PVT_kwHODrBdyc4BwJig';
export const REPO = 'duongph-3695/sakura-market-lab5';

export const gh = (args) => execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();

export function loadProject() {
  const fields = JSON.parse(gh(['project', 'field-list', NUMBER, '--owner', OWNER, '--format', 'json'])).fields;
  const iterField = fields.find((f) => f.type === "ProjectV2IterationField");
  if (iterField) iterField.iterations = JSON.parse(gh(["api", "graphql", "-f", `query={ node(id:"${iterField.id}"){ ... on ProjectV2IterationField { configuration { iterations { id title startDate } } } } }`, "--jq", ".data.node.configuration.iterations"]));
  const items = JSON.parse(gh(['project', 'item-list', NUMBER, '--owner', OWNER, '--limit', '200', '--format', 'json'])).items;
  const field = (name) => fields.find((f) => f.name === name) ?? (() => { throw new Error('missing field ' + name); })();
  const itemByIssue = Object.fromEntries(items.map((i) => [i.content.number, i]));
  return { fields, items, field, itemByIssue };
}

export function setField(itemId, field, value) {
  const base = ['project', 'item-edit', '--project-id', PROJECT_ID, '--id', itemId, '--field-id', field.id];
  if (field.type === 'ProjectV2SingleSelectField') {
    const opt = field.options.find((o) => o.name === value);
    if (!opt) throw new Error(`option ${value} not in ${field.name}`);
    return gh([...base, '--single-select-option-id', opt.id]);
  }
  if (field.type === 'ProjectV2IterationField') {
    const it = field.configuration?.iterations?.find((x) => x.title === value) ?? field.iterations?.find((x) => x.title === value);
    if (!it) throw new Error(`iteration ${value} not found`);
    return gh([...base, '--iteration-id', it.id]);
  }
  if (field.type === 'ProjectV2Field' && typeof value === 'number') return gh([...base, '--number', String(value)]);
  return gh([...base, '--text', String(value)]);
}
