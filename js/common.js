const
 DB={get(k,d){try{
  const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}}
  ,set(k,v){localStorage.setItem(k,JSON.stringify(v))}
};
const
 $=i=>document.getElementById(i);
const
 money=n=>Number(n).toLocaleString('en-US')+' EGP';
const 
today=()=>new Date().toISOString().slice(0,10);
const 
esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const 
getTx=()=>DB.get('tx',[]);
const 
getCats=()=>DB.get('cats',['Food','Transport','Bills','Salary']);
const 
getBudget=()=>DB.get('budget',{});
const 
getGoals=()=>DB.get('goals',[]);
const
currentUser=()=>DB.get('users',[]).find(u=>u.email===DB.get('session',null))||null;
const 
sum=(l,t)=>l.filter(x=>x.type===t).reduce((s,x)=>s+x.amount,0);
const 
balance=()=>sum(getTx(),'income')-sum(getTx(),'expense');
const 
monthSpent=c=>getTx().filter(x=>x.type==='expense'&&x.date.slice(0,7)===today().slice(0,7)&&(!c||c==='All'||x.category===c)).reduce((s,x)=>s+x.amount,0);
function 
guard(){if(!currentUser())location.href='login.html'}
function 
logout(){localStorage.removeItem('session');location.href='login.html'}
function 
renderNav(active){
  const P=[
    ['dashboard','📊','Dashboard'],
    ['transactions','💸','Transactions'],
    ['categories','🏷️','Categories'],
    ['budget','🎯','Budget'],
    ['savings','🐖','Savings Goals'],
    ['reports','📈','Reports'],
    ['profile','👤','Profile']
  ];
  const 
  links=P.map(p=>
    `<a href="${p[0]}.html" class="${p[0]===active?'on':''}">
    <span class="ic">${p[1]}</span>
    ${p[2]}
    </a>`).join('');
  $('nav').innerHTML=
  '<b>FinTrack</b>'+links+'<button onclick="logout()">⏻ Logout</button>';
}