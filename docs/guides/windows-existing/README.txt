Strange Manager 1.4.0 - For existing Windows SourceMod/Metamod TF2 servers
BATCHED REPORTING IN 1.4.0
Every menu-selected equipped weapon, part, hat or misc score event uses
the same 1097 sender. It repeats omitted-increment +1 entries for the
selected item and events. sm_strange_reports_per_second keeps its old
name but now means shared envelopes/sec (default20);
sm_strange_batch_entries defaults480. The packet cap is14,408 bytes,
so fewer entries can fit. Status counts attempts, not saved credits.

This SMALLER package assumes compatible Metamod and SourceMod1.12 already work
on your Windows TF2 dedicated server. Neither framework runtime is included.
Keep your existing frameworks, launcher, architecture, settings and plugins.
There is a separate full bundle for servers that need the framework archives.

INCLUDED
- Strange Manager menu1.4.0, native Reader1.2.0 for x86/x64, schema and gamedata.
- SteamWorks1.2.167 for SourceMod1.12 Windows, both DLLs and its include.
- Plugin/reader source, SDK/license notices, SteamWorks source and provenance.
- AI-Setup-README.txt for handing this ZIP to your agent.
No TF2Attributes or SMAK client is needed. Linux is not supported by this ZIP.

INSTALL INTO YOUR EXISTING SERVER
1. Unpack this ZIP into staging and read the included AI guide if using an
   agent. Verify that Metamod/SourceMod are running and compatible. These
   instructions do not ask you to reinstall, downgrade or replace them.
2. Stop the server through its normal console/service before replacing loaded
   native DLLs. Back up only the files you are changing, outside plugins/.
3. Copy the required outer addons/ files into your server's tf/ folder, merging
   directories without replacing the whole addons tree. Preserve x64 folders.
   Include addons/sourcemod/gamedata/smak_strange_reader.txt. Preserve an already
   compatible SteamWorks; otherwise use its bundled DLLs/include while stopped.
   Leave other plugins, admin/database/override configs and framework files alone.
   The source/ and third-party/ folders contain source/notices, not server addons.
4. Preserve existing tf/cfg/sourcemod/smak_strange.cfg settings; new defaults are:
     sm_strange_enabled "1"
     sm_strange_reports_per_second "20"
     sm_strange_batch_entries "480"
   The plugin creates this file on first load if absent. Respect a custom rate.
5. Restart normally. In the SERVER console check sm exts list and
   sm plugins info smak_strange.smx. Expect SteamWorks, Reader1.2.0 and menu1.4.0
   running. Reloading only the SMX cannot replace a loaded reader DLL.

USING IT
Spawn and open !strange. Choose an equipped Strange weapon, hat/misc or other
detected item; tick installed counters/parts, Continue, choose a count PER
counter, review and Start. Kills+Headshots at10 each means20 nested +1 reports in one 1097 envelope.
Reporting needs an authenticated spawned player and an alive enemy human.
The default20 envelopes/sec budget is shared by all players. Each envelope
can contain up to480 nested reports, subject to a14,408-byte packet cap. Progress is report attempts, not saved-credit
acknowledgements. Check actual inventory before/after to verify saved changes.

The reader uses editable gamedata signatures/layouts, with no TF2 file hash,
CRC or build whitelist. Actual game code/layout changes can still require
gamedata maintenance. Missing, ambiguous or invalid bindings refuse load.
Live x64 loading and Phlog/cosmetic item reads have been verified;500 observed
submissions returned transport OK. That is not proof of saved deltas, every
event or compatibility with every server. No reports are needed for setup.

AI SETUP
Give the agent AI-Setup-README.txt AND this smaller ZIP. Its task is to add
Strange Manager to your EXISTING setup, not reinstall Metamod/SourceMod or
change your server's architecture. Keep inventory-changing tests owner-led
unless separately authorized. All SteamWorks license/source notices are included.
