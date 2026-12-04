'use strict';
const $=id=>document.getElementById(id);
let data,mode='combined',p,c,dp,dc;
const dateBR=s=>s.split('-').reverse().join('/');
const month=s=>new Date(s+'T12:00:00').toLocaleDateString('pt-BR',{month:'long'}).replace(/^./,x=>x.toUpperCase());
const days=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/86400000)+1;
const score=n=>(dp*p.get(n)+dc*c.get(n))/(dp+dc);
function validate(d){for(const key of ['previous','current']){if(!Array.isArray(d[key])||d[key].length!==29||d[key].some(x=>!Array.isArray(x)||x.length!==2||typeof x[0]!=='string'||!x[0].trim()||!Number.isFinite(x[1]))||new Set(d[key].map(x=>x[0])).size!==29)throw Error('Lista de categorias inválida: '+key);for(const suffix of ['start','end']){const v=d[key+'_'+suffix];if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(v)||!Number.isFinite(Date.parse(v))||new Date(v).toISOString().slice(0,10)!==v)throw Error('Data inválida');}if(days(d[key+'_start'],d[key+'_end'])<1)throw Error('Período inválido');}if(d.previous.some(x=>!d.current.some(y=>y[0]===x[0])))throw Error('Categorias divergentes entre períodos');if(d.updated!=null&&!Number.isFinite(Date.parse(d.updated)))throw Error('Data de atualização inválida');return d;}
function cell(tr,value,col){const td=document.createElement('td');if(col){td.dataset.col=col;td.classList.toggle('selected',col===mode);td.classList.add(value<0?'negative':value>0?'positive':'neutral');td.textContent=(value>0?'↑ +':value<0?'↓ −':'')+Math.abs(value).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';}else td.textContent=value;tr.append(td);}
function draw(){document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===mode)));document.querySelectorAll('th[data-col]').forEach(th=>{const active=th.dataset.col===mode;th.classList.toggle('selected',active);if(active)th.setAttribute('aria-sort',mode==='combined'?'descending':'other');else th.removeAttribute('aria-sort');});const names=mode==='previous'?data.previous.map(x=>x[0]):mode==='current'?data.current.map(x=>x[0]):data.current.map(x=>x[0]).sort((a,b)=>score(b)-score(a));const frag=document.createDocumentFragment();names.forEach((n,i)=>{const tr=document.createElement('tr');cell(tr,(i+1)+'º');cell(tr,n);cell(tr,p.get(n),'previous');cell(tr,c.get(n),'current');cell(tr,score(n),'combined');frag.append(tr);});$('rows').replaceChildren(frag);}
async function start(){try{const r=await fetch('./data/ranking.json',{cache:'no-store'});if(!r.ok)throw Error('HTTP '+r.status);data=validate(await r.json());p=new Map(data.previous);c=new Map(data.current);dp=days(data.previous_start,data.previous_end);dc=days(data.current_start,data.current_end);const pm=month(data.previous_start),cm=month(data.current_start);$('previous').textContent=pm;$('current').textContent=cm;$('periods').textContent=`${pm}: ${dateBR(data.previous_start)} a ${dateBR(data.previous_end)} · ${cm}: ${dateBR(data.current_start)} a ${dateBR(data.current_end)}`;$('updated').textContent=data.updated?'Última atualização dos dados: '+new Date(data.updated).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}):'Dados iniciais incluídos no pacote · período até '+dateBR(data.current_end);$('method').textContent=`Fonte: Mercado Livre — tendências por categoria (vendas brutas). Nos modos mensais, ordem original da plataforma. Combinado = (${dp} × mês anterior + ${dc} × mês atual) / ${dp+dc}. Indicador experimental, não crescimento real dos últimos 30 dias.`;document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{mode=b.dataset.mode;draw();}));draw();$('controls').hidden=false;}catch(e){$('updated').classList.add('error');$('updated').textContent='Não foi possível carregar os resultados publicados: '+e.message;}}

// Barreira visual apenas: os arquivos do GitHub Pages continuam públicos.
const SENHA = 'andre123';
let loaded=false;
function enter(){ $('login').hidden=true; $('portal').hidden=false; if(!loaded){loaded=true;start();} }
$('login-form').addEventListener('submit', e => {
  e.preventDefault();
  const field = $('password');
  if (field.value !== SENHA) {
    $('login-error').textContent = 'Senha incorreta.';
    field.select();
    return;
  }
  field.value = '';
  $('login-error').textContent = '';
  enter();
});
$('logout').addEventListener('click',()=>{$('portal').hidden=true;$('login').hidden=false;$('password').value='';$('password').focus();});
// Cada carregamento começa na tela de entrada, sem reutilizar sessão anterior.
window.addEventListener('pageshow',e=>{if(e.persisted){$('portal').hidden=true;$('login').hidden=false;$('password').value='';$('login-error').textContent='';}});
