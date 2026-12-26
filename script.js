// Bargain Negotiator Agent
// Idea simple hai: pehle mukhtalif sellers compare karo, phir price par
// thori si bargaining karke user ko final deal approval ke liye dikhao.
// Note: ye sara data mock hai, koi real shop ya customer data use nahi hua.
const CATALOGUE = [
 {id:1,cat:'headphones',name:'SoundMax Pro Headphones',seller:'Karachi Tech Store',city:'Karachi',price:9200,stock:14,delivery:2},
 {id:2,cat:'headphones',name:'SoundMax Pro Headphones',seller:'Lahore Audio Store',city:'Lahore',price:8600,stock:6,delivery:3},
 {id:3,cat:'headphones',name:'EchoBeat Lite Headphones',seller:'Mardan Mobile Point',city:'Mardan',price:6400,stock:22,delivery:1},
 {id:4,cat:'headphones',name:'EchoBeat Lite Headphones',seller:'Karachi Tech Store',city:'Karachi',price:6900,stock:9,delivery:2},
 {id:5,cat:'shoes',name:'RunFlex Shoes',seller:'Peshawar Sports Hub',city:'Peshawar',price:7800,stock:11,delivery:2},
 {id:6,cat:'shoes',name:'RunFlex Shoes',seller:'Islamabad Shoe Gallery',city:'Islamabad',price:7200,stock:4,delivery:4},
 {id:7,cat:'shoes',name:'TrailStep Shoes',seller:'Peshawar Sports Hub',city:'Peshawar',price:5900,stock:18,delivery:1},
 {id:8,cat:'backpack',name:'UrbanPack Laptop Bag',seller:'Rawalpindi Bag House',city:'Rawalpindi',price:5400,stock:20,delivery:2},
 {id:9,cat:'backpack',name:'UrbanPack Laptop Bag',seller:'Karachi Tech Store',city:'Karachi',price:6100,stock:7,delivery:1},
 {id:10,cat:'watch',name:'PulseFit Smart Watch',seller:'Mardan Mobile Point',city:'Mardan',price:8900,stock:8,delivery:2},
 {id:11,cat:'watch',name:'PulseFit Smart Watch',seller:'Lahore Audio Store',city:'Lahore',price:8300,stock:3,delivery:3},
 {id:12,cat:'watch',name:'ChronoLite Watch',seller:'Islamabad Shoe Gallery',city:'Islamabad',price:6200,stock:15,delivery:2}
];
// Dusra source reviews hain, sirf sasti price dekhna kaafi nahi hota
const REVIEWS = {
 'SoundMax Pro Headphones':{rating:4.7,count:1240,note:'Great battery, clear calls'},
 'EchoBeat Lite Headphones':{rating:4.3,count:860,note:'Good value, light weight'},
 'RunFlex Shoes':{rating:4.6,count:540,note:'Comfortable for daily runs'},
 'TrailStep Shoes':{rating:4.2,count:310,note:'Strong grip, budget pick'},
 'UrbanPack Laptop Bag':{rating:4.5,count:720,note:'Padded laptop sleeve'},
 'PulseFit Smart Watch':{rating:4.6,count:980,note:'Accurate heart-rate tracking'},
 'ChronoLite Watch':{rating:4.1,count:420,note:'Simple, long battery'}
};
let state={budget:8000,excludedSeller:null,current:null,negotiated:null};
const $=id=>document.getElementById(id);
const money=n=>'PKR '+n.toLocaleString('en-PK');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

function addStep(text,cls='done'){const li=document.createElement('li');li.className=cls;li.innerHTML=text;$('steps').appendChild(li);return li;}
function chat(who,text){const d=document.createElement('div');d.className='chat '+(who==='Agent'?'agent':'seller');d.innerHTML='<b>'+who+':</b> '+text;$('negotiation').appendChild(d);}

// Scoring wala hissa - user ki priority ke hisaab se best offer chunta hai
// TODO: baad mein delivery charges bhi score mein shamil kar sakte hain
function score(item){
  const r=REVIEWS[item.name]; const p=$('priority').value;
  let s=0;
  if(p==='price') s=10000-item.price;
  else if(p==='rating') s=r.rating*2000-item.price/10;
  else s=5000-item.delivery*1000-item.price/10;
  if(item.price<=state.budget) s+=1500;
  return s;
}

