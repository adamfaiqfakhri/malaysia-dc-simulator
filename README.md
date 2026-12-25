# Malaysia Data Centre Grid & IRR Simulator

[![The simulator at today's settings, RM635M short of a 9% return](media/screenshot.jpg)](media/launch-video.mp4)

**[Open the live site](https://adamfaiqfakhri.github.io/malaysia-dc-simulator/)** · [Watch the launch video](media/launch-video.mp4) (voice: elevenlabs.io). It shows an earlier design of the page. The model is the same.

Does a data centre in Peninsular Malaysia earn its target return over 15 years? Change the rent, power and policy settings and see. It joins the electricity bill, line by line, to a project finance model.

**Educational model. Not a TNB quote, legal guidance or investment advice.**

## What it shows

| Case | NPV | Equity IRR | Lowest debt cover | Power rate |
|---|---|---|---|---|
| Today (100 MW, rent RM1,280 per kW a month) | -RM635M | 7.7% | 0.76x | 62.2 sen/kWh |
| Fuel surcharge at 7.98 sen | -RM800M | 6.5% | 0.70x | 65.2 sen/kWh |
| 7.98 sen and the new connection charge, monthly | -RM978M | 5.4% | 0.32x | 65.2 sen/kWh |
| Rent RM1,600 per kW a month | +RM1.08B | 18.3% | 1.34x | 62.2 sen/kWh |

At today's settings the rent must reach about RM1,398 per kW a month to earn the 9% target.

## Run it

Open `index.html` in a browser. There is nothing to install. The 3D view loads three.js from a CDN, so it needs internet. Everything else works offline.

`node test.mjs` checks the model against seven known results.

## The model

- **Power bill:** energy, capacity and network charges, fuel surcharge (AFA), the 1.6% renewable energy levy, optional 8% service tax, and renewable supply (CRESS).
- **Connection charge (CLC):** paid on reserved grid capacity that is not used, for the first 6 years.
- **Finance:** three-year ramp-up, straight-line depreciation, company tax, and a 12-year loan at 5.5%. It gives NPV, project and equity IRR, debt cover and payback.
- **Lease:** either the operator pays for power, or the tenant does and 92% is passed on.

| Input | Value |
|---|---|
| TNB RP4 HV Ultra energy | 55.18 sen peak, 51.09 sen off-peak |
| Capacity and network | RM21.76 and RM23.06 per kW a month |
| Fuel surcharge | 3.79 sen in December 2026. 7.98 sen is a forecast for January 2027 |
| Connection charge | RM8.50 per kW, or the RM89.64 announced on 3 December 2026 |
| Renewable supply (CRESS) | 49 sen, a modelled figure |
| Water | RM5.34 per m3 |

Figures are as of 25 December 2026. Sources are listed at the bottom of the page.

## Limits

- Not published yet: the start date and billing basis of the RM89.64 charge, the size at which the HV Ultra tariff applies, whether service tax covers data centre power, spare grid capacity by substation, and the final 30% renewable rules.
- Cooling is one yearly average (PUE). It does not vary with weather or load.
- Not tested in Safari or on a real phone.

## Privacy

No accounts, cookies or tracking. Your settings are saved in your own browser. The 3D library comes from jsDelivr, which can see that your browser asked for it.

## Licence

[MIT](LICENSE) © 2026 Adam Faiq ([@adamfaiqfakhri](https://github.com/adamfaiqfakhri)), except the narration in the launch video. That was made on ElevenLabs' free plan, so it is for non-commercial use, and "elevenlabs.io" must be in the title wherever the video is published. The embedded Archivo typeface is under the SIL Open Font License 1.1, in `third-party-licences.txt`.
