# BotArena 🍊🦞
Open `game/index.html` offline in Chrome. Screens: Arena, Replay, Leaderboard, Version comparison, Developer.

Bot interface: `(state)=>bid|null`, state={order:{size,ceiling},capacity,ordersLeft,rng}. Valid bid >3*size, ≤ceiling, capacity≥size. Add a bot by adding a deterministic function to `bots` in game/index.html.

Deterministic seed+hash, 30 orders, 24 capacity, cost 3/unit, seat swap, 4+ bots.
