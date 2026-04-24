var KNIGHT_MAX_HP_MAP  = { facil:10, medio:5, dificil:3, extremo:1 };
var KNIGHT_TIMER_MAP   = { facil:40, medio:25, dificil:15, extremo:10 };
var KNIGHT_ITEMS_DATA  = {
  apple:    { icon:'🍎', name:'Manzana',    desc:'+½ vida. Junta 2 para +1 vida completa.', color:'#f87171', bg:'#450a0a' },
  shield:   { icon:'🛡️', name:'Escudo',     desc:'Bloquea el próximo golpe sin recibir daño.', color:'#60a5fa', bg:'#1e3a5f' },
  sword:    { icon:'⚔️', name:'Espada',     desc:'Salta la pregunta sin penalización.', color:'#94a3b8', bg:'#1e293b' },
  potion:   { icon:'🧪', name:'Poción',     desc:'Recupera 1 vida completa.', color:'#34d399', bg:'#064e3b' },
  lightning:{ icon:'⚡', name:'Rayo',       desc:'Elimina 2 opciones incorrectas (50/50).', color:'#fbbf24', bg:'#451a03' },
  scroll:   { icon:'📜', name:'Pergamino',  desc:'Muestra la explicación de la pregunta.', color:'#c084fc', bg:'#2e1065' },
  gem:      { icon:'💎', name:'Cristal',    desc:'+1 vida máxima y +1 vida actual.', color:'#67e8f9', bg:'#0c4a6e' },
};
var _KNI_POOL = [
  ...Array(30).fill('apple'), ...Array(25).fill('shield'), ...Array(20).fill('sword'),
  ...Array(12).fill('lightning'), ...Array(8).fill('potion'), ...Array(4).fill('scroll'), ...Array(1).fill('gem'),
];
var rollKnightItem = function() { return _KNI_POOL[Math.floor(Math.random() * _KNI_POOL.length)]; };
var shuffleQ = function(arr) { return [...arr].sort(function() { return Math.random() - 0.5; }); };
