// Jednorazowe „znajdź i zamień” w polach Content i Schema JSON tabeli Articles 2 (Airtable).
// Schema JSON jest w zakresie, żeby FAQ i opisy w danych strukturalnych nie rozjeżdżały się z treścią.
// Zamiany: scripts/airtable-replacements.json [{ "from": "...", "to": "..." }].
// DRY_RUN=1 tylko pokazuje, co by się zmieniło.
const fs = require('fs');
const KEY = process.env.AIRTABLE_API_KEY;
const BASE = 'appB0MrrpweuNvlQd';
const TABLE = 'tblVmE09QT6aSY0YN';
const FIELDS = ['Content', 'Schema JSON'];
const DRY = process.env.DRY_RUN === '1';
const reps = JSON.parse(fs.readFileSync(__dirname + '/airtable-replacements.json', 'utf8'));
if (!KEY) { console.error('Missing AIRTABLE_API_KEY'); process.exit(1); }
if (!reps.length) { console.log('Brak zamian.'); process.exit(0); }
const api = (path, opts = {}) => fetch(`https://api.airtable.com/v0/${BASE}/${TABLE}${path}`, {
  ...opts, headers: { Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
}).then(async r => { const j = await r.json(); if (!r.ok) throw new Error(r.status + ' ' + JSON.stringify(j)); return j; });
(async () => {
  let recs = [], offset;
  do {
    const j = await api(`?pageSize=100&fields[]=Content&fields[]=Schema%20JSON&fields[]=Title${offset ? '&offset=' + offset : ''}`);
    recs = recs.concat(j.records); offset = j.offset;
  } while (offset);
  const changes = [];
  for (const r of recs) {
    const fields = {};
    for (const FIELD of FIELDS) {
      const old = r.fields[FIELD] || ''; let s = old;
      for (const { from, to } of reps) s = s.split(from).join(to);
      if (s !== old) fields[FIELD] = s;
    }
    if (Object.keys(fields).length) changes.push({ id: r.id, title: r.fields.Title, fields });
  }
  console.log(`Rekordów: ${recs.length}, do zmiany: ${changes.length}${DRY ? ' (DRY RUN)' : ''}`);
  changes.forEach(c => console.log(' -', c.id, c.title));
  if (DRY) return;
  for (let i = 0; i < changes.length; i += 10) {
    await api('', { method: 'PATCH', body: JSON.stringify({ records: changes.slice(i, i + 10).map(({ id, fields }) => ({ id, fields })) }) });
  }
  console.log('Zapisano.');
})().catch(e => { console.error(e.message); process.exit(1); });
