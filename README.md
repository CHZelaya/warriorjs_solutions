# warriorjs_solutions

## Level Summaries

### level-01.js
- Basic API familiarization
- Seems easy enough so far, cool concept

### level-02.js
- Discovered my first **constraint**: Only one action per turn
- My first attempt had two actions in one turn
- **Fix**: `if statement` that contains one action per turn

### level-03.js
- Discovered first real **constraint**: more monsters than I could deal with in one run without resting
- First pass: I tried checking health and walking backwards from monsters when dropping below 50% health
- That resulted in walking backwards until I was at the start again, and never hitting the `if statement` that resulted in healing
- Second pass: Realizing the monsters don't walk towards the warrior
- Wrote an `if statement` that checked to see: If current health was below max health `&&` if no monster was present -> Heal to full health before proceeding