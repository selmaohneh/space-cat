# Space Cat

A cosy logic puzzle in a single HTML file: hop an astronaut cat across 100 levels of crumbling platforms.

- **Play locally:** open `index.html` in a browser (no build step, no dependencies).
- **Rules:** each landing lowers a platform's number; at 0 it crumbles when you leave. Crumble everything, then reach the flag.
- **Controls:** arrow keys / WASD, click or swipe to hop · R restart · H hint · M level map.

Levels are generated deterministically from fixed seeds: the generator walks a random route and builds the board under its feet, so every level is solvable by construction. Hints light up the next platform of the stored route, or of one found by a small depth-first search when the player has left it; hints used are counted in the journey stats.

Publishing on itch.io: see [`itch/README.md`](itch/README.md).
