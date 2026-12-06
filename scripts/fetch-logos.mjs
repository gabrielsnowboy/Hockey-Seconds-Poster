// Downloads NHL.com's official vector (SVG) team logos into logos/{TEAM}.svg so the app can draw them
// sharp at any size. Run by .github/workflows/rosters.yml; also works locally with Node 18+:
//   node scripts/fetch-logos.mjs
import { writeFile, mkdir } from 'node:fs/promises';

const TEAMS = ['ANA','BOS','BUF','CGY','CAR','CHI','COL','CBJ','DAL','DET','EDM','FLA','LAK','MIN','MTL','NSH',
               'NJD','NYI','NYR','OTT','PHI','PIT','SJS','SEA','STL','TBL','TOR','UTA','VAN','VGK','WSH','WPG'];
await mkdir('logos', { recursive: true });
let ok = 0;
for (const t of TEAMS) {
  try {
    const r = await fetch(`https://assets.nhle.com/logos/nhl/svg/${t}_light.svg`, { headers: { 'User-Agent': 'secondspots' } });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const svg = await r.text();
    if (!/<svg[\s>]/i.test(svg)) throw new Error('not an SVG');
    await writeFile(`logos/${t}.svg`, svg); ok++; console.log(`${t}: saved`);
  } catch (e) { console.warn(`${t}: ${e.message}`); }
  await new Promise(res => setTimeout(res, 150));
}
console.log(`Saved ${ok} of ${TEAMS.length} logos`);