async function runAgent(reason){
  $('steps').innerHTML=''; $('negotiation').innerHTML='';
  const need=$('need').value;
  state.budget=Number($('budget').value)||8000;
  addStep('🧠 <b>Plan:</b> Understand need → search catalogue → check reviews → compare sellers → negotiate → ask approval. '+(reason?'('+reason+')':''));
  await wait(450);
  addStep('🔍 <b>Tool 1 — Catalogue:</b> Searching sellers for <b>'+need+'</b> within '+money(state.budget)+(state.excludedSeller?', excluding out-of-stock seller <b>'+state.excludedSeller+'</b>':'')+'…');
  let items=CATALOGUE.filter(i=>i.cat===need && i.stock>0 && i.seller!==state.excludedSeller);
  await wait(500);
  addStep('⭐ <b>Tool 2 — Reviews:</b> Checking ratings for '+items.length+' offers from '+new Set(items.map(i=>i.seller)).size+' sellers…');
  items.sort((a,b)=>score(b)-score(a));
  renderSources(items);
  await wait(500);
  let best=items[0];
  addStep('⚖️ <b>Compare:</b> Best match is <b>'+best.name+'</b> at <b>'+best.seller+'</b> — '+money(best.price)+', ⭐ '+REVIEWS[best.name].rating+' ('+REVIEWS[best.name].count+' reviews), delivery '+best.delivery+' day(s) from '+best.city+'.');
  // Yahan asal bargaining simulate hoti hai - teen rounds rakhe hain taake demo clear rahe
  let ask=Math.round(best.price*0.82/100)*100;
  let counter=Math.round(best.price*0.93/100)*100;
  let final=Math.round(best.price*0.88/100)*100;
  if(final>state.budget){ final=Math.min(final,state.budget); counter=Math.max(final,Math.round((final+best.price)/2/100)*100); }
  addStep('🤝 <b>Negotiate:</b> Opening bargain with '+best.seller+'…');
  await wait(500); chat('Agent','Assalam-o-Alaikum bhai, '+best.name+' pasand aya hai. Budget '+money(state.budget)+' hai, kya '+money(ask)+' mein final ho jayega? Delivery bhi confirm kar dein.');
  await wait(700); chat(best.seller,'Bhai itna kam mushkil hai, meri taraf se final '+money(counter)+' ho sakta hai.');
  await wait(700); chat('Agent','Chalein '+money(final)+' par done karte hain, aaj hi order confirm kar dunga.');
  await wait(700); chat(best.seller,'Done bhai, '+money(final)+' final. Shukriya! 🤝');
  state.current=best; state.negotiated=final;
  addStep('✅ <b>Decision:</b> Negotiated '+money(best.price)+' → <b>'+money(final)+'</b> (saved '+money(best.price-final)+'). Asking for your approval before ordering.');
  $('result').innerHTML='<div class="deal"><h3>'+best.name+' — '+best.seller+'</h3><p>⭐ '+REVIEWS[best.name].rating+' • '+REVIEWS[best.name].note+' • '+best.city+' • Delivery '+best.delivery+' day(s) • Stock '+best.stock+'</p><p><span class="strike">'+money(best.price)+'</span> &nbsp;<span class="price">'+money(final)+'</span></p><p>You save <b>'+money(best.price-final)+'</b>. Within budget: <b>'+(final<=state.budget?'Yes ✅':'No ❌')+'</b></p><button id="orderBtn">Review &amp; Approve Order</button></div>';
  $('orderBtn').onclick=()=>{
    $('modalText').innerHTML='Order <b>'+best.name+'</b> from <b>'+best.seller+'</b> for <b>'+money(final)+'</b>?';
    $('modal').classList.remove('hidden');
  };
  $('cutBudget').disabled=false; $('stockOut').disabled=false;
}
// Sources table taake judges ko saaf nazar aye agent ne kahan se data liya
function renderSources(items){
  $('sources').innerHTML='<table><tr><th>Product</th><th>Seller</th><th>City</th><th>Price</th><th>Stock</th><th>Delivery</th><th>Rating (Tool 2)</th></tr>'+
   items.map(i=>'<tr><td>'+i.name+'</td><td>'+i.seller+'</td><td>'+money(i.price)+'</td><td>'+i.stock+'</td><td>'+i.delivery+'d</td><td>⭐ '+REVIEWS[i.name].rating+' ('+REVIEWS[i.name].count+')</td></tr>').join('')+'</table>';
}
$('run').onclick=()=>{state.excludedSeller=null;runAgent();};
$('cutBudget').onclick=()=>{$('budget').value=5500;runAgent('Mid-task change: budget cut — agent re-plans without restarting');};
$('stockOut').onclick=()=>{if(state.current){state.excludedSeller=state.current.seller;runAgent('Mid-task change: '+state.excludedSeller+' out of stock — switching seller');}};
$('approve').onclick=()=>{$('modal').classList.add('hidden');$('result').innerHTML+='<p class="done"><b>🎉 Mock order placed!</b> Order #BN-'+Math.floor(1000+Math.random()*9000)+' confirmed at '+money(state.negotiated)+'. (Simulation only)</p>';addStep('🎉 <b>Approved by user</b> — mock order placed.');};
$('reject').onclick=()=>{$('modal').classList.add('hidden');addStep('↩️ <b>User rejected</b> — agent will keep negotiating / try another seller.','active');};
