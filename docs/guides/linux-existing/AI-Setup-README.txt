TASK: Install the accompanying Linux Strange Manager test release into an
BATCHED REPORTING IN 1.4.0
Every menu-selected equipped weapon, part, hat or misc score event uses
the same 1097 sender. It repeats omitted-increment +1 entries for the
selected item and events. sm_strange_reports_per_second keeps its old
name but now means shared envelopes/sec (default20);
sm_strange_batch_entries defaults480. The packet cap is14,408 bytes,
so fewer entries can fit. Status counts attempts, not saved credits.
EXISTING TF2 SourceMod/Metamod server. Read README.txt and manifest.json first.

SCOPE AND OWNERSHIP
- Find the recipient's actual server root, service/console owner and server
  executable architecture. Do not use the author's Windows C:\TF path.
- Existing compatible Metamod/SourceMod1.12 belong to the recipient; neither is
  bundled, and this task does not authorize reinstalling/downgrading either,
  switching architecture, changing ports or replacing the launcher.
- Preserve other plugins, admin/database/override files and compatible existing
  Linux SteamWorks. Do not replace a whole addons directory.
- This is Linux32/64, not Windows DLLs, ARM or an Alpine/musl build.
- No TF2Attributes, SMAK client, hooks or attribute-writing dependency required.

PREPARE BEFORE STOPPING
1. Inventory the ZIP without executing its contents. Reject absolute paths,
   parent traversal and unexpected links before extracting to staging. Verify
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
After the authorized normal restart and map initialization, inspect sm exts list
and sm plugins info smak_strange.smx. Require SteamWorks, Reader1.2.0 and menu1.4.0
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
