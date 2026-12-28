STRANGE MANAGER 1.4.0 - AI AGENT SETUP HANDOFF
BATCHED REPORTING IN 1.4.0
Every menu-selected equipped weapon, part, hat or misc score event uses
the same 1097 sender. It repeats omitted-increment +1 entries for the
selected item and events. sm_strange_reports_per_second keeps its old
name but now means shared envelopes/sec (default20);
sm_strange_batch_entries defaults480. The packet cap is14,408 bytes,
so fewer entries can fit. Status counts attempts, not saved credits.
Windows TF2 dedicated servers, x86 and x64

FOR THE SERVER OWNER
Give your agent this file AND smak-strange-manager-1.4.0-windows.zip.
Tell it your TF2 dedicated-server folder or hosting-panel access, if known.
Suggested prompt:
"Install Strange Manager using the attached AI-Setup-README.txt and ZIP on my
TF2 server. Inspect my existing setup first, preserve its settings and other
plugins, and tell me how to verify the installation. Do not start a counter
job for me."

FOR THE AGENT
Goal: install the supplied player-operated !strange menu and its dependencies.
Use the recipient's current instructions and authorization. This file is an
installation guide, not permission to change unrelated services or players'
inventories. Do the reversible preparation first; do not ask again for actions
already authorized. If you lack the ZIP or server access, identify exactly
what is missing. Do not assume the original developer's C:\TF path exists here.

1. INSPECT THE RECIPIENT'S SERVER
- Identify the actual installation root containing the tf directory and the
  launcher/service/panel that owns the server. Check active processes through
  the host, not just a sandbox. Do not terminate a process merely by its name.
- Preserve the current launcher, architecture, map, ports, authentication,
  admin permissions and other plugins. This plugin requires no extra ports,
  client modification, SMAK client, StAC or TF2Attributes installation.
- This package is Windows-only. It includes both reader architectures; do not
  convert a working x86 server to x64 just to install it. Linux needs a separate
  port and binaries; do not attempt to load Windows DLLs there.
- Inspect SourceMod, Metamod and SteamWorks versions and architecture. Working
  reference stack: SourceMod 1.12.0.7265, Metamod 1.12.0.1231 and SteamWorks
  1.2.167 built for SM1.12. These are tested versions, not a claim of latest.
  The menu is 1.4.0; the bundled reader is 1.2.0. That difference is expected.
  Another runtime branch is unqualified; do not silently downgrade or replace
  the recipient's runtime. Resolve compatibility before activation.

2. CHECK THE GAMEDATA - NO GAME HASH WHITELIST
The reader loads tf/addons/sourcemod/gamedata/smak_strange_reader.txt through
SourceMod's native gameconfig API. This file contains standard Signatures,
matching .Pattern Keys used for uniqueness checks, and external Offsets for
Windows x86/x64 layouts and the inventory virtual slot.
There are no compiled game function RVAs, exact image-size profiles, CRC
whitelists or TF2 build-number admission checks. Do not require a particular
server.dll hash. Package manifest hashes verify delivered files, not admission
of a particular game version.
Ordinary game updates can continue to work when these bindings remain valid.
A genuine function/layout change may still need a gamedata update; no promise
of compatibility with every future binary is made. If binding resolution fails,
report the exact binding error, architecture and game build to the maintainer.
Do not disable the checks or guess offsets. Gamedata changes normally need a
server restart to reload the native reader and cached gameconfig; replacing
only the SMX cannot update an already loaded reader DLL.

3. VERIFY THE SUPPLIED PACKAGE AND DEPENDENCIES
- Inspect ZIP member names BEFORE extraction. Reject absolute paths, parent
  traversal, duplicate paths and entries outside staging. Then extract to a
  staging directory and read README.txt and manifest.json. Verify each manifest
  entry's SHA256 and byte length. Apply the same checks to nested dependency
  archives before extracting them. The manifest detects damage/mismatches,
  not publisher authenticity; obtain the ZIP from the sender. It does not
  hash itself.
- SteamWorks 1.2.167 for SM1.12 Windows is BUNDLED: x86/x64 DLLs and
  SteamWorks.inc. A separate SteamWorks download is not required. Verify these
  files through manifest.json and third-party/SteamWorks/PROVENANCE.json.
  That directory also contains the GPLv3 license and exact upstream source ZIP.
  SourceMod and Metamod Windows runtime archives are ALSO bundled under
  dependencies/; see section3A below. No separate download is normally needed.
  SteamWorks original upstream release:
  https://github.com/alliedmodders/SM-SteamWorks/releases/tag/v1.2.167
