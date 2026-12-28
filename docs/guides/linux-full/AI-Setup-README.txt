TASK: Install the accompanying FULL Linux Strange Manager test release.
BATCHED REPORTING IN 1.4.0
Every menu-selected equipped weapon, part, hat or misc score event uses
the same 1097 sender. It repeats omitted-increment +1 entries for the
selected item and events. sm_strange_reports_per_second keeps its old
name but now means shared envelopes/sec (default20);
sm_strange_batch_entries defaults480. The packet cap is14,408 bytes,
so fewer entries can fit. Status counts attempts, not saved credits.
SourceMod, Metamod and SteamWorks are bundled. Support both a fresh TF2 server
and one with compatible existing frameworks. Read README.txt, manifest.json,
dependencies/README.txt and dependencies/PROVENANCE.json first.

SCOPE AND OWNERSHIP
- Find the recipient's actual server root, service/console owner and server
  executable architecture. Do not use the author's Windows C:\TF path.
- Original SourceMod1.12.7265 and Metamod1.12.1231 Linux archives are
  bundled under dependencies/. Install them only if the server needs them.
  Preserve compatible existing frameworks; do not downgrade, reinstall, change
  architecture/ports or replace the launcher merely to match reference numbers.
- The TF2 server and host OS libraries are not included. This is a plugin/runtime
  bundle for an otherwise functioning TF2 installation, not an OS installer.
- Preserve other plugins, admin/database/override files and compatible existing
  Linux SteamWorks. Do not replace a whole addons directory.
- This is Linux32/64, not Windows DLLs, ARM or an Alpine/musl build.
- No TF2Attributes, SMAK client, hooks or attribute-writing dependency required.

PREPARE BEFORE STOPPING
1. Inventory the ZIP without executing its contents. Reject absolute paths,
   parent traversal, duplicates and unexpected links before extracting to
   staging. Apply the same inspection to both nested tar.gz archives. Verify
   every manifest entry's bytes/SHA256; the manifest does not authenticate a
   publisher. No file hash is a TF2 runtime admission whitelist.
2. Inspect the existing install and relevant SourceMod logs read-only. Check
   sm version, meta version and extensions only through the authorized owner
   interface. Determine the actual process architecture rather than guessing
   from uname. Stage only the relevant addons files and an exact rollback set.
3. Check third-party/SteamWorks/PROVENANCE.json and included license/source.
   Official Linux SteamWorks1.2.167 SM1.12 includes both .so architectures.
4. Explain the exact changed files. Coordinate a controlled stop if native
   reader/SteamWorks files are loaded; do not kill a server or disconnect its
   players without authorization. Build/package completion does not authorize
   launching, reloading, sending reports or inventory-changing tests.

BUNDLED FRAMEWORKS: FRESH VERSUS EXISTING
- Included archives (unaltered upstream bytes):
    dependencies/mmsource-1.12.0-git1231-linux.tar.gz
    dependencies/sourcemod-1.12.0-git7265-linux.tar.gz
  Each contains both TF2 architectures. PROVENANCE.json records official asset
  hashes and matching source revisions. Matching source/submodule snapshots
  and licenses are under third-party/; these are not runtime directories.
- Fresh frameworks: after the authorized stop, extract Metamod CONTENTS into
  <server>/tf/ first, then SourceMod CONTENTS into that same directory. Preserve
  addons/metamod.vdf, addons/metamod/sourcemod.vdf and architecture subfolders.
  Then install the required outer Strange Manager addons files. No compilation
  or routine gameinfo.txt edit is needed. Do not nest dependencies/ under tf/.
- Existing compatible frameworks: SKIP the bundled framework archives. Keep
  recipient configuration, custom plugins, current valid gamedata and branch.
- Needed authorized upgrade: stage and compare first, back up exact changed
  files, then follow the official upgrade guide. Update the matching stock
  binaries/plugins/translations/gamedata together while preserving admin,
  database, overrides, core.cfg and other custom settings. Do not blanket-copy
  bundled config files over the existing setup or downgrade valid gamedata.

INSTALL WHILE STOPPED
- Back up only overwritten files outside the runtime plugin directories.
- Merge addons/sourcemod/ into <server>/tf/addons/sourcemod/.
- Keep extensions/x64 intact. SourceMod chooses the matching .so automatically.
- Include gamedata/smak_strange_reader_linux.txt. It is intentionally separate
  from Windows gamedata and is the file the Linux reader loads.
- Use bundled SteamWorks if needed; preserve a compatible existing installation.
- Keep cfg/sourcemod/smak_strange.cfg if present, including a recipient's custom
  reporting rate. New defaults: sm_strange_enabled1 and
  sm_strange_reports_per_second20 and sm_strange_batch_entries480. The plugin creates the config if absent.
- Set only the read/traverse permissions needed by the server account. No777,
  unrelated ownership changes, firewall changes or host security bypasses.
- Leave source/ and third-party/ as source/notices outside runtime addons.

ACTIVATE AND VERIFY
After the authorized normal restart and map initialization, inspect meta
version, meta list, sm version, sm exts list and sm plugins info smak_strange.smx. Require SteamWorks, Reader1.2.0 and menu1.4.0
running, and no new reader/gamedata errors. Reading a .so's ELF header or
GetSMExtAPI export is not proof it loaded. Reloading an SMX cannot update a .so.

Owner test: spawn and open !strange, select an equipped real owned item and its
actual counters, inspect the review menu and cancel. Sending requires explicit
Start and an alive authenticated enemy human. If authorized, begin with one
report and fresh inventory baselines/readbacks. Progress/transport0 counts
attempts, not saved credits. Never claim all named events persist: event8 Gifts
Given on Spirit of Giving is detected correctly but standalone credit has not
been demonstrated. Count is PER selected counter;10 each of two means20 reports.

Verify ordinary/generated/wrong-owner rejection, missing counter/item changes,
Stop, disconnect/slot reuse and two-player fairness when the owner can test.
Report source/build/static checks, extension load, menu behavior and actual
saved inventory changes separately. This first Linux port has no live Linux
acceptance yet; Windows runtime observations do not prove Linux behavior.

FAILURES AND HANDOFF
Preserve the first exact loader/gamedata error, OS/runtime versions and process
architecture. Read-only native snapshots require the same-process
process_vm_readv syscall. If blocked by a host policy, report that policy issue;
do not lower host security or install signal handlers as a workaround.
Bindings use SourceMod symbol lookup plus unique executable pattern checks,
bounded layouts and full-width native pointers. Real TF2 updates may need new
gamedata; no hash/build-number edit, fallback RVA or disabled guard is a fix.
No reports are required merely to install the package. Finish with files changed,
backups, observed load/menu status, untested acceptance and exact rollback steps.

Official install/upgrade guidance:
https://wiki.alliedmods.net/Installing_Metamod:Source
https://wiki.alliedmods.net/Installing_SourceMod
https://wiki.alliedmods.net/Upgrading_SourceMod
