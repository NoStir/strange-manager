# Strange Manager for TF2

A standalone SourceMod server plugin with an `!strange` menu for equipped Strange weapons, parts, hats and miscs. No SMAK client or TF2Attributes required.

**[Download and setup →](https://nostir.github.io/strange-manager/)**

Four packages are available in **[Releases](https://github.com/NoStir/strange-manager/releases/tag/v1.3.0)**: Windows and Linux, each with or without bundled SourceMod + Metamod. All include SteamWorks, the normal README, an AI setup guide and source/license material.

Linux32/64 is a test release. Compilation, static binding and package checks have passed; live Linux loading and saved inventory changes still need testing. Report submissions do not confirm saved credit; not every detected counter has demonstrated persistence.

## Setup

1. Choose your platform. Use the full bundle for a fresh framework installation, or the smaller package if compatible SourceMod/Metamod are already installed.
2. Follow the README in that ZIP. Stop the server before replacing loaded native extensions. Preserve existing configuration and compatible frameworks.
3. Restart normally, check extension/plugin status, spawn and type `!strange`.

For assisted setup, give your agent **the chosen ZIP and its `AI-Setup-README.txt`**. Reporting requires an alive authenticated enemy human. The count is per selected counter; the default shared budget is 20 reports per second, subject to server frames.

## Website maintenance

GitHub Pages publishes `main:/docs`. The site is static HTML/CSS/JavaScript with no package manager, build tool, external fonts or analytics. Binary ZIPs are release assets, not Git objects. The source for the distributed plugin and its dependencies is included in the packages; this repository contains the download website.

For a new release, update `docs/downloads.json`, the four links/sizes/checksums in `docs/index.html`, version labels, `docs/SHA256SUMS.txt` and the matching guides under `docs/guides/`. Upload the release assets before linking a new version. Preserve the distinction between Windows owner observations and Linux live acceptance. Do not imply that all detected counters persist.

Website source is MIT licensed. Bundled plugin and third-party components retain their respective licenses and notices inside each ZIP.

The backpack-inspired website headings use self-hosted [Lilita One](https://github.com/google/fonts/tree/main/ofl/lilitaone) by Juan Montoreano, under the [SIL Open Font License 1.1](docs/assets/fonts/OFL.txt). The font and its original license are included under `docs/assets/fonts/`. This is a community design inspired by TF2, not a Valve interface or font.
