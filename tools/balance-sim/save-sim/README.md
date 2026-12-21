# save-sim: play a real save, or a learning run, with the balance bot (Dec 21, 2026)
Build first. `SAVE=<save JSON> CHROME=<chrome> NODE_PATH=$(npm root -g) CH=0 node run.js <mode> ...`
(CH 0 Normal, 1 Hard, 2 Brutal). A save JSON is the decoded MSR2 save code (base64 JSON between `MSR2:` and the last `.`).
- `info` level, power and the battles near the save's chapter
- `ch <index> <reps>` each battle of one chapter with the save's own gear; prints time to kill, lowest health, enemy kinds
- `seq <i,j,..> <rounds>` the same, keeping what the power match (engine/17g) learns between fights
- `run <from> <to> avg|good` a learning run through chapters with the bot's own gear (how a fresh game feels)
- `src <index> <battle#>` which code did the damage (stack positions in en/index.html)
- `gear <index> <relics> <aspects>` force Mythicals/aspects onto the save and fight, to check new powers fire
