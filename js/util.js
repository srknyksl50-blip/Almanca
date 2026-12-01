window.U={
 rnd:a=>a[Math.floor(Math.random()*a.length)],
 shuf:a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},
 cap:s=>s.charAt(0).toUpperCase()+s.slice(1)
};
