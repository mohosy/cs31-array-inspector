const ui=document.getElementById('ui');const out=document.getElementById('out');
ui.innerHTML='<textarea id="arr">5,2,9,2,4,9,1</textarea><button id="analyze">Analyze</button>';
function run(){const a=document.getElementById('arr').value.split(',').map(s=>Number(s.trim())).filter(v=>!Number.isNaN(v));if(!a.length){out.textContent='No valid numbers';return;}const sum=a.reduce((x,y)=>x+y,0);const uniq=[...new Set(a)];out.textContent=`Array: [${a.join(', ')}]\nLength: ${a.length}\nMin: ${Math.min(...a)}\nMax: ${Math.max(...a)}\nSum: ${sum}\nAvg: ${(sum/a.length).toFixed(2)}\nUnique: [${uniq.join(', ')}]`;}
ui.onclick=e=>{if(e.target.id==='analyze')run()};run();
