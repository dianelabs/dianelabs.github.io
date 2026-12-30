(() => {
'use strict';
const root=document.documentElement, $=id=>document.getElementById(id);
const safeGet=key=>{try{return localStorage.getItem(key)}catch{return null}};
const safeSet=(key,value)=>{try{localStorage.setItem(key,value)}catch{}};
let lang=locales.includes(safeGet('diane-language'))?safeGet('diane-language'):'zh-Hans';
let theme=safeGet('diane-theme')==='dark'?'dark':'light',filter='all',selected=null;
const t=key=>translations[lang][key]??translations['zh-Hans'][key]??key;
const make=(tag,className,value)=>{const element=document.createElement(tag);if(className)element.className=className;if(value!==undefined)element.textContent=value;return element};
function tagList(values){const container=make('div','tags');values.forEach(value=>container.append(make('span','',value)));return container}
function renderProjects(){
 const grid=$('project-grid');grid.replaceChildren();
 for(const [id,category,symbol,tags] of projects){
  if(filter!=='all'&&category!==filter)continue;
  const card=make('article','project-card');const head=make('div','project-top');
  head.append(make('span','project-symbol',symbol),make('span','status',t('status')));
  card.append(head,make('h3','',t(id+'Name')),make('span','repo','diane-'+id),make('p','',t(id+'Desc')),tagList(tags));
  const button=make('button','project-detail',t('detail')+' ↗');button.type='button';button.addEventListener('click',()=>openProject(id));card.append(button);grid.append(card);
 }
}
function updateDialog(){if(!selected)return;const p=projects.find(x=>x[0]===selected);$('dialog-title').textContent=t(selected+'Name')+' · diane-'+selected;$('dialog-status').textContent=t('status');$('dialog-description').textContent=t(selected+'Desc');$('dialog-stack').replaceChildren(...p[3].map(x=>make('span','',x)))}
function openProject(id){selected=id;updateDialog();$('project-dialog').showModal();$('close-dialog').focus()}
function syncTheme(){root.dataset.theme=theme;$('theme').textContent=theme==='dark'?'☀':'☾';$('theme').setAttribute('aria-pressed',String(theme==='dark'));document.querySelector('meta[name=theme-color]').content=theme==='dark'?'#0d1823':'#f9faf8'}
function applyLanguage(){
 root.lang=lang;$('language').value=lang;
 document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));
 document.title='Diane Labs — '+t('headline').replace('\n',' ');
 for(const [id,key] of [['menu','menu'],['theme','theme'],['top','top'],['close-dialog','close']]){const el=$(id);el.setAttribute('aria-label',t(key));el.title=t(key)}
 $('filters').setAttribute('aria-label',t('navProjects'));$('nav').setAttribute('aria-label',t('menu'));renderProjects();updateDialog();
}
$('language').addEventListener('change',event=>{lang=event.target.value;safeSet('diane-language',lang);applyLanguage()});
$('theme').addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';safeSet('diane-theme',theme);syncTheme()});
$('filters').addEventListener('click',event=>{const btn=event.target.closest('[data-filter]');if(!btn)return;filter=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(el=>{el.classList.toggle('active',el===btn);el.setAttribute('aria-pressed',String(el===btn))});renderProjects()});
function closeMenu(){$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
$('menu').addEventListener('click',()=>{const open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});
$('nav').addEventListener('click',event=>{if(event.target.closest('a'))closeMenu()});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
window.addEventListener('resize',()=>{if(window.innerWidth>1000)closeMenu()});
$('close-dialog').addEventListener('click',()=>$('project-dialog').close());
$('project-dialog').addEventListener('click',event=>{if(event.target===$('project-dialog')){const bounds=event.target.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)event.target.close()}});
$('project-dialog').addEventListener('close',()=>{selected=null});
const updateTop=()=>{$('top').hidden=window.scrollY<360};
window.addEventListener('scroll',updateTop,{passive:true});$('top').addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
$('year').textContent=new Date().getFullYear();applyLanguage();syncTheme();updateTop();
})();
