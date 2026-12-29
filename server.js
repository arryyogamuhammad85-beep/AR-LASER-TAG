const WebSocket = require('ws');
const wss = new WebSocket.Server({ host: '0.0.0.0', port: 8081 });
const rooms = new Map();
function send(ws, data){ if(ws.readyState===WebSocket.OPEN) ws.send(JSON.stringify(data)); }
wss.on('connection', ws => {
  ws.on('message', raw => {
    let m; try{m=JSON.parse(raw)}catch(e){return;}
    if(m.type==='join'){
      const room=(m.room||'').toUpperCase();
      if(!room) return send(ws,{type:'error',message:'Kode room kosong.'});
      let r=rooms.get(room);
      if(!r){r={players:[],hp:new Map()};rooms.set(room,r);}
      if(r.players.length>=2) return send(ws,{type:'error',message:'Room penuh (maksimal 2 pemain).'});
      ws.room=room; ws.id=Math.random().toString(36).slice(2,9);
      r.players.push(ws);r.hp.set(ws.id,100);
      send(ws,{type:'joined',playerId:ws.id,players:r.players.length});
      r.players.forEach(p=>send(p,{type:'room',players:r.players.length,message:'Room '+room+' • '+r.players.length+'/2 pemain'}));
      r.players.forEach(p=>send(p,{type:'state',myHP:r.hp.get(p.id),opponentHP:(r.players.find(x=>x!==p)?r.hp.get(r.players.find(x=>x!==p).id):100)}));
    }
    if(m.type==='shoot' && ws.room){
      const r=rooms.get(ws.room); if(!r || !r.players.includes(ws)) return;
      const other=r.players.find(p=>p!==ws); if(!other) return send(ws,{type:'error',message:'Menunggu lawan bergabung.'});
      const hp=Math.max(0,r.hp.get(other.id)-10);r.hp.set(other.id,hp);
      send(ws,{type:'opponentShot',hp});
      send(other,{type:'hit',hp});
    }
  });
  ws.on('close',()=>{
    if(!ws.room)return;const r=rooms.get(ws.room);if(!r)return;
    r.players=r.players.filter(p=>p!==ws);r.hp.delete(ws.id);
    r.players.forEach(p=>send(p,{type:'room',players:r.players.length,message:'Lawan terputus.'}));
    if(!r.players.length)rooms.delete(ws.room);
  });
});
console.log('AR Laser Tag LAN server aktif di port 8081');
