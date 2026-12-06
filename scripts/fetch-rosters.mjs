// Downloads every NHL team's current roster from NHL.com's public JSON endpoint
// (https://api-web.nhle.com/v1/roster/{TEAM}/current) and saves a compact rosters.json
// next to index.html. Run by .github/workflows/rosters.yml; also works locally with Node 18+:
//   node scripts/fetch-rosters.mjs
import { writeFile } from 'node:fs/promises';

const TEAMS = ['ANA','BOS','BUF','CGY','CAR','CHI','COL','CBJ','DAL','DET','EDM','FLA','LAK','MIN','MTL','NSH',
               'NJD','NYI','NYR','OTT','PHI','PIT','SJS','SEA','STL','TBL','TOR','UTA','VAN','VGK','WSH','WPG'];
const slim = (arr, g) => (arr || []).map(p => ({
  first: p.firstName?.default || '', last: p.lastName?.default || '',
  num: p.sweaterNumber ?? null, pos: p.positionCode || '', goalie: g || undefined,
}));

const out = { source: 'api-web.nhle.com/v1/roster/{TEAM}/current', updated: new Date().toISOString(), teams: {} };
for (const t of TEAMS) {
  try {
    const r = await fetch(`https://api-web.nhle.com/v1/roster/${t}/current`, { headers: { 'User-Agent': 'hockey-seconds-poster' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    out.teams[t] = [...slim(j.forwards), ...slim(j.defensemen), ...slim(j.goalies, true)];
    console.log(`${t}: ${out.teams[t].length} players`);
  } catch (e) { console.warn(`${t}: ${e.message}`); }
  await new Promise(res => setTimeout(res, 250));   // be gentle with the API
}
if (Object.keys(out.teams).length < 20) { console.error('Too many teams failed; keeping the old rosters.json'); process.exit(1); }
await writeFile('rosters.json', JSON.stringify(out));
console.log(`Saved rosters.json with ${Object.keys(out.teams).length} teams`);
