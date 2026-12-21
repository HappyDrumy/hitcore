const chosen=[["F50Hb0xaCP8", "페이커 VS  프제짱&저라뎃 역대급 매치 ㄷㄷ", "2019. 3. 21.", 343867], ["mCfHkv1eP-A", "이커형 방에서 훈수 두는 우리 저빡이들 평균 실력을 알아 볼까^0^", "2019. 3. 16.", 780552], ["EC0CcmLRabk", "바이 상향?? 내가 제대로 보여준다 근데 상대미드가.. ㅂㅈㅇ님??", "2019. 3. 11.", 120539], ["AZT4u45BQRE", "정글 아마추어 1위가 3대미드 쵸비한테 듀오신청을 한다면?? [하이라이트]", "2019. 3. 8.", 337450], ["PAgTfiPfloI", "저라뎃이랑 듀오하면 안되는이유│NEW 편집자영상", "2019. 3. 5.", 137396]];
const ranked=chosen.slice().sort((a,b)=>b[3]-a[3]);
const countJR=chosen.reduce((a,v)=>a+v[3],0);
const fmt=n=>n.toLocaleString('ko-KR');
const sum=115131781+11283800+countJR;
const data=(id,s)=>document.getElementById(id).innerHTML=s;
data('total',Math.floor(sum/1e8)+'<span>억</span> '+fmt(Math.round(sum%1e8/1e4))+'<span>만 회</span>');
data('edited',(695+chosen.length)+'<span>편 이상</span>');
const groups=[
['쪼낙','오버워치 · 영상 편집',[["gzVeB12Z6m0", "1등 도전중인 쪼낙을 눈에 불을 키고 저격하는 리거들... 과연 매칭은?ㅋㅋㅋㅋ [오버워치 쪼낙 프로핏]", "100만 회"], ["3nra76oPSbs", "개간지 리퍼를 만났습니다... [오버워치 쪼낙 프로핏]", "88.3만 회"], ["02xNAUXjDPI", "1등인지도 모르고 경쟁전 돌려버리는 사람 [Feat. 류제홍, 새별비, 준바, 스트라이커｜오버워치]", "64.7만 회"], ["HQzaTPQHyRo", "프로게이머가 부캐로 정체를 숨긴다면", "51.1만 회"], ["YWGjElGToiw", "모두가 사봉디를 팀밴한 게 아닐까?", "43.1만 회"], ["bzjVmVDjwKc", "넥슨 첫핵을 만나다", "37.9만 회"], ["yhEYcET43Mg", "무빙 개지리는 솔저", "265만 회", 1], ["7cQIhUP2YaA", "태어나서 처음으로 정치를 당해본 쪼낙", "229만 회", 1], ["OY_g_0MOLQ4", "1등의 기술", "210만 회", 1], ["hLaFt-FyHfU", "오버워치2 레전드 감동씬", "189만 회", 1], ["spbupWe8r18", "바스 원챔이 만든 레전드 명장면", "184만 회", 1], ["ps6aCb_z_Qo", "광물의 매운맛을 처음 본 쪼낙", "172만 회", 1], ["4eEIoml2iMQ", "1등의 기술", "150만 회", 1], ["rXQx1JGWF68", "은퇴 후 피지컬이 이정도라면..", "143만 회", 1], ["AymO4V1YNgY", "은퇴한 사람 맞아?", "112만 회", 1]]],
['유리글','메이플스토리 피아노 채널 썸네일 컨설팅',[
['9lwAcAFjnkM','빅토리아 아일랜드 피아노 63곡','210만 회'],
['zw6XlbDadik','수련의 숲','140만 회'],
['tAzwzW41n8M','아케인리버 피아노 52곡','95.5만 회']]],
['저라뎃','리그 오브 레전드 · 영상 편집',ranked.map(([id,title,date,views])=>[id,title,fmt(views)+'회'])]];
const $=s=>document.querySelector(s),url=id=>'https://www.youtube.com/watch?v='+id;
function thumb(el,id,short){
 el.onerror=()=>{el.onerror=null;el.src='https://i.ytimg.com/vi/'+id+'/mqdefault.jpg'};
 el.src='https://i.ytimg.com/vi/'+id+'/'+(short?'oardefault':'maxresdefault')+'.jpg'
}

