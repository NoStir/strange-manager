Strange Manager 1.4.0 - Linux existing-server edition
BATCHED REPORTING IN 1.4.0
Every menu-selected equipped weapon, part, hat or misc score event uses
the same 1097 sender. It repeats omitted-increment +1 entries for the
selected item and events. sm_strange_reports_per_second keeps its old
name but now means shared envelopes/sec (default20);
sm_strange_batch_entries defaults480. The packet cap is14,408 bytes,
so fewer entries can fit. Status counts attempts, not saved credits.

For Linux x86/x86_64 TF2 dedicated servers already running compatible Metamod
and stable SourceMod1.12. This ZIP includes SteamWorks, but not either framework.
It is separate from both Windows bundles. No TF2Attributes or SMAK client needed.

STATUS
The Linux readers are cross-compiled and checked against the December23 retail
32/64 dedicated-server binaries. Linux live loading, menu operation and saved
inventory increments still need an owner test. Windows observations do not
establish Linux acceptance. Treat this first Linux package as a test release.

INCLUDED
- Platform-independent Strange Manager menu1.4.0 and counter/item catalogue.
- Native Reader1.2.0 Linux .so files for32/64, plus Linux-specific gamedata.
- Unmodified official SteamWorks1.2.167 SM1.12 Linux32/64 and its include.
- Reader/menu source, SDK notices, SteamWorks source/license/provenance.
- AI-Setup-README.txt for handing this ZIP to an agent.

INSTALL
1. Stage and inspect the archive. Verify existing Metamod/SourceMod work and
   identify the running server architecture; do not infer it from the OS alone.
2. Stop the server through its normal service/console before replacing loaded
   native extensions. Back up the exact files being replaced outside plugins/.
3. Merge addons/ into the server's tf/ directory. Preserve the x64 directory.
   The two native reader paths are:
     addons/sourcemod/extensions/smak_strange_reader.ext.so
     addons/sourcemod/extensions/x64/smak_strange_reader.ext.so
   Include gamedata/smak_strange_reader_linux.txt. Keep an existing compatible
   Linux SteamWorks, or install the bundled matching-architecture .so.
   Preserve frameworks, unrelated plugins, configuration and the launcher.
   source/ and third-party/ are build sources/notices, not runtime directories.
4. Give the server account read access to copied files. Do not use chmod777.
   Preserve existing cfg/sourcemod/smak_strange.cfg. New installations default:
     sm_strange_enabled "1"
     sm_strange_reports_per_second "20"
     sm_strange_batch_entries "480"
5. Restart normally. Check server-console sm exts list and
   sm plugins info smak_strange.smx after map initialization. Expect SteamWorks,
   Reader1.2.0 and menu1.4.0 running. A menu-only reload cannot replace a .so.

USE AND TEST
Spawn, type !strange, choose an equipped item, tick counters, Continue, choose a
count PER counter, review and Start. Kills+Headshots at10 each sends20 reports.
An alive authenticated enemy human is required for reporting. The20 envelopes/sec budget is shared across players. An envelope may
contain up to480 nested reports within a14,408-byte cap.
Progress and transport=0 mean submitted reports, not saved inventory credit.
Begin with one report and an independently refreshed inventory before/after.
Also test Stop, reconnect, item replacement, missing parts and two-player use.
Some counters can be detected without being creditable through server reports:
Spirit of Giving event8 has correctly routed reports but no demonstrated credit.

LINUX BINDINGS
The reader uses SourceMod symbol-based gamedata and unique executable pattern
checks; there is no TF2 version/hash whitelist or compiled fallback address.
Its native pointers stay outside Pawn. Bounded reads use process_vm_readv on
the same process. A host security policy blocking that syscall causes admission
failure; do not weaken the host policy just to force loading. Read the error.
Linux uses native cdecl/SysV calls, without installing process-wide signal
handlers. Actual game code/layout changes can require gamedata maintenance.
Do not guess an offset or bypass a failed binding. Keep failure logs.

The reader targets glibc2.17 or newer. Bundled SteamWorks/frameworks/TF2 can
have newer requirements; this is not a universal minimum for the whole server.
On an error, record OS, server architecture, sm version, sm exts list and the
SourceMod error log. Roll back the exact changed files while stopped if needed.

AI SETUP
Give your agent this ZIP AND AI-Setup-README.txt. It should preserve your existing
frameworks and server architecture. Inventory-changing tests remain owner-led
unless separately authorized. Keep all included source/license notices.
