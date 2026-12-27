// Draws the pictures for the EcoGPT org page into dist/: one forest from the whole team's
// contributions, everyone's animal on the horizon, the team picture and the link buttons.
import { mkdir, rm } from 'node:fs/promises';
import { drawButtons, drawHero, drawStrip, loadTeam } from './draw.mjs';

const team = await loadTeam('');
const byDate = new Map();
for (const { cal } of team)
	for (const day of cal.days) byDate.set(day.date, (byDate.get(day.date) ?? 0) + day.count);
const first = team[0].cal;
const days = first.days.map((day) => ({ ...day, count: byDate.get(day.date) ?? 0 }));
const total = team.reduce((sum, m) => sum + m.total, 0);
const org = {
	animals: team.map((m) => m.animal),
	cal: { cols: first.cols, days, total },
	name: 'EcoGPT',
	sky: 'day',
};
const count = total.toLocaleString('en-US');
org.caption = `${count} team contributions in the last year`;

// PART draws one piece, so the slow ones can run side by side.
const parts = {
	hero: () => drawHero('dist', org),
	team: () => drawStrip('dist', team),
	links: () => drawButtons('dist', ['x', 'instagram', 'linkedin', 'huggingface', 'website']),
};
const part = process.env.PART;
if (!part) await rm('dist', { force: true, recursive: true });
await mkdir('dist', { recursive: true });
await Promise.all((part ? [part] : Object.keys(parts)).map((name) => parts[name]()));
console.info(`Drew EcoGPT: ${count} contributions by ${team.length} people.`);
