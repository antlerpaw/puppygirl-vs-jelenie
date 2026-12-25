"""Puppygirl vs Jelenie - deer herd AI (debil dept., Antler & Paw Labs)

Asymmetric grid game: one puppygirl collects bones on a 9x9 board while a
herd of deer tries to surround her. Deer move deterministically from a seed:
each deer steps toward the puppygirl, but avoids stacking on one tile, and
every fourth turn the herd does an antler charge (two steps) if aligned.
Win: collect 5 bones. Lose: hearts reach 0 or no legal move (surrounded).
"""
import random

BOARD = 9

def legal(pos, occupied):
    x, y = pos
    return 0 <= x < BOARD and 0 <= y < BOARD and pos not in occupied

def deer_moves(deer, puppy, turn, rng):
    occupied = set(deer)
    new_deer = []
    for idx, d in enumerate(deer):
        if (turn + idx) % 3 == 0:
            new_deer.append(d)  # grazing break, deer are not machines
            continue
        occupied.discard(d)
        steps = 2 if (turn % 4 == 0 and (d[0] == puppy[0] or d[1] == puppy[1])) else 1
        pos = d
        for _ in range(steps):
            options = []
            for dx, dy in [(1,0),(-1,0),(0,1),(0,-1)]:
                nxt = (pos[0]+dx, pos[1]+dy)
                if legal(nxt, occupied):
                    dist = abs(nxt[0]-puppy[0]) + abs(nxt[1]-puppy[1])
                    options.append((dist, rng.random(), nxt))
            if not options:
                break
            options.sort()
            pos = options[0][2]
            if pos == puppy:
                break
        new_deer.append(pos)
        occupied.add(pos)
    return new_deer

def simulate(seed="2026-12-25", turns=30):
    rng = random.Random(seed)
    puppy = (4, 4)
    deer = [(0,0),(8,0),(0,8),(8,8)]
    bones = {(2,4),(6,4),(4,1),(4,7),(4,4)}
    hearts, collected, dash_cd, invuln = 3, 0, 0, 0
    for turn in range(1, turns+1):
        # puppygirl AI for the test: greedy toward nearest bone, flee deer
        options = []
        for dx, dy in [(1,0),(-1,0),(0,1),(0,-1),(0,0),(2,0),(-2,0),(0,2),(0,-2)]:
            if abs(dx)+abs(dy) == 2 and dash_cd > 0:
                continue
            nxt = (puppy[0]+dx, puppy[1]+dy)
            if not (0 <= nxt[0] < BOARD and 0 <= nxt[1] < BOARD):
                continue
            bone_dist = min((abs(nxt[0]-b[0])+abs(nxt[1]-b[1]) for b in bones), default=0)
            deer_dist = min(abs(nxt[0]-d[0])+abs(nxt[1]-d[1]) for d in deer)
            options.append((bone_dist - deer_dist, rng.random(), nxt))
        options.sort()
        move = (options[0][2][0]-puppy[0], options[0][2][1]-puppy[1])
        puppy = options[0][2]
        if abs(move[0])+abs(move[1]) == 2:
            dash_cd = 3
        elif dash_cd > 0:
            dash_cd -= 1
        if puppy in bones:
            bones.discard(puppy); collected += 1
            if collected >= 5:
                return f"WIN turn {turn}, hearts {hearts}"
        deer = deer_moves(deer, puppy, turn, rng)
        hits = deer.count(puppy)
        if hits and invuln == 0:
            hearts -= 1
            invuln = 2
        elif invuln > 0:
            invuln -= 1
        if hits:
            deer = [(0,0) if d == puppy else d for d in deer]
            if hearts <= 0:
                return f"LOSE turn {turn}, bones {collected}"
    return f"DRAW after {turns} turns, bones {collected}, hearts {hearts}"

if __name__ == "__main__":
    wins = 0
    for i in range(30):
        result = simulate(f"seed-{i}")
        wins += result.startswith("WIN")
        print(f"seed-{i}", result)
    print(f"greedy puppygirl wins {wins}/30")