- If SteamWorks is already installed and compatible, preserve it rather than
  automatically overwriting/downgrading it. Compare hashes/version/architecture
  and omit its three bundled addons files from copying when retaining it.
  If replacement is needed, stop the server before replacing its loaded DLLs;
  back them up and use this bundle's SM1.12 build, not an SM1.13 build.
- Do not replace an installed compatible SourceMod or Metamod just because
  the reference build numbers differ. If they are missing/incompatible, use
  official documentation and inspect the shipped Windows package first:
  https://www.sourcemod.net/downloads.php?branch=stable
  https://www.metamodsource.net/downloads.php/?branch=stable
  https://wiki.alliedmods.net/Managing_your_Sourcemod_installation
  https://wiki.alliedmods.net/Upgrading_SourceMod
- Stop the server through its owning service/panel/console before replacing
  loaded native DLLs or runtime files. If downtime has not been authorized,
  stage everything and request a maintenance window once the change is ready.
  Do not kill the server or the owner's game to release locked files.

3A. INSTALL BUNDLED FRAMEWORKS ONLY WHEN NEEDED
Read dependencies/README.txt and PROVENANCE.json. Included original archives:
  dependencies/mmsource-1.12.0-git1231-windows.zip
  dependencies/sourcemod-1.12.0-git7265-windows.zip
They contain both Windows architectures and were verified against their
official release digests. Matching source snapshots/submodules and license
notices are under third-party/. They are tested versions, not latest claims.
For a fresh Windows TF2 server without frameworks, while stopped extract the
Metamod archive CONTENTS into <server-root>/tf/ first, then SourceMod's into
the same tf/. Preserve the archive paths, including addons/metamod.vdf and
addons/metamod/sourcemod.vdf. Then install the outer plugin addons files.
If compatible frameworks are installed, SKIP the dependency archives. For a
needed authorized upgrade, stage/compare and follow the official upgrade guide;
back up runtime/configs, preserve custom plugins/admin/database/override/core
settings and newer valid gamedata, and update matching stock binaries/plugins/
translations/gamedata together. Do not blanket-extract over an existing setup
or downgrade it just to match our reference numbers. The TF2 game/server itself
is not bundled. No compilation is needed. Do not install third-party source
snapshots or this dependencies/ directory into addons/.

4. INSTALL ONLY THE NECESSARY FILES
Back up exact existing files before replacing them, outside plugins/ so that
SourceMod cannot load backup SMXs. Preserve existing configuration and other
extensions. Copy only the required files from the OUTER ZIP's addons tree
into <server-root>/tf/ (after any required frameworks); paths must become:
  tf/addons/sourcemod/plugins/smak_strange.smx
  tf/addons/sourcemod/configs/smak_strange_schema.txt
  tf/addons/sourcemod/gamedata/smak_strange_reader.txt
  tf/addons/sourcemod/extensions/smak_strange_reader.ext.dll
  tf/addons/sourcemod/extensions/x64/smak_strange_reader.ext.dll
  tf/addons/sourcemod/scripting/smak_strange.sp
  tf/addons/sourcemod/scripting/strange_reader.inc
Bundled SteamWorks files (copy if missing or an authorized replacement is needed):
  tf/addons/sourcemod/extensions/SteamWorks.ext.dll
  tf/addons/sourcemod/extensions/x64/SteamWorks.ext.dll
  tf/addons/sourcemod/scripting/include/SteamWorks.inc
SourceMod selects the appropriate reader DLL. Keep its x64 subdirectory;
do not copy an x86 DLL into it. SteamWorks follows the same architecture layout.
Preserve a compatible installed SteamWorks as described above. The source/
directory contains reader source, SDK snapshots and license notices;
it is not a server plugin directory. No compilation is required to install.
Record installed hashes and backups. Never replace the entire tf/addons tree.

5. PERSIST THE CONFIGURATION
Use tf/cfg/sourcemod/smak_strange.cfg. The plugin creates it on first load if
absent; alternatively create that file containing:
  sm_strange_enabled "1"
  sm_strange_reports_per_second "20"
  sm_strange_batch_entries "480"
