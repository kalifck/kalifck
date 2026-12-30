<a href="workshop/"><img src="assets/workshop.svg" width="100%" alt="Salam, I'm Charif. @kalifck from Morocco. Visit the workshop cat."></a>

<p align="center">
  <strong>I write Python. Sometimes it comes off a 3D printer.</strong><br>
  <a href="https://kalifck.github.io/cad-ergo-benchmarks/viewer/sharp123_viewer.html">Take a model for a spin</a> &nbsp;·&nbsp;
  <a href="https://x.com/charifcorp">@charifcorp</a> &nbsp;·&nbsp;
  <a href="https://app.ens.domains/charif.eth">charif.eth</a>
</p>

<p align="center">
  <a href="https://github.com/kalifck/PromptPrism"><picture><source media="(max-width: 700px)" srcset="assets/compact/prism.svg"><img src="assets/prism.svg" alt="PromptPrism checks whether an AI coding agent skipped tests." width="48%"></picture></a>&nbsp;&nbsp;<a href="https://github.com/kalifck/FlowCast"><picture><source media="(max-width: 700px)" srcset="assets/compact/flow.svg"><img src="assets/flow.svg" alt="FlowCast finds similar price charts and plots what followed." width="48%"></picture></a>
</p>

<p align="center">
  <a href="https://github.com/kalifck/ChronosArchiver"><picture><source media="(max-width: 700px)" srcset="assets/compact/chronos.svg"><img src="assets/chronos.svg" alt="ChronosArchiver keeps your browser history searchable on your device." width="48%"></picture></a>&nbsp;&nbsp;<a href="https://github.com/kalifck/cad-ergo-benchmarks"><picture><source media="(max-width: 700px)" srcset="assets/compact/cad.svg"><img src="assets/cad.svg" alt="CAD Ergo benchmarks compare two ways to draw the same clamp arm sketch in Python." width="48%"></picture></a>
</p>

<p align="center">
  <a href="https://github.com/kalifck/ToggleClamp123"><picture><source media="(max-width: 700px)" srcset="assets/compact/toggle.svg"><img src="assets/toggle.svg" alt="ToggleClamp123 is a printable clamp with an 83-degree swing." width="48%"></picture></a>&nbsp;&nbsp;<a href="https://github.com/kalifck/tokenomics-engine"><picture><source media="(max-width: 700px)" srcset="assets/compact/token.svg"><img src="assets/token.svg" alt="Tokenomics Engine compares token unlocks with estimated market depth." width="48%"></picture></a>
</p>

<details>
<summary><strong>Under the hood</strong> &nbsp;·&nbsp; Code, screenshots and demos</summary>

### When “done” needs a second opinion

Suppose the test runner exits cleanly because all 12 tests were skipped. **[PromptPrism](https://github.com/kalifck/PromptPrism)** calls that [`UNVERIFIED`](https://github.com/kalifck/PromptPrism/blob/main/scripts/bb_test.py#L898-L906). The checks run with the Python standard library.

### What happened the last time a chart looked like this?

[**FlowCast**](https://github.com/kalifck/FlowCast) matches the last 14 candles against historical price moves, then [plots what came next](https://github.com/kalifck/FlowCast/blob/main/engine/analogs.py#L838-L847). I use [**tokenomics-engine**](https://github.com/kalifck/tokenomics-engine) for a different question. How big is the next token unlock compared with [estimated market depth](https://github.com/kalifck/tokenomics-engine/blob/main/api_service.py#L717-L762)?

[![FlowCast showing BTC order flow and historical price paths](assets/screens/flowcast.webp)](https://github.com/kalifck/FlowCast)

### That tab I closed six months ago

If my data fits on my machine, it stays there. [**ChronosArchiver**](https://github.com/kalifck/ChronosArchiver) saves Chrome history in IndexedDB. Try `site:github.com is:vault` to dig up older GitHub visits.

### Same part, 41 fewer lines

I drew a clamp arm profile twice in Python. The [**CAD Ergo benchmark**](https://github.com/kalifck/cad-ergo-benchmarks/tree/main/case_studies/01_sharp123) checks whether the shorter sketch changes the solid. [Compare the two assemblies in 3D](https://kalifck.github.io/cad-ergo-benchmarks/viewer/sharp123_viewer.html) and switch on the difference view.

[![Original Sharp123 assembly in magenta and the rewritten model in mint green](assets/screens/sharp123.webp)](https://kalifck.github.io/cad-ergo-benchmarks/viewer/sharp123_viewer.html)

[**ToggleClamp123**](https://github.com/kalifck/ToggleClamp123) is a separate, printable mechanism. [Watch the handle move](https://github.com/kalifck/ToggleClamp123/blob/main/assets/toggle_clamp_demo.gif) from +45° to −38° as the plunger slides.

</details>

<details>
<summary><strong>Open the parts drawer</strong> &nbsp;·&nbsp; Five more experiments</summary>

- [SolarCalculatorMorocco](https://github.com/kalifck/SolarCalculatorMorocco) estimates how long rooftop solar takes to pay for itself in Morocco.
- [object-showcase](https://github.com/kalifck/object-showcase) turns a single configuration into three hardware storefronts. [Try the demo](https://kalifck.github.io/object-showcase/).
- [openmac-antigravity](https://github.com/kalifck/openmac-antigravity) puts several coding agents to work on the same CAD model.
- [Uniswap V3 LP Range Indicator](https://github.com/kalifck/Uniswap-V3-LP-Range-Indicator) explores when to move a liquidity range and when to leave it alone.
- [Parametric One-Time Mouthpieces](https://github.com/kalifck/Parametric-One-Time-Mouthpieces) prints a whole batch on a snap-off sheet. Engineering priorities must be respected.

**Mint tea fund** · [charif.eth](https://app.ens.domains/charif.eth) · `0xA3f17d559900FEA12C18C184C2483E53626FED62`

</details>

<a href="workshop/"><img width="100%" src="https://raw.githubusercontent.com/kalifck/kalifck/output/after-hours.svg" alt="A year of GitHub activity in a Moroccan skyline. A mint snake follows the lit windows. Misha is on the roof."></a>

<details>
<summary><strong>Pet the cat</strong></summary>

Meet **Misha**. She supervises the printer. She is also small enough to fit on your keys.

[![Misha, a pixel cat keyring with a coral collar and a loop in her tail](assets/misha.svg)](workshop/misha.stl)

[**View the STL in 3D**](workshop/misha.stl) &nbsp;·&nbsp; [Edit the OpenSCAD source](workshop/misha.scad) &nbsp;·&nbsp; [Print notes](workshop/)

</details>

<p align="center"><sub>Salam from Morocco &nbsp;·&nbsp; Keep the magic smoke inside.</sub></p>