const featured=[];
for(const [channel,,items] of groups){
 for(const item of items.slice(0,channel==='쪼낙'?6:2))featured.push([channel,...item]);
}
for(const item of groups[1][2].slice(2)){
 if(featured.length<10)featured.push(['유리글',...item]);
}
let pos=0;
const picks=featured.map(([channel,id,name],i)=>{
 const btn=document.createElement('button');
 btn.textContent=i+1;btn.title=channel+' · '+name;btn.setAttribute('aria-label',btn.title);
 btn.onclick=()=>show(i);$('#picks').append(btn);return btn
});
function show(n){
 pos=(n+featured.length)%featured.length;
 const [title,id,name,views]=featured[pos];
 $('#screen').href=url(id);$('#screen').ariaLabel=name+' 유튜브에서 보기';thumb($('#cover'),id);
 $('#num').textContent=String(pos+1).padStart(2,'0')+' / '+featured.length;
 $('#cat').textContent=title+'　'+views;$('#name').textContent=name;
 picks.forEach((btn,i)=>btn.setAttribute('aria-pressed',i===pos))
}
$('#prev').onclick=()=>show(pos-1);$('#next').onclick=()=>show(pos+1);show(0);
const tabs=[...document.querySelectorAll('#tabs button')];
function render(n){
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',n===j));
 $('#grid').replaceChildren();
 groups.forEach(([channel,role,items],j)=>{
 if(n&&n!==j+1)return;
 const group=document.createElement('div');group.className='group';
 group.innerHTML='<h3>'+channel+'</h3><p>'+role+'</p>';
 const list=document.createElement('div');list.className='list';
 items.forEach(([id,title,count,short],i)=>{
 const a=document.createElement('a');a.href=url(id);a.target='_blank';a.rel='noopener';
 a.innerHTML='<div class="pic"><img alt="" loading="lazy"><span>↗</span></div><small></small><strong></strong>';
 if(short)a.className='short';if(!j&&[0,3,6].includes(i)){const label=document.createElement('h4');label.textContent=['역대 조회수 TOP 3','최근 2년 조회수 TOP 3','쇼츠'][i/3];list.append(label)}
 thumb(a.querySelector('img'),id,short);
 a.querySelector('small').textContent=count;
 a.querySelector('strong').textContent=title;list.append(a)
 });group.append(list);$('#grid').append(group)
 })
}
tabs.forEach((b,j)=>b.onclick=()=>render(j));render(0);
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText('player_euneun');$('#copy').textContent='복사 완료'}catch{$('#copy').textContent='player_euneun'}}


for(const el of document.querySelectorAll('.feedback button,.reply,#enlarge')){
 el.onclick=()=>{
 const img=el.querySelector('img')||$('.reply img');
 const pic=img.closest('picture'),view=$('#view');
 view.classList.toggle('commentView',!!pic);
 if(pic){
   const ratio=parseFloat(getComputedStyle(pic).getPropertyValue('--factor'))/100;
   view.style.setProperty('--factor',ratio*100+'%');
   view.style.setProperty('--wide',Math.round(img.naturalWidth/ratio*1.2)+'px');
 }
 $('#view img').src=img.currentSrc||img.src;$('#view img').alt=img.alt;$('#view').showModal();
 $('#view div').scrollLeft=0;
 }
}

// 좁은 화면에서는 구간 폭을 동일하게 하고 구간 내 업로드 순서를 보존한다.
for(const el of document.querySelectorAll('.plot')){
 const original=el.querySelector('svg'), graph=original.cloneNode(true);
 graph.classList.add('compact');
 const spans=[...graph.querySelectorAll('.avg')].map(l=>[+l.getAttribute('x1')-3,+l.getAttribute('x2')+3]);
 const width=1480/spans.length;
 graph.querySelectorAll('circle').forEach(c=>{
   const x=+c.getAttribute('cx'),i=spans.findIndex(([a,b])=>x>=a&&x<=b);
   if(i<0)return;
   const [a,b]=spans[i];
   c.setAttribute('cx',width*(i+(x-a)/(b-a)));c.setAttribute('r',4.2);
 });
 for(const cls of ['.avg','.halo'])graph.querySelectorAll(cls).forEach((l,i)=>{
   l.setAttribute('x1',i*width+3);l.setAttribute('x2',(i+1)*width-3)
 });
 graph.setAttribute('viewBox','0 0 1620 '+original.viewBox.baseVal.height);
 original.after(graph);
}

// closedby를 지원하지 않는 브라우저에서도 바깥을 눌렀을 때만 닫는다.
for(const popup of document.querySelectorAll('dialog[closedby="any"]')){
 if('closedBy' in popup)continue;
 const outside=e=>{
  const r=popup.getBoundingClientRect();
  return e.target===popup&&(e.clientX<r.left||e.clientX>=r.right||e.clientY<r.top||e.clientY>=r.bottom);
 };
 let startedOutside=false;
 popup.addEventListener('pointerdown',e=>{startedOutside=outside(e)});
 popup.addEventListener('click',e=>{
  if(startedOutside&&outside(e))popup.close();
  startedOutside=false;
 });
}
