Strange Manager 1.4.0 - Windows TF2 dedicated server bundle
BATCHED REPORTING IN 1.4.0
Every menu-selected equipped weapon, part, hat or misc score event uses
the same 1097 sender. It repeats omitted-increment +1 entries for the
selected item and events. sm_strange_reports_per_second keeps its old
name but now means shared envelopes/sec (default20);
sm_strange_batch_entries defaults480. The packet cap is14,408 bytes,
so fewer entries can fit. Status counts attempts, not saved credits.

Players open !strange to select equipped Strange weapons, hats/miscs and their
installed counters/parts, tick several counters, choose a count PER counter,
review and Start. Kills + Headshots at 10 each queues 20 nested +1 reports in one 1097 envelope.
Reporting requires a spawned authenticated player and an alive enemy human.

INCLUDED
- Strange Manager menu 1.4.0, native reader 1.2.0 (x86 and x64), schema,
  editable gamedata, plugin/native source and SDK/license notices.
- SteamWorks 1.2.167 for SourceMod1.12 Windows, both DLLs and its include.
- dependencies/mmsource-1.12.0-git1231-windows.zip
- dependencies/sourcemod-1.12.0-git7265-windows.zip
- AI-Setup-README.txt and dependencies/README.txt with detailed install steps.
- Third-party licenses, matching upstream sources/submodules and provenance.
These are the tested framework builds, not a claim that they are the newest.
The TF2 server/game itself and Linux binaries are not included.

SETUP
1. Stage/unpack this outer ZIP. You still need an existing WINDOWS TF2
   dedicated-server installation. Preserve its launcher, architecture and ports.
2. Stop the server through its normal console/service before replacing DLLs.
   For a fresh setup, extract the bundled Metamod archive into tf/, then the
   SourceMod archive into tf/. Preserve each archive's directory structure.
   If compatible Metamod/SourceMod already work, skip those dependency archives.
   For an existing runtime upgrade, back up and follow dependencies/README.txt;
   do not overwrite admin settings, configs, other plugins or newer gamedata.
3. Copy this outer ZIP's required addons/ files into tf/. Keep x64 subfolders.
   Include addons/sourcemod/gamedata/smak_strange_reader.txt. Preserve compatible
   existing SteamWorks; otherwise install its bundled files while stopped.
   Do not replace the entire tf/addons directory. Do not copy the source/,
   third-party/ or dependencies/ folders into addons/. No compilation is needed.
4. In tf/cfg/sourcemod/smak_strange.cfg, use these defaults unless customized:
     sm_strange_enabled "1"
     sm_strange_reports_per_second "20"
     sm_strange_batch_entries "480"
   The plugin creates this file on first load if absent. Preserve other values.
5. Start normally. In the SERVER console check meta version, meta list,
   sm version, sm exts list and sm plugins info smak_strange.smx.
   Expect SourceMod/SteamWorks, Reader1.2.0 and menu1.4.0 running. Spawn and
   type !strange. Reloading only the SMX cannot replace a loaded reader DLL.

GAME UPDATES AND STATUS
The reader uses gamedata signatures and layouts, with no TF2 file-hash/CRC/build
whitelist or fixed function RVAs. Bindings can survive routine game updates;
actual code/layout changes may still require gamedata maintenance. Missing,
ambiguous or invalid bindings refuse load. Package hashes verify files only.
The shared default is20 envelopes/sec, subject to server frames. Each
envelope can contain up to480 nested reports within a14,408-byte cap. Status counts reports, not acknowledged
saved inventory changes. Confirm each saved counter using inventory readbacks.
Live x64 loading and Phlog/cosmetic counter reads have been verified; all500
observed report submissions returned transport OK. That does not verify their
saved deltas or every item/event. No reports are needed to verify installation.

AI SETUP
Give AI-Setup-README.txt AND this ZIP to the recipient's agent. It should inspect
their existing setup, install only needed components, preserve their settings
and verify loading. Keep inventory-changing gameplay tests owner-led unless
separately authorized. See third-party/ for licenses and dependency provenance.