For an existing file, edit only the relevant values; preserve other settings
and any recipient-requested custom rate. Check for later overrides in their
server configs if the live value differs. Do not append duplicate settings.
20 is the SHARED 1097-envelope budget per second, subject to server frames.
The legacy cvar name is retained. Each envelope carries up to480 nested
reports within a14,408-byte packet cap. Credit for a score type still
depends on the GC; transport success is not saved-credit confirmation.
The optional SourceMod command access override sm_strange_use controls menu
access and defaults to everyone. Preserve existing administrator policy.

6. ACTIVATE AND CHECK - NO INVENTORY REPORTS
Start/restart using the recipient's existing authorized launcher/service.
For first installation use this server-console command if needed:
  sm plugins load smak_strange
For an already loaded copy, with no active jobs and authorization to reload:
  sm plugins reload smak_strange
Then run in the SERVER console (or already-authorized RCON):
  meta version
  meta list
  sm version
  sm exts list
  sm plugins info smak_strange.smx
  sm_strange_enabled
  sm_strange_reports_per_second
Expected: SteamWorks running, Strange Manager Reader 1.2.0 running, Strange
Manager 1.4.0 Status: running, enabled=1 and rate=20 unless customized.
These checks do not submit counter reports. Do not use sm_gc1071_test or add
the developer's separate experimental/capture plugins; they are unnecessary.
Read tf/addons/sourcemod/logs/errors_*.log for exact load failures. Do not claim
success merely because files copied or the SMX compiled. Do not silently
disable unrelated plugins to make their errors disappear.

Windows automation note: Source -console needs a real Windows console input
buffer. Do not use CREATE_NO_WINDOW with NUL/piped stdin for a -console server;
it can cause CTextConsoleWin32 GetNumberOfConsoleInputEvents errors. Prefer the
existing launcher/service or authorized RCON. If an authorized bounded probe
needs a hidden window, allocate a real console and hide it, preserve its input
handles, own only that process tree and wait for map initialization before
querying SourceMod. Do not start an extra server on the same port.

Verified reference behavior: Reader1.2/menu1.3 loaded on the owner's Windows
x64 server and read Phlog/cosmetic counters.500 owner report receipts returned
transport OK. Saved deltas were not independently verified; this does not prove
every server/item/event or future game build. Recipient installation still
needs its own checks. No counter reports are necessary to verify load.

7. OWNER GAMEPLAY CHECK
Ask the owner to join a team, spawn with an owned equipped Strange item and
type !strange (or /strange). Check category -> item -> detected counters.
Only installed counters/parts are selectable. Examples:
  Rifle: Kills + Headshot Kills
  Phlog: Kills + Critical Kills + Kills While Invuln UberCharged
Tick desired counters -> Continue -> count PER counter -> review -> Start.
10 each on two selected events means 20 nested +1 reports in one 1097 envelope. The job alternates
events under one budget and shows attempted progress for each. An authenticated
alive enemy human is required for reporting. Do not spawn bots or substitute
identities as a workaround. Keep Start and inventory-changing tests owner-led
unless separately authorized; setup does not require sending any reports.
Before/after inventory readbacks are required to establish saved credit.
Transport OK and report progress are not acknowledgements of persistent changes.

8. TROUBLESHOOT, ROLLBACK AND HANDOFF
- Missing extension/module: inspect correct architecture, SM branch and DLL
  dependencies; report exact errors rather than repeatedly reloading.
- Missing/ambiguous gamedata binding, layout or caller-operand error: verify
  the bundled gamedata is installed and unmodified, then report that exact
  error, server architecture and build to the maintainer. A real binding change
  needs qualified gamedata maintenance; do not force a match.
- Framework commands missing: check the bundled archives were extracted into
  tf/ with their VDF paths intact, and read loader/Metamod logs. Preserve a
  working gameinfo.txt; use the upstream normal VDF install first.
- No items: confirm spawned human, actual ownership, equipped item and inventory
  availability. Ordinary or locally generated items do not establish provenance.
- Menu present but job stops: inspect enabled/access, life/team/equipment,
  selected parts, Steam connection and the alive enemy-human requirement.
- Save a rollback receipt: exact files replaced/added and original backups.
  Stop owned jobs and unload smak_strange before rollback; stop the server
  before reverting loaded DLLs. Restore only changed files and original config;
  remove only files added by this installation. Leave unrelated plugins alone.
- Finish by reporting the server path/architecture, dependency versions,
  installed files/hashes, config, load results, restart status, backup location
  and any remaining owner checks. Distinguish file installation, successful
  runtime load, player menu/item reads and persistent inventory credit.

This README and its ZIP are sufficient for setup instructions. They do not
require access to the original developer's machine, chat history or workspace.
