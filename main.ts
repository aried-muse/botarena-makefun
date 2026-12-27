import {cpSync,mkdirSync,writeFileSync,existsSync} from 'node:fs';
const out='/output';mkdirSync(out+'/game',{recursive:true});mkdirSync(out+'/screenshots',{recursive:true});
cpSync('game/index.html',out+'/game/index.html');
if(existsSync('screenshots'))cpSync('screenshots',out+'/screenshots',{recursive:true});
writeFileSync(out+'/dossier.json',JSON.stringify({title:'BotArena',seed:42,bots:['Sprint','Marge','Taktik','Zufall-fix'],orders:30,capacity:24,costPerUnit:3},null,2));
