import fs from 'fs';const h=fs.readFileSync(new URL('./game/index.html',import.meta.url),'utf8');
for(const s of ['Sprint','Marge','Taktik','Zufall-fix','length:30','cap=[24,24]','hash'])if(!h.includes(s))throw Error(s);
console.log('BotArena entry ok: 4 bots, 30 orders, deterministic seed/hash present');
