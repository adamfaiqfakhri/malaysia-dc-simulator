// Checks the finance model inside index.html against known results. Run: node test.mjs
import fs from 'node:fs';
import assert from 'node:assert/strict';
const html = fs.readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const engine = html.match(/<script>\n(\/\* Tariff constants[\s\S]*?)<\/script>/)[1];
const { runSimulation, DEFAULT_STATE } = new Function(engine + ';return {runSimulation, DEFAULT_STATE}')();
const { PRESET } = new Function(`const NET='triple_net_passthrough';${html.match(/const PRESET=[\s\S]*?\}\};/)[0]}return {PRESET}`)();

const monthly = { afaSen: 7.98, clcMode: 'new_89_64_monthly_shortfall' };
// settings, NPV (RM million), equity IRR %, lowest debt cover, power rate (sen/kWh)
const cases = {
  'today, 100 MW': [{}, -635, 7.7, 0.76, 62.2],
  'today, 50 MW': [{ itLoadMw: 50 }, -318, 7.7, 0.76, 62.2],
  'fuel surcharge 7.98': [{ afaSen: 7.98 }, -800, 6.5, 0.70, 65.2],
  'fuel 7.98 and new monthly charge': [monthly, -978, 5.4, 0.32, 65.2],
  'rent RM1,600': [{ leaseRate: 1600 }, 1080, 18.3, 1.34, 62.2],
  'policy shock preset': [PRESET.shock, -1890, -2.4, 0.26, 65.2],
  '100% renewable preset': [PRESET.green, -647, 9.2, 0.79, 56.3],
};
for (const [name, [change, npv, irr, cover, rate]] of Object.entries(cases)) {
  const s = runSimulation({ ...DEFAULT_STATE, ...change });
  const near = (got, want, by, what) => assert.ok(Math.abs(got - want) <= by, `${name}: ${what} is ${got}, expected ${want}`);
  near(s.npvProject / 1e6, npv, Math.abs(npv) >= 1000 ? 5.01 : 0.51, 'NPV');
  near(s.activeIrr * 100, irr, 0.051, 'equity IRR');
  near(s.minDscr, cover, 0.0051, 'debt cover');
  near(s.steadyPower.blendedPowerSenPerKwh, rate, 0.051, 'power rate');
}
console.log(`${Object.keys(cases).length} cases passed`);
