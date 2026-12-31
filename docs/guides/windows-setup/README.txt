TF2 SERVER  /  STRANGE MANAGER 1.4.0
Windows x64

1. Extract the whole ZIP to a folder you want to keep, with about 20 GB free.
   Keep TF2 Server.cmd and the setup folder together. Use a local drive.
2. Double-click TF2 Server.cmd and press Enter. Leave the window open while
   SteamCMD downloads TF2. You won't need to enter a Steam password.
3. Press Enter again to start the server. Keep both windows open.
4. Open TF2 normally through Steam. Under Options > Keyboard > Advanced,
   enable the developer console. Press ~ and paste the entire yellow line
   from setup after the map loads. Pick a team and class, then type !strange
   in chat. Opening the menu works solo. The plugin needs a live human on
   the other team for counter jobs.

Open TF2 Server.cmd again any time. Press J for the join command, Enter to
start, or U to update TF2 and restore missing add-on files. Type quit in the
server console to stop before updating. If setup is interrupted, reopen the
same file and press Enter to resume. Do not delete the TF2-Server folder.

INVITING A FRIEND
The server starts on 2Fort with 12 slots. It uses Steam authentication and
listens on all interfaces. It can appear in the server browser. A random
join password is saved in TF2-Server\server\tf\cfg\server.cfg. Keep it
private. You can change sv_password there while stopped, keeping the quotes
and using letters, numbers, hyphens or underscores.

127.0.0.1 only works on the host PC. For a friend on the same network, replace
that address in the yellow line with the host PC's LAN IPv4 address. Internet
friends need a reachable address and UDP port 27025. A router, firewall or
carrier NAT can prevent that. Setup does not change Windows Firewall, forward
ports or guarantee Internet access. Share the edited line privately.

IF SOMETHING FAILS
* Run from the extracted folder, not inside the ZIP. Use a short local path.
* For a SteamCMD error, check TF2-Server\steamcmd\logs\console_log.txt.
* If !strange does not open, type these in the SERVER console, one at a time:
    meta list
    sm version
    sm exts list
    sm plugins info smak_strange.smx
  Look for SourceMod, SteamWorks, Strange Reader and Strange Manager. Check
  TF2-Server\server\tf\addons\sourcemod\logs for loading errors. Never post
  a screenshot with the join password visible.

Setup creates a separate TF2-Server folder beside this file. SteamCMD manages
the server game files. Add-ons come from the verified Windows 1.4.0 bundle.
U preserves existing add-on files and server.cfg, including your edits. It
does not upgrade Strange Manager to a different release or fix an incompatible
plugin after a TF2 patch. No existing server or Steam game folder is needed.

https://github.com/NoStir/strange-manager/releases/tag/v1.4.0
