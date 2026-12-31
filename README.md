# Strange Manager for TF2

A standalone SourceMod server plugin with an `!strange` menu for equipped Strange weapons, parts, hats and miscs.

**[Download and setup →](https://nostir.github.io/strange-manager/)**

**No TF2 server yet?** On 64-bit Windows, we recommend [TF2 Server Setup](https://github.com/NoStir/strange-manager/releases/download/v1.4.0/TF2-Server-Setup-Windows.zip). Extract the ZIP to a local folder with about 20 GB free, double-click `TF2 Server.cmd` and press Enter to install. Press Enter again to start. It downloads the dedicated server through SteamCMD and installs Metamod, SourceMod, SteamWorks and Strange Manager. See the [setup guide](docs/guides/windows-setup/README.txt) for joining and inviting friends. Offline setup checks passed. A fresh install and live join still need testing.

Four server bundles and two source-only packages are available in **[Releases](https://github.com/NoStir/strange-manager/releases/tag/v1.4.0)**: Windows and Linux, each with or without bundled SourceMod + Metamod. The four server bundles include SteamWorks, setup guides and source/license material. The two source-only packages contain source and build scripts; bring your own SourceMod, Metamod and SteamWorks API.

Linux32/64 is a test release. Compilation, static binding and package checks have passed; live Linux loading and saved inventory changes still need testing.

## Setup on an existing server

1. Choose your platform. Use the full bundle for a fresh framework installation, or the smaller package if compatible SourceMod/Metamod are already installed.
2. Follow the README in that ZIP. Stop the server before replacing loaded native extensions. Preserve existing configuration and compatible frameworks.
3. Restart normally, check extension/plugin status, spawn and type `!strange`.

For assisted setup, give your agent **the chosen ZIP and its `AI-Setup-README.txt`**. Reporting requires an alive authenticated enemy human. The count is per selected counter; the default shared budget is 20 batch envelopes per second, with up to 480 nested reports in each envelope, subject to a 14,408-byte packet cap and server frames.

## Website maintenance

GitHub Pages publishes `main:/docs`. The site is static HTML/CSS/JavaScript with no package manager, build tool, external fonts or analytics. Binary ZIPs are release assets, not Git objects. The source for the distributed plugin and its dependencies is included in the packages; this repository contains the download website.

For a new release, verify the Windows installer’s pinned bundle URL and SHA-256 first. Upload the installer, four server bundles and two source-only ZIPs before linking them. Update the download links, sizes and checksums in `docs/index.html`, `docs/downloads.json`, `docs/SHA256SUMS.txt` and the matching guides under `docs/guides/`. Keep the Windows installer guide separate from the four pairs of manual and AI setup guides. Distinguish offline tests from live checks and avoid promising that every counter persists.

Website source is MIT licensed. Bundled plugin and third-party components retain their respective licenses and notices inside each ZIP.

The backpack-inspired website headings use self-hosted [Lilita One](https://github.com/google/fonts/tree/main/ofl/lilitaone) by Juan Montoreano, under the [SIL Open Font License 1.1](docs/assets/fonts/OFL.txt). The font and its original license are included under `docs/assets/fonts/`. This is a community design inspired by TF2, not a Valve interface or font.
