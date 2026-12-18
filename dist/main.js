const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const theme = one('.theme');
function labelTheme(){
  theme.setAttribute('aria-label',root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode');
}
labelTheme();
theme.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark'?'light':'dark';
  try { localStorage.setItem('theme',root.dataset.theme); } catch {}
  labelTheme();
};
const menu = one('button.menu');
function showMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  one('nav').classList.toggle('open',open);
}
menu.onclick = () => showMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click',e=>{if(!menu.contains(e.target)) showMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){showMenu(false);menu.focus()}
});
const links = all('nav a');
function highlight(){
  const current = links.filter(a=>one(a.hash).getBoundingClientRect().top < innerHeight*.38).pop();
  const bottom = scrollY + innerHeight >= root.scrollHeight - 4;
  links.forEach(a=>{
    const selected = bottom ? a.hash === '#contact' : a === current;
    a.classList.toggle('current', selected);
    if (selected) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);

for(const {src,alt} of photos){
  const image = new Image();
  image.src=src; image.alt=alt; image.loading='lazy';
  one('#photos').append(image);
}
one('#photos').hidden=!photos.length;

const project = one('#project');
function showProject(p){
  one('#project .content').innerHTML = `<div class="kicker">Project</div><h2 id="project-name">${p.name}</h2>
    ${p.details.map(t=>'<p>'+t+'</p>').join('')}
    ${p.repo ? '<a class="primary lift" href="https://github.com/'+p.repo+'">View on GitHub</a>' : ''}
    ${p.live?'<a href="'+p.live+'">Live dashboard</a>':''}`;
  project.showModal();project.scrollTop=0;
}
projects.forEach((p,index)=>{
  const card = document.createElement('button');
  card.className='card';
  card.setAttribute('aria-haspopup','dialog');
  card.setAttribute('aria-label','Read about '+p.name);
  card.innerHTML=`<span class="title">${p.name}<span class="toggle"></span></span>
    <span class="desc">${p.short}</span>
    <span class="badges">${p.tags.map(t=>'<span>'+t+'</span>').join('')}</span>`;
  card.onclick=()=>showProject(p);
  one(index<4?'.cards':'#more-projects').append(card);
});
const more=one('.more');
more.onclick=()=>{
  const expand=one('#more-projects').hidden;
  one('#more-projects').hidden=!expand;
  more.textContent=expand?'Show fewer projects':'More projects';
  more.setAttribute('aria-expanded',String(expand));
  one('#projects').classList.toggle('expanded',expand);
  if(expand) one('#more-projects button').focus({preventScroll:true});
  (expand?one('#more-projects'):one('#projects')).scrollIntoView({block:'start'});
};
highlight();
all('dialog').forEach(dialog=>{
  dialog.querySelector('.dismiss').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{
    if(e.target!==dialog)return;
    const b=dialog.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) dialog.close();
  });
});
let copied;
one('.copy').onclick=async()=>{
  const label=one('.mail span');
  const email=one('.mail a');
  try { await navigator.clipboard.writeText(email.textContent); label.textContent='Copied!'; }
  catch {
    const range=document.createRange();range.selectNodeContents(email);
    window.getSelection().removeAllRanges();window.getSelection().addRange(range);
    label.textContent='Email selected. Use your copy shortcut.';
  }
  clearTimeout(copied);copied=setTimeout(()=>label.textContent='',3500);
};

const game=one('#game'), grid=one('.grid'), score=one('.score span');
let moves,pairs,first,delay;
function newGame(){
  clearTimeout(delay);
  delay=null;first=null;moves=pairs=0;
  grid.replaceChildren();
  score.textContent='0 moves';
  one('.restart').textContent='Restart';
  const chips=['@','#','{}','//','<>','%'];
  const deck=[...chips,...chips];
  for(let i=deck.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  deck.forEach((value,index)=>{
    const tile=document.createElement('button');
    const hide=()=>{
      tile.textContent='?';tile.className='';
      tile.setAttribute('aria-label','Chip '+(index+1));
    };
    hide();
    tile.onclick=()=>{
      if(delay||tile.className)return;
      tile.textContent=value;tile.className='shown';
      tile.setAttribute('aria-label','Chip '+(index+1)+' '+value);
      if(!first){first={tile,value,hide};return}
      moves++;
      const previous=first;first=null;
      if(value===previous.value){
        tile.className=previous.tile.className='paired';
        tile.disabled=previous.tile.disabled=true;
        pairs++;
      }else{
        delay=setTimeout(()=>{hide();previous.hide();delay=null},810);
      }
      score.textContent=moves+(moves===1?' move':' moves');
      if(pairs===6){
        score.textContent='All pairs found in '+moves+' moves!';
        one('.restart').textContent='Play again';
      }
    };
    grid.append(tile);
  });
}
one('.computer').onclick=()=>{newGame();game.showModal()};
one('.restart').onclick=newGame;
game.onclose=()=>clearTimeout(delay);
