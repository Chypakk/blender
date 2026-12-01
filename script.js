
(function(){
'use strict';
/* ================= ДАННЫЕ КУРСА ================= */
const D='https://docs.blender.org/manual/ru/5.3/';
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const R=(k,t,s,u,l)=>({k,t,s,u,l:l||'EN'});
const COURSE=[
{id:'m1',num:1,color:'#ff7a1c',title:'Первый запуск',weeks:'Неделя 1',goal:'Уверенно летаешь по вьюпорту и рендеришь первую сцену.',lessons:[
 {id:'m1l1',type:'theory',hours:1,title:'Установка и первый запуск',desc:'Ставишь Blender 4.x, выбираешь язык, настраиваешь автосохранение и разбираешься, что где лежит. 15 минут — и ты в игре.',res:[
   R('a','Скачать Blender','blender.org','https://www.blender.org/download/'),
   R('v','Установка Blender с нуля','VideoSmile',yt('VideoSmile Blender установка первый запуск'),'RU'),
   R('a','Справочник: интерфейс','Blender Manual',D+'interface/index.html','RU')]},
 {id:'m1l2',type:'practice',hours:2,title:'Навигация во вьюпорте',desc:'Вращение, панорама, зум, виды с нампада. Доведи движения до автоматизма — дальше всё строится на них.',keys:['MMB','Shift+MMB','Numpad 1/3/7'],res:[
   R('v','Blender Fundamentals: Viewport Navigation','Blender Official',yt('blender fundamentals viewport navigation')),
   R('a','Редактор 3D-вьюпорта','Blender Manual', 'https://docs.blender.org/manual/ru/5.3/editors/3dview/index.html', 'RU')]},
 {id:'m1l3',type:'practice',hours:3,title:'Объекты и трансформации',desc:'G, R, S — три кита Blender. Перемещай, вращай, масштабируй и раскладывай объекты по коллекциям.',keys:['G','R','S','Tab'],res:[
   R('v','Blender Fundamentals: Objects & Transforms','Blender Official',yt('blender fundamentals objects transformations')),
   R('a','Сцены и объекты','Blender Manual',D+'scene_layout/index.html','RU')]},
 {id:'m1l4',type:'project',hours:3,title:'Мини-проект: пончик, часть 1',desc:'Легендарный донат Blender Guru. Собери базовую сцену: пончик, свет, камера — и получи первый рендер.',res:[
   R('v','Donut Tutorial 4.0 — Part 1','Blender Guru',yt('blender guru donut tutorial 4.0 part 1')),
   R('v','Пончик в Blender — урок 1','Денис Кожар',yt('Денис Кожар пончик blender урок 1'),'RU'),
   R('a','Официальные туториалы Blender','blender.org','https://www.blender.org/support/tutorials/')]}
]},
{id:'m2',num:2,color:'#3f8cff',title:'Полигональное моделирование',weeks:'Недели 2–3',goal:'Моделируешь чистую low-poly геометрию без паники.',lessons:[
 {id:'m2l1',type:'theory',hours:2,title:'Анатомия меша',desc:'Вершины, рёбра, полигоны и нормали. Почему модель — это оболочка, а не монолит, и что на самом деле видит рендер.',res:[
   R('a','Структура меша','Blender Manual',D+'modeling/meshes/structure.html','RU'),
   R('v','Get Good at Blender: Edit Mode Basics','Grant Abbitt',yt('grant abbitt get good at blender edit mode'))]},
 {id:'m2l2',type:'practice',hours:4,title:'Extrude, Inset, Bevel, Loop Cut',desc:'Четыре операции, которыми делается 80% моделей. Гоняй их на кубе, пока пальцы сами не находят клавиши.',keys:['E','I','Ctrl+B','Ctrl+R'],res:[
   R('v','Blender 4 Beginners: Edit Mode Tools','Grant Abbitt',yt('grant abbitt blender 4 beginner edit mode tools')),
   R('a','Инструменты меша','Blender Manual',D+'modeling/meshes/index.html','RU')]},
 {id:'m2l3',type:'theory',hours:3,title:'Топология: квады и edge flow',desc:'Почему квады лучше треугольников, как сетка течёт по форме и где прячутся артефакты сабдива.',res:[
   R('v','Topology explained for beginners','Grant Abbitt',yt('blender topology for beginners grant abbitt')),
   R('c','Разборы топологии на форуме','Blender Artists','https://blenderartists.org')]},
 {id:'m2l4',type:'project',hours:5,title:'Практика: low-poly улица',desc:'Собери из кубов домик, деревья и фонарь в изометрии. Чистая сетка, плоские цвета — и первый кадр в копилку.',res:[
   R('v','Low Poly House tutorial','Polygon Runway',yt('polygon runway low poly house blender')),
   R('a','Платные курсы Polygon Runway','polygonrunway.com','https://polygonrunway.com')]}
]},
{id:'m3',num:3,color:'#7ede57',title:'Модификаторы и hard-surface',weeks:'Неделя 4',goal:'Собираешь сложные формы стеком модификаторов.',lessons:[
 {id:'m3l1',type:'theory',hours:3,title:'Стек модификаторов',desc:'Subdivision, Mirror, Array — неразрушающая магия. Порядок модификаторов в стеке решает всё.',res:[
   R('a','Все модификаторы','Blender Manual',D+'modeling/modifiers/index.html','RU'),
   R('v','Modifiers explained','Default Cube',yt('default cube blender modifiers explained'))]},
 {id:'m3l2',type:'practice',hours:4,title:'Boolean + Bevel: hard-surface',desc:'Вырезай формы булевыми операциями и скругляй кромки. Главная техника sci-fi коробок и гаджетов.',keys:['Ctrl+B'],res:[
   R('v','Boolean workflow in Blender','YouTube',yt('blender hard surface boolean bevel workflow tutorial')),
   R('a','Модификатор Boolean','Blender Manual',D+'modeling/modifiers/generate/boolean.html','RU')]},
 {id:'m3l3',type:'practice',hours:3,title:'Кривые и текст',desc:'Bezier-кривые, экструзия профиля, 3D-текст и логотипы. Случаи, когда полигоны вообще не нужны.',res:[
   R('a','Кривые','Blender Manual',D+'modeling/curves/index.html','RU'),
   R('v','Blender curves tutorial','YouTube',yt('blender curves tutorial for beginners'))]},
 {id:'m3l4',type:'project',hours:5,title:'Практика: sci-fi контейнер',desc:'Панели, болты, скосы, потёртые кромки. Собери контейнер, который не стыдно поставить в кадр.',res:[
   R('v','Sci-fi crate tutorial','Grant Abbitt',yt('grant abbitt sci fi crate blender tutorial')),
   R('a','Модификатор Bevel','Blender Manual',D+'modeling/modifiers/generate/bevel.html','RU')]}
]},
{id:'m4',num:4,color:'#ff4d61',title:'UV, материалы, текстуры',weeks:'Недели 5–6',goal:'Разворачиваешь и красишь модель как профи.',lessons:[
 {id:'m4l1',type:'practice',hours:4,title:'UV-развёртка и швы',desc:'Разрезаешь модель по швам и раскладываешь на плоскости. Где прятать швы и как избежать растяжений.',keys:['U','Ctrl+E'],res:[
   R('v','UV Unwrapping for beginners','YouTube',yt('blender uv unwrapping tutorial for beginners')),
   R('a','UV-редактор','Blender Manual',D+'editors/uv/index.html','RU')]},
 {id:'m4l2',type:'theory',hours:3,title:'PBR и ноды шейдеров',desc:'Base Color, Metallic, Roughness — физика материалов на пальцах. Собираешь первый нодовый граф.',res:[
   R('a','Введение в шейдер-ноды','Blender Manual',D+'render/shader_nodes/introduction.html','RU'),
   R('v','Shader nodes for absolute beginners','YouTube',yt('blender shader nodes beginner tutorial'))]},
 {id:'m4l3',type:'practice',hours:4,title:'Процедурные материалы',desc:'Noise, Voronoi и Color Ramp вместо текстур: бесконечные материалы без единой картинки.',res:[
   R('v','Procedural materials','Ducky 3D',yt('ducky 3d procedural material blender tutorial')),
   R('a','Principled BSDF','Blender Manual',D+'render/shader_nodes/shader/principled.html','RU')]},
 {id:'m4l4',type:'practice',hours:3,title:'Готовые текстуры и texture paint',desc:'Подключаешь PBR-наборы, рисуешь поверх кистью и добавляешь уникальные детали.',res:[
   R('t','Бесплатные PBR-материалы','ambientCG','https://ambientcg.com'),
   R('t','Текстуры, HDRI, модели','Poly Haven','https://polyhaven.com'),
   R('v','Texture painting basics','YouTube',yt('blender texture painting tutorial basics'))]}
]},
{id:'m5',num:5,color:'#ff7a1c',title:'Свет, камера, рендер',weeks:'Неделя 7',goal:'Делаешь кадр, который не стыдно показать людям.',lessons:[
 {id:'m5l1',type:'theory',hours:2,title:'EEVEE против Cycles',desc:'Реалтайм против path tracing: когда какой движок, что такое сэмплы и почему Cycles шумит.',res:[
   R('a','EEVEE','Blender Manual',D+'render/eevee/index.html','RU'),
   R('a','Cycles','Blender Manual',D+'render/cycles/index.html','RU')]},
 {id:'m5l2',type:'practice',hours:4,title:'Схемы света и HDRI',desc:'Three-point lighting, HDRI-окружение и цветовой контраст. Свет делает 70% картинки.',res:[
   R('a','Источники света','Blender Manual',D+'render/lights/index.html','RU'),
   R('t','Бесплатные HDRI','Poly Haven','https://polyhaven.com/hdris'),
   R('v','Three point lighting tutorial','YouTube',yt('blender three point lighting tutorial'))]},
 {id:'m5l3',type:'practice',hours:3,title:'Камера и композиция',desc:'Фокусное расстояние, правило третей, глубина резкости. Ставишь камеру как оператор.',res:[
   R('a','Камеры','Blender Manual',D+'render/cameras.html','RU'),
   R('v','Camera composition tips','YouTube',yt('blender camera composition tips tutorial'))]},
 {id:'m5l4',type:'project',hours:5,title:'Практика: финальный рендер пропса',desc:'Доводишь sci-fi контейнер до портфолио-кадра: свет, фон, DoF и чистый рендер без шума.',res:[
   R('v','Improve your renders','Blender Guru',yt('blender guru how to make renders look better')),
   R('a','Рендеринг: справочник','Blender Manual',D+'render/index.html','RU')]}
]},
{id:'m6',num:6,color:'#3f8cff',title:'Скульптинг и органика',weeks:'Недели 8–9',goal:'Лепишь органику и возвращаешь её в чистую сетку.',lessons:[
 {id:'m6l1',type:'practice',hours:4,title:'Скульптинг: кисти и Dynotopo',desc:'Draw, Grab, Crease и динамическая топология. Лепишь как из глины — сетка нарастает сама.',keys:['F','Shift'],res:[
   R('a','Введение в скульптинг','Blender Manual',D+'sculpt_paint/sculpting/introduction/index.html','RU'),
   R('v','Sculpting for beginners','Grant Abbitt',yt('grant abbitt blender sculpting beginner tutorial'))]},
 {id:'m6l2',type:'practice',hours:5,title:'Блокинг стилизованного персонажа',desc:'Большие формы прежде деталей: голова, силуэт, пропорции. Стилизация прощает многое, кроме кривого силуэта.',res:[
   R('v','Stylized character sculpt','Grant Abbitt',yt('grant abbitt stylized character blender sculpt')),
   R('a','Скульптинг и покраска','Blender Manual',D+'sculpt_paint/index.html','RU')]},
 {id:'m6l3',type:'practice',hours:4,title:'Ретопология',desc:'Превращаешь миллионы полигонов скульпт-меша в чистую анимируемую сетку. Медитативно, честно.',res:[
   R('v','Retopology tutorial','YouTube',yt('blender retopology tutorial for beginners')),
   R('c','Вопросы по ретопологии','Blender Stack Exchange','https://blender.stackexchange.com/search?q=retopology')]},
 {id:'m6l4',type:'project',hours:6,title:'Практика: существо в портфолио',desc:'Скульпт → ретоп → материалы → рендер. Полный пайплайн органики на одной модели.',res:[
   R('v','Creature sculpt workflow','YouTube',yt('blender creature sculpting workflow timelapse')),
   R('t','Референсы и 3D-модели','Sketchfab','https://sketchfab.com')]}
]},
{id:'m7',num:7,color:'#7ede57',title:'Анимация и риггинг',weeks:'Недели 10–11',goal:'Оживляешь модели: ключи, кости, веса.',lessons:[
 {id:'m7l1',type:'practice',hours:3,title:'Ключевые кадры и Graph Editor',desc:'Timeline, ключи, интерполяция и кривые. Почему easeInOut оживляет, а linear убивает.',keys:['I','Space'],res:[
   R('a','Ключевые кадры','Blender Manual',D+'animation/keyframes/index.html','RU'),
   R('v','Blender Fundamentals: Animation','Blender Official',yt('blender fundamentals animation keyframes'))]},
 {id:'m7l2',type:'theory',hours:4,title:'Арматы и скиннинг',desc:'Кости, иерархия, привязка меша. Как скелет управляет геометрией и что такое vertex groups.',res:[
   R('a','Арматы','Blender Manual',D+'animation/armatures/index.html','RU'),
   R('v','Rigging for beginners','YouTube',yt('blender rigging tutorial for beginners armature'))]},
 {id:'m7l3',type:'practice',hours:4,title:'Weight paint',desc:'Красишь влияние костей и лечишь кривые сгибы. Плавные градиенты вместо дёрганых локтей.',keys:['Ctrl+Tab'],res:[
   R('a','Weight Paint','Blender Manual',D+'sculpt_paint/weight_paint/index.html','RU'),
   R('v','Weight painting explained','YouTube',yt('blender weight painting tutorial explained'))]},
 {id:'m7l4',type:'project',hours:4,title:'Практика: turntable и bounce',desc:'Классика портфолио: вращающийся пропс и прыгающий мячик с overshoot. Анимация, которую приятно пересматривать.',res:[
   R('v','Turntable animation','YouTube',yt('blender turntable animation tutorial')),
   R('a','Анимация: справочник','Blender Manual',D+'animation/index.html','RU')]}
]},
{id:'m8',num:8,color:'#ff4d61',title:'Geometry Nodes и физика',weeks:'Неделя 12',goal:'Строишь процедурные сцены и укрощаешь физику.',lessons:[
 {id:'m8l1',type:'practice',hours:4,title:'Geometry Nodes: первые деревья',desc:'Нодовое моделирование: разбросать камни по поверхности, вырастить лес, собрать параметрический забор.',res:[
   R('a','Geometry Nodes','Blender Manual',D+'modeling/geometry_nodes/index.html','RU'),
   R('v','Geometry Nodes for beginners','Default Cube',yt('default cube geometry nodes beginner tutorial'))]},
 {id:'m8l2',type:'practice',hours:4,title:'Физика: rigid body и cloth',desc:'Разрушаемая стена, скатерть на столе, дождь из кубов. Сим-кэш и почему всё взрывается.',res:[
   R('a','Физика','Blender Manual',D+'physics/index.html','RU'),
   R('v','Physics simulations basics','YouTube',yt('blender rigid body cloth simulation tutorial beginner'))]},
 {id:'m8l3',type:'practice',hours:3,title:'Композитинг',desc:'Glare, color balance, виньетка и denoise прямо в Blender. Финальные 10% крутости кадра.',res:[
   R('a','Композитинг','Blender Manual',D+'compositing/index.html','RU'),
   R('v','Compositor tutorial','YouTube',yt('blender compositor tutorial glare color grading'))]}
]},
{id:'m9',num:9,color:'#ffc233',title:'Портфолио и специализация',weeks:'Недели 13–14',goal:'Публикуешь первую серьёзную работу и выбираешь путь.',lessons:[
 {id:'m9l1',type:'theory',hours:2,title:'Выбор специализации',desc:'Gamedev, motion design, archviz, персонажи или environment art. Куда расти и что качать дальше.',res:[
   R('v','3D career paths','YouTube',yt('3d artist career paths blender gamedev motion design')),
   R('c','Сообщество r/blender','Reddit','https://www.reddit.com/r/blender/')]},
 {id:'m9l2',type:'practice',hours:3,title:'ArtStation и Sketchfab',desc:'Оформляешь кейс: beauty-рендер, wireframe, breakdown. Работа без презентации — наполовину не работа.',res:[
   R('t','Портфолио 3D-художников','ArtStation','https://www.artstation.com'),
   R('t','Публикация 3D в браузере','Sketchfab','https://sketchfab.com'),
   R('v','Portfolio presentation tips','YouTube',yt('3d artist portfolio artstation presentation tips'))]},
 {id:'m9l3',type:'project',hours:12,title:'Финальный проект: законченная сцена',desc:'Полный цикл без туториала: идея → блокинг → детали → материалы → свет → рендер → публикация и фидбек.',res:[
   R('c','Фидбек на форуме','Blender Artists','https://blenderartists.org'),
   R('t','HDRI и текстуры для сцены','Poly Haven','https://polyhaven.com'),
   R('a','Новости и разборы','Blender Nation','https://www.blendernation.com')]}
]}];
const LESSONS=[];COURSE.forEach(m=>{m.hours=m.lessons.reduce((s,l)=>s+l.hours,0);m.lessons.forEach(l=>LESSONS.push({l,m,idx:LESSONS.length}));});
const TOTAL_H=LESSONS.reduce((s,x)=>s+x.l.hours,0);
const TOTAL_RES=LESSONS.reduce((s,x)=>s+x.l.res.length,0);
const TYPE_NAME={theory:'теория',practice:'практика',project:'проект'};

/* ================= УТИЛИТЫ / СОСТОЯНИЕ ================= */
const $=id=>document.getElementById(id);
const $$=s=>Array.from(document.querySelectorAll(s));
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const DKEY='bmap.done.v1',TKEY='bmap.tempo.v1',UKEY='bmap.ui.v1';
let done=new Set();
try{const raw=JSON.parse(localStorage.getItem(DKEY)||'[]');if(Array.isArray(raw))done=new Set(raw.filter(id=>LESSONS.some(x=>x.l.id===id)));}catch(e){}
const state={q:'',type:'all',status:'all',view:'map',sort:'course',tempo:9};
try{const t=parseInt(localStorage.getItem(TKEY));if(t>=2&&t<=20)state.tempo=t;}catch(e){}
try{const u=JSON.parse(localStorage.getItem(UKEY)||'{}');if(u.view==='list')state.view='list';if(['all','theory','practice','project'].includes(u.type))state.type=u.type;if(['all','todo','done'].includes(u.status))state.status=u.status;if(['course','hoursAsc','hoursDesc','title'].includes(u.sort))state.sort=u.sort;}catch(e){}
const save=()=>{try{localStorage.setItem(DKEY,JSON.stringify([...done]));}catch(e){}};
const saveUI=()=>{try{localStorage.setItem(UKEY,JSON.stringify({view:state.view,type:state.type,status:state.status,sort:state.sort}));}catch(e){}};
const plural=(n,f)=>{n=Math.abs(n)%100;const d=n%10;if(n>10&&n<20)return f[2];if(d>1&&d<5)return f[1];if(d===1)return f[0];return f[2];};
const IC={
 tick:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L19 7"/></svg>',
 chev:'<svg class="l-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
 v:'<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
 a:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/></svg>',
 t:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 22V12M12 12l9-5M12 12L3 7"/></svg>',
 c:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5h16v10H9l-5 4z"/></svg>',
 arr:'<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17L17 7M9 7h8v8"/></svg>'};
const KIND_NAME={v:'Видео',a:'Статья',t:'Инструмент',c:'Комьюнити'};

/* ================= ТОСТЫ ================= */
function toast(msg,kind,action){
 const box=$('toasts');while(box.children.length>=3)box.firstChild.remove();
 const t=document.createElement('div');t.className='toast '+(kind||'info');
 t.innerHTML='<span class="dot"></span><span style="flex:1">'+msg+'</span>';
 let killed=false;const kill=()=>{if(killed)return;killed=true;t.classList.add('out');setTimeout(()=>t.remove(),260);};
 if(action){const b=document.createElement('button');b.className='undo';b.textContent=action.label;b.onclick=()=>{action.fn();kill();};t.appendChild(b);}
 box.appendChild(t);setTimeout(kill,6000);
}

/* ================= ПОСТРОЕНИЕ КАРТЫ ================= */
const mapRows={},modEls={},modBars={},modCnts={},modNodes={},modBulks={},miniBars={},miniCnts={};
function buildMap(){
 const rm=$('roadmap');
 COURSE.forEach((m,mi)=>{
  const art=document.createElement('article');
  art.className='mod reveal';art.id='mod-'+m.id;art.style.setProperty('--mc',m.color);art.style.setProperty('--d',(mi%2)*80+'ms');
  const lessonsHtml=m.lessons.map(l=>
   '<li class="lesson'+(l.type==='project'?' project':'')+'" data-id="'+l.id+'" tabindex="0" role="button" aria-label="'+l.title+'">'+
   '<button class="check" aria-pressed="false" aria-label="Отметить: '+l.title+'">'+IC.tick+'</button>'+
   '<div class="l-main"><div class="l-title">'+l.title+'</div>'+
   '<div class="l-meta"><i class="tt tt-'+l.type+'">'+TYPE_NAME[l.type]+'</i><span>'+l.hours+' ч</span><span>'+l.res.length+' '+plural(l.res.length,['ссылка','ссылки','ссылок'])+'</span><span class="next-chip">дальше ▸</span></div></div>'+IC.chev+'</li>').join('');
  art.innerHTML=
   '<div class="node">'+String(m.num).padStart(2,'0')+'</div>'+
   '<div class="card"><div class="mod-badge"><span>Этап '+String(m.num).padStart(2,'0')+' · '+m.weeks+'</span><span class="hrs">≈ '+m.hours+' ч</span></div>'+
   '<h3>'+m.title+'</h3><p class="mod-goal">'+m.goal+'</p>'+
   '<div class="mod-prog"><div class="bar"><i></i></div><span class="cnt">0/'+m.lessons.length+'</span></div>'+
   '<ul class="lessons">'+lessonsHtml+'</ul>'+
   '<div class="mod-foot"><span class="hint">клик по уроку — детали и ссылки</span><button class="bulk" data-mod="'+m.id+'">Отметить этап ✓</button></div></div>'+
   '<div class="side"><div class="gnum">'+String(m.num).padStart(2,'0')+'</div><div class="gweek">'+m.weeks+'</div><div class="ghours">≈ '+m.hours+' часов · '+m.lessons.length+' '+plural(m.lessons.length,['урок','урока','уроков'])+'</div></div>';
  rm.appendChild(art);
  modEls[m.id]=art;modBars[m.id]=art.querySelector('.bar i');modCnts[m.id]=art.querySelector('.cnt');
  modNodes[m.id]=art.querySelector('.node');modBulks[m.id]=art.querySelector('.bulk');
  m.lessons.forEach(l=>{mapRows[l.id]=art.querySelector('[data-id="'+l.id+'"]');});
 });
 rm.addEventListener('click',e=>{
  const bulk=e.target.closest('.bulk');if(bulk){bulkModule(bulk.dataset.mod);return;}
  const chk=e.target.closest('.check');if(chk){toggleDone(chk.closest('.lesson').dataset.id);return;}
  const row=e.target.closest('.lesson');if(row)openDrawer(row.dataset.id);
 });
 rm.addEventListener('keydown',e=>{
  if(e.key==='Enter'||e.key===' '){const row=e.target.closest('.lesson');if(row&&e.target===row){e.preventDefault();openDrawer(row.dataset.id);}}
 });
}
function buildMini(){
 const box=$('modMini');
 COURSE.forEach(m=>{
  const r=document.createElement('div');r.className='mini-row';r.style.setProperty('--mc',m.color);r.setAttribute('role','button');r.tabIndex=0;
  r.innerHTML='<span class="mn">'+String(m.num).padStart(2,'0')+'</span><span class="mt">'+m.title+'</span><div class="bar"><i></i></div><span class="mc">0/'+m.lessons.length+'</span>';
  const go=()=>{const el=modEls[m.id];el.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'center'});};
  r.addEventListener('click',go);r.addEventListener('keydown',e=>{if(e.key==='Enter')go();});
  box.appendChild(r);miniBars[m.id]=r.querySelector('.bar i');miniCnts[m.id]=r.querySelector('.mc');
 });
}

/* ================= ФИЛЬТРЫ / СПИСОК ================= */
function matches(l,m){
 if(state.type!=='all'&&l.type!==state.type)return false;
 const dn=done.has(l.id);
 if(state.status==='todo'&&dn)return false;
 if(state.status==='done'&&!dn)return false;
 if(state.q){const hay=(l.title+' '+l.desc+' '+m.title+' '+l.res.map(r=>r.t+' '+r.s).join(' ')).toLowerCase();if(!hay.includes(state.q))return false;}
 return true;
}
function renderList(){
 let arr=LESSONS.filter(x=>matches(x.l,x.m));
 if(state.sort==='hoursAsc')arr=[...arr].sort((a,b)=>a.l.hours-b.l.hours);
 else if(state.sort==='hoursDesc')arr=[...arr].sort((a,b)=>b.l.hours-a.l.hours);
 else if(state.sort==='title')arr=[...arr].sort((a,b)=>a.l.title.localeCompare(b.l.title,'ru'));
 $('listView').innerHTML='<div class="list-head"><span></span><span>Урок</span><span class="col-type">Тип</span><span>Часы</span><span class="col-res">Материалы</span><span></span></div>'+
 arr.map(x=>{const l=x.l,m=x.m;return '<div class="lrow'+(done.has(l.id)?' done':'')+'" data-id="'+l.id+'" style="--mc:'+m.color+'" tabindex="0" role="button">'+
  '<button class="check" aria-pressed="'+done.has(l.id)+'" aria-label="Отметить: '+l.title+'">'+IC.tick+'</button>'+
  '<div class="l-main"><div class="l-title">'+(l.type==='project'?'★ ':'')+l.title+'</div><div class="lmod">Этап '+m.num+' · '+m.title+'</div></div>'+
  '<span class="col-type"><i class="tt tt-'+l.type+'">'+TYPE_NAME[l.type]+'</i></span><span class="lh">'+l.hours+' ч</span>'+
  '<span class="lr col-res">'+l.res.length+' '+plural(l.res.length,['ссылка','ссылки','ссылок'])+'</span>'+IC.chev+'</div>';}).join('');
}
$('listView').addEventListener('click',e=>{
 const chk=e.target.closest('.check');if(chk){toggleDone(chk.closest('.lrow').dataset.id);return;}
 const row=e.target.closest('.lrow');if(row)openDrawer(row.dataset.id);
});
$('listView').addEventListener('keydown',e=>{
 if(e.key==='Enter'){const row=e.target.closest('.lrow');if(row&&e.target===row)openDrawer(row.dataset.id);}
});
function applyFilters(){
 let shown=0;
 COURSE.forEach(m=>{let vis=0;m.lessons.forEach(l=>{const ok=matches(l,m);mapRows[l.id].classList.toggle('hide',!ok);if(ok)vis++;});modEls[m.id].classList.toggle('hide',vis===0);shown+=vis;});
 $('countLabel').textContent=shown+' / '+LESSONS.length+' '+plural(LESSONS.length,['урок','урока','уроков']);
 $('empty').classList.toggle('hide',shown>0);
 $('roadmap').classList.toggle('hide',state.view!=='map'||shown===0);
 $('listView').classList.toggle('hide',state.view!=='list'||shown===0);
 if(state.view==='list')renderList();
}

/* ================= ОБНОВЛЕНИЕ СОСТОЯНИЯ ================= */
let nextRow=null,drawerId=null;
function refresh(){
 const dc=done.size,dh=LESSONS.reduce((s,x)=>s+(done.has(x.l.id)?x.l.hours:0),0);
 const pct=dc/LESSONS.length;
 $('navRing').style.strokeDashoffset=(62.83*(1-pct)).toFixed(2);
 $('navPct').textContent=Math.round(pct*100)+'%';
 $('bigRing').style.strokeDashoffset=(402.12*(1-pct)).toFixed(2);
 $('bigPct').textContent=Math.round(pct*100)+'%';
 let cm=0;
 COURSE.forEach(m=>{
  const d=m.lessons.filter(l=>done.has(l.id)).length,full=d===m.lessons.length;if(full)cm++;
  const w=(d/m.lessons.length*100)+'%';
  modBars[m.id].style.width=w;miniBars[m.id].style.width=w;
  modCnts[m.id].textContent=d+'/'+m.lessons.length;miniCnts[m.id].textContent=d+'/'+m.lessons.length;
  modEls[m.id].classList.toggle('complete',full);
  modNodes[m.id].innerHTML=full?IC.tick:String(m.num).padStart(2,'0');
  modBulks[m.id].textContent=full?'Сбросить этап':'Отметить этап ✓';
 });
 $('pLess').textContent=dc+' / '+LESSONS.length;
 $('pHours').textContent=dh+' / '+TOTAL_H+' ч';
 $('pMods').textContent=cm+' / '+COURSE.length;
 LESSONS.forEach(x=>{const r=mapRows[x.l.id],dn=done.has(x.l.id);r.classList.toggle('done',dn);r.querySelector('.check').setAttribute('aria-pressed',dn);});
 if(nextRow)nextRow.classList.remove('next');
 const nx=LESSONS.find(x=>!done.has(x.l.id));
 nextRow=nx?mapRows[nx.l.id]:null;
 if(nextRow)nextRow.classList.add('next');
 $('ctaContinue').title=nx?('Следующий урок: '+nx.l.title):'Курс пройден полностью';
 updateFinish(dh);
 if(drawerId)syncDrawerToggle();
 applyFilters();
}
function toggleDone(id,silent){
 const was=done.has(id);was?done.delete(id):done.add(id);save();refresh();
 if(!silent&&!was){
  const m=COURSE.find(m=>m.lessons.some(l=>l.id===id));
  if(m.lessons.every(l=>done.has(l.id))){
   if(done.size===LESSONS.length)toast('Курс закрыт полностью. Портфолио ждёт 🏆','ok');
   else toast('Этап '+m.num+' завершён — дальше больше','ok');
  }
 }
}
function bulkModule(mid){
 const m=COURSE.find(m=>m.id===mid),snap=new Set(done);
 const all=m.lessons.every(l=>done.has(l.id));
 m.lessons.forEach(l=>all?done.delete(l.id):done.add(l.id));
 save();refresh();
 toast(all?('Этап '+m.num+' сброшен'):('Этап '+m.num+' закрыт 🔥'),all?'warn':'ok',{label:'Вернуть',fn(){done=snap;save();refresh();}});
}
function resetAll(){
 if(!done.size){toast('Прогресс и так пуст','info');return;}
 const snap=new Set(done);done=new Set();save();refresh();
 toast('Прогресс сброшен — '+LESSONS.length+' '+plural(LESSONS.length,['урок','урока','уроков'])+' снова ждут','warn',{label:'Вернуть',fn(){done=snap;save();refresh();}});
}
function updateFinish(dh){
 const rem=TOTAL_H-(dh===undefined?LESSONS.reduce((s,x)=>s+(done.has(x.l.id)?x.l.hours:0),0):dh);
 const el=$('finishLabel');
 if(rem<=0){el.textContent='Всё пройдено — можно брать заказы 🏆';return;}
 const weeks=Math.max(1,Math.ceil(rem/state.tempo));
 const d=new Date(Date.now()+weeks*7*864e5);
 const fmt=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',year:'numeric'});
 el.textContent='Финиш ≈ '+fmt.format(d)+' · осталось '+rem+' ч (~'+weeks+' нед)';
}
function continueLearning(){
 const nx=LESSONS.find(x=>!done.has(x.l.id));
 if(!nx){$('progress').scrollIntoView({behavior:REDUCED?'auto':'smooth'});toast('Всё пройдено — снимай сливки 🏆','ok');return;}
 openDrawer(nx.l.id);
}

/* ================= DRAWER ================= */
const drawer=$('drawer'),scrim=$('scrim');
function openDrawer(id){
 const x=LESSONS.find(x=>x.l.id===id);if(!x)return;
 drawerId=id;const l=x.l,m=x.m;
 drawer.style.setProperty('--mc',m.color);
 $('dMod').textContent='Этап '+String(m.num).padStart(2,'0')+' · '+m.title+' · '+m.weeks;
 $('dBody').innerHTML='<h3>'+l.title+'</h3>'+
  '<div class="d-meta"><span class="dm"><i class="tt tt-'+l.type+'" style="margin-right:4px">'+TYPE_NAME[l.type]+'</i></span><span class="dm">≈ '+l.hours+' ч</span><span class="dm">урок '+(x.idx+1)+' / '+LESSONS.length+'</span></div>'+
  '<p class="d-desc">'+l.desc+'</p>'+
  (l.keys?'<div class="d-keys">'+l.keys.map(k=>'<kbd>'+k+'</kbd>').join('')+'</div>':'')+
  '<h4>Материалы урока</h4><p class="d-note">видео-ссылки ведут на точный запрос YouTube — так они не протухают</p>'+
  '<div class="res-list">'+l.res.map(r=>'<a class="res" href="'+r.u+'" target="_blank" rel="noopener"><span class="res-ic k-'+r.k+'">'+IC[r.k]+'</span><span class="res-tx"><b>'+r.t+'</b><i>'+KIND_NAME[r.k]+' · '+r.s+' <em class="lang'+(r.l==='RU'?' ru':'')+'">'+r.l+'</em></i></span>'+IC.arr+'</a>').join('')+'</div>';
 $('dPrev').disabled=x.idx===0;
 $('dNext').disabled=x.idx===LESSONS.length-1;
 syncDrawerToggle();
 scrim.classList.add('open');drawer.classList.add('open');document.body.classList.add('lock');
 $('dClose').focus();
}
function closeDrawer(){
 drawerId=null;scrim.classList.remove('open');drawer.classList.remove('open');document.body.classList.remove('lock');
}
function drawerNav(d){
 if(!drawerId)return;
 const i=LESSONS.findIndex(x=>x.l.id===drawerId)+d;
 if(i>=0&&i<LESSONS.length)openDrawer(LESSONS[i].l.id);
}
function syncDrawerToggle(){
 const dn=done.has(drawerId),b=$('dToggle');
 b.className='dbtn'+(dn?' is-done':'');b.setAttribute('aria-pressed',dn);
 b.innerHTML=IC.tick+(dn?' Пройдено — отменить':' Отметить пройденным');
}
$('dClose').onclick=closeDrawer;scrim.onclick=closeDrawer;
$('dToggle').onclick=()=>{if(drawerId)toggleDone(drawerId);};
$('dPrev').onclick=()=>drawerNav(-1);
$('dNext').onclick=()=>drawerNav(1);
drawer.addEventListener('keydown',e=>{
 if(e.key!=='Tab')return;
 const f=Array.from(drawer.querySelectorAll('button:not(:disabled),a[href]')).filter(el=>el.offsetParent!==null);
 if(!f.length)return;
 const first=f[0],last=f[f.length-1];
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});

/* ================= ТУЛБАР ================= */
let searchT=null;
$('search').addEventListener('input',e=>{clearTimeout(searchT);searchT=setTimeout(()=>{state.q=e.target.value.trim().toLowerCase();applyFilters();},120);});
$$('.chip').forEach(c=>c.onclick=()=>{state.type=c.dataset.type;$$('.chip').forEach(x=>x.classList.toggle('on',x===c));saveUI();applyFilters();});
$('statusSel').onchange=e=>{state.status=e.target.value;saveUI();applyFilters();};
$('sortSel').onchange=e=>{state.sort=e.target.value;saveUI();applyFilters();};
$$('.viewtog button').forEach(b=>b.onclick=()=>{
 state.view=b.dataset.view;$$('.viewtog button').forEach(x=>x.classList.toggle('on',x===b));
 $('sortSel').disabled=state.view!=='list';saveUI();applyFilters();
});
$('clearFilters').onclick=()=>{
 state.q='';state.type='all';state.status='all';
 $('search').value='';$('statusSel').value='all';
 $$('.chip').forEach(x=>x.classList.toggle('on',x.dataset.type==='all'));
 saveUI();applyFilters();
};
$('ctaContinue').onclick=continueLearning;
$('ctaStart').onclick=continueLearning;
$('btnContinue2').onclick=continueLearning;
$('btnReset').onclick=resetAll;
function paintRange(el){const p=(el.value-el.min)/(el.max-el.min)*100;el.style.background='linear-gradient(90deg,var(--orange) '+p+'%,var(--line) '+p+'%)';}
const tempo=$('tempo');
tempo.value=state.tempo;paintRange(tempo);$('tempoVal').textContent=state.tempo+' ч/нед';
tempo.addEventListener('input',()=>{state.tempo=+tempo.value;paintRange(tempo);$('tempoVal').textContent=state.tempo+' ч/нед';try{localStorage.setItem(TKEY,state.tempo);}catch(e){}updateFinish();});

/* ================= КЛАВИАТУРА / НАВИГАЦИЯ ================= */
const isTyping=()=>['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){if(drawerId)closeDrawer();else $('mmenu').classList.remove('open');return;}
 if(drawerId&&!isTyping()){if(e.key==='ArrowLeft'){e.preventDefault();drawerNav(-1);}if(e.key==='ArrowRight'){e.preventDefault();drawerNav(1);}return;}
 if(e.key==='/'&&!isTyping()){e.preventDefault();$('search').focus();}
});
$('burger').onclick=()=>$('mmenu').classList.toggle('open');
$$('#mmenu a').forEach(a=>a.addEventListener('click',()=>$('mmenu').classList.remove('open')));
let scrollTick=false;
addEventListener('scroll',()=>{
 if(scrollTick)return;scrollTick=true;
 requestAnimationFrame(()=>{
  document.documentElement.style.setProperty('--sy',scrollY);
  $('nav').classList.toggle('scrolled',scrollY>10);
  scrollTick=false;
 });
},{passive:true});
const secIO=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){$$('.nav-links a').forEach(a=>a.classList.toggle('active',a.dataset.sec===en.target.id));}});},{rootMargin:'-40% 0px -55% 0px'});
['map','progress','resources','tips'].forEach(id=>secIO.observe($(id)));
const revIO=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');revIO.unobserve(en.target);}});},{threshold:.1,rootMargin:'0px 0px -30px 0px'});
function countUp(el,target){
 if(REDUCED){el.textContent=target;return;}
 const t0=performance.now(),dur=1000;
 const step=t=>{const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=Math.round(target*e);if(p<1)requestAnimationFrame(step);};
 requestAnimationFrame(step);
}

/* ================= БИБЛИОТЕКА РЕСУРСОВ ================= */
const LIB=[
 {title:'Справочники',k:'a',links:[
  ['Blender Manual','Каждая кнопка объяснена','https://docs.blender.org/manual/en/latest/','EN'],
  ['Blender Tutorials','Официальная подборка уроков','https://www.blender.org/support/tutorials/','EN'],
  ['Blender Studio Training','Курсы от команды Blender','https://studio.blender.org/training/','EN'],
  ['CG Cookie','Курсы + бесплатный блог','https://cgcookie.com','EN']]},
 {title:'YouTube-каналы',k:'v',links:[
  ['Blender Guru','Пончик и разборы рендера','https://www.youtube.com/@blenderguru','EN'],
  ['Grant Abbitt','Лучший друг новичка','https://www.youtube.com/@grabbitt','EN'],
  ['Polygon Runway','Low-poly и изометрия','https://www.youtube.com/@PolygonRunway','EN'],
  ['Blender Official','Fundamentals и релизы','https://www.youtube.com/@BlenderOfficial','EN'],
  ['Денис Кожар','Уроки Blender на русском','https://www.youtube.com/@DenisKozhar','RU'],
  ['VideoSmile','Русскоязычные курсы','https://www.youtube.com/@VideoSmile','RU']]},
 {title:'Ассеты',k:'t',links:[
  ['Poly Haven','HDRI, текстуры, модели. CC0','https://polyhaven.com','EN'],
  ['ambientCG','Сотни PBR-материалов. CC0','https://ambientcg.com','EN'],
  ['BlenderKit','Материалы прямо во вьюпорте','https://www.blenderkit.com','EN'],
  ['Sketchfab','Референсы и чужие сетки','https://sketchfab.com','EN']]},
 {title:'Комьюнити',k:'c',links:[
  ['Blender Artists','Главный форум: фидбек','https://blenderartists.org','EN'],
  ['Blender Stack Exchange','Ответы на «почему не работает»','https://blender.stackexchange.com','EN'],
  ['r/blender','Работы, мемы, советы','https://www.reddit.com/r/blender/','EN'],
  ['Blender Nation','Новости экосистемы','https://www.blendernation.com','EN']]}];
$('resGrid').innerHTML=LIB.map((g,i)=>'<div class="res-group reveal" style="--d:'+(i*70)+'ms"><div class="rg-head"><span class="rg-ic k-'+g.k+'">'+IC[g.k]+'</span><h3>'+g.title+'</h3></div><div class="rg-links">'+
 g.links.map(l=>'<a class="rlink" href="'+l[2]+'" target="_blank" rel="noopener"><span class="rt"><b>'+l[0]+'</b><i>'+l[1]+'</i></span><em class="lang'+(l[3]==='RU'?' ru':'')+'">'+l[3]+'</em>'+IC.arr+'</a>').join('')+'</div></div>').join('');

/* ================= 3D-ВЬЮПОРТ (софтверный рендер пончика) ================= */
const canvas=$('vpCanvas'),stage=$('vpStage'),ctx=canvas.getContext('2d');
const COLORS={orange:[255,122,28],blue:[63,140,255],green:[126,222,87]};
const vp={yaw:.7,pitch:.35,dist:4.6,tYaw:.7,tPitch:.35,tDist:4.6,mode:'wire',density:24,speed:.5,glow:.55,light:135,grid:true,auto:!REDUCED,color:'orange',visible:true};
let W=0,H=0,DPR=1,vignette=null,geo=null,rx,ry,rz,px,py,pz,faceOrder,fz;
let gizmoBalls=[],fps=60,lastT=0,statsT=0;
const pointers=new Map();let lastPinch=0,lastDrag=null;
function buildTorus(U){
 const V=Math.max(8,Math.round(U*.55)),R0=1,r0=.42,n=U*V;
 const pos=new Float32Array(n*3);
 for(let i=0;i<U;i++){const u=i/U*Math.PI*2,cu=Math.cos(u),su=Math.sin(u);
  for(let j=0;j<V;j++){const v=j/V*Math.PI*2,k=(i*V+j)*3;
   pos[k]=(R0+r0*Math.cos(v))*cu;pos[k+1]=r0*Math.sin(v);pos[k+2]=(R0+r0*Math.cos(v))*su;}}
 const faces=[],edges=[];
 for(let i=0;i<U;i++){const i2=(i+1)%U;
  for(let j=0;j<V;j++){const j2=(j+1)%V,a=i*V+j,b=i2*V+j,c=i2*V+j2,d=i*V+j2;
   faces.push([a,b,c,d]);edges.push([a,b],[a,d]);}}
 geo={U,V,n,pos,faces,edges};
 rx=new Float32Array(n);ry=new Float32Array(n);rz=new Float32Array(n);
 px=new Float32Array(n);py=new Float32Array(n);pz=new Float32Array(n);
 faceOrder=faces.map((_,i)=>i);fz=new Float32Array(faces.length);
}
function resize(){
 const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
 DPR=Math.min(devicePixelRatio||1,2);W=w;H=h;
 canvas.width=Math.round(w*DPR);canvas.height=Math.round(h*DPR);
 ctx.setTransform(DPR,0,0,DPR,0,0);
 vignette=ctx.createRadialGradient(w/2,h*.45,Math.min(w,h)*.2,w/2,h/2,Math.max(w,h)*.78);
 vignette.addColorStop(0,'#161a23');vignette.addColorStop(1,'#0e1015');
}
new ResizeObserver(resize).observe(stage);
new IntersectionObserver(es=>{vp.visible=es[0].isIntersecting;},{threshold:0}).observe(stage);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function rot(x,y,z,cy,sy,cp,sp){const x1=x*cy-z*sy,z1=x*sy+z*cy;return[x1,y*cp-z1*sp,y*sp+z1*cp];}
function frame(t){
 requestAnimationFrame(frame);
 const dt=clamp(t-lastT||16,1,100);lastT=t;
 if(!vp.visible||document.hidden||!W||!geo)return;
 fps=fps*.92+(1000/dt)*.08;
 if(vp.auto&&pointers.size===0)vp.tYaw+=.0035*vp.speed*(dt/16.7);
 const f=1-Math.exp(-dt/90);
 vp.yaw+=(vp.tYaw-vp.yaw)*f;vp.pitch+=(vp.tPitch-vp.pitch)*f;vp.dist+=(vp.tDist-vp.dist)*f;
 const cy=Math.cos(vp.yaw),sy=Math.sin(vp.yaw),cp=Math.cos(vp.pitch),sp=Math.sin(vp.pitch);
 const focal=Math.min(W,H)*1.15,cx=W/2,cy2=H/2,dist=vp.dist;
 for(let i=0;i<geo.n;i++){
  const k=i*3,p=rot(geo.pos[k],geo.pos[k+1],geo.pos[k+2],cy,sy,cp,sp);
  rx[i]=p[0];ry[i]=p[1];rz[i]=p[2];
  const zc=p[2]+dist,s=focal/zc;
  px[i]=cx+p[0]*s;py[i]=cy2-p[1]*s;pz[i]=zc;
 }
 ctx.fillStyle=vignette||'#12151b';ctx.fillRect(0,0,W,H);
 const proj=(x,y,z)=>{const p=rot(x,y,z,cy,sy,cp,sp),zc=p[2]+dist,s=focal/zc;return[cx+p[0]*s,cy2-p[1]*s,zc];};
 if(vp.grid){
  ctx.lineWidth=1;
  for(let g=-2.5;g<=2.51;g+=.5){
   const a1=proj(g,-1.05,-2.5),a2=proj(g,-1.05,2.5),b1=proj(-2.5,-1.05,g),b2=proj(2.5,-1.05,g);
   ctx.strokeStyle='rgba(122,144,196,.10)';
   if(a1[2]>.3&&a2[2]>.3){ctx.beginPath();ctx.moveTo(a1[0],a1[1]);ctx.lineTo(a2[0],a2[1]);ctx.stroke();}
   if(b1[2]>.3&&b2[2]>.3){ctx.beginPath();ctx.moveTo(b1[0],b1[1]);ctx.lineTo(b2[0],b2[1]);ctx.stroke();}
  }
  const x1=proj(-2.5,-1.05,0),x2=proj(2.5,-1.05,0),z1=proj(0,-1.05,-2.5),z2=proj(0,-1.05,2.5);
  ctx.lineWidth=1.4;
  if(x1[2]>.3&&x2[2]>.3){ctx.strokeStyle='rgba(255,77,97,.4)';ctx.beginPath();ctx.moveTo(x1[0],x1[1]);ctx.lineTo(x2[0],x2[1]);ctx.stroke();}
  if(z1[2]>.3&&z2[2]>.3){ctx.strokeStyle='rgba(63,140,255,.4)';ctx.beginPath();ctx.moveTo(z1[0],z1[1]);ctx.lineTo(z2[0],z2[1]);ctx.stroke();}
 }
 const col=COLORS[vp.color],rgb=(a)=>'rgba('+col[0]+','+col[1]+','+col[2]+','+a+')';
 const depthT=zc=>clamp(1-(zc-(dist-1.5))/3,0,1);
 if(vp.mode==='solid'){
  const la=vp.light*Math.PI/180;let L=rot(Math.cos(la),.6,Math.sin(la),cy,sy,cp,sp);
  const ll=Math.hypot(L[0],L[1],L[2]);L=[L[0]/ll,L[1]/ll,L[2]/ll];
  for(let i=0;i<geo.faces.length;i++){const f=geo.faces[i];fz[i]=(pz[f[0]]+pz[f[1]]+pz[f[2]]+pz[f[3]])/4;}
  faceOrder.sort((a,b)=>fz[b]-fz[a]);
  ctx.lineWidth=.8;
  for(let oi=0;oi<faceOrder.length;oi++){
   const fc=geo.faces[faceOrder[oi]],a=fc[0],b=fc[1],d=fc[3];
   const e1x=rx[d]-rx[a],e1y=ry[d]-ry[a],e1z=rz[d]-rz[a];
   const e2x=rx[b]-rx[a],e2y=ry[b]-ry[a],e2z=rz[b]-rz[a];
   let nx=e1y*e2z-e1z*e2y,ny=e1z*e2x-e1x*e2z,nz=e1x*e2y-e1y*e2x;
   if(nz>=0)continue;
   const nl=Math.hypot(nx,ny,nz)||1;nx/=nl;ny/=nl;nz/=nl;
   const lam=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2]);
   const shade=.24+.85*lam+vp.glow*.15,spec=Math.pow(lam,12)*70;
   const r=clamp(Math.round(col[0]*shade+spec),0,255),g=clamp(Math.round(col[1]*shade+spec),0,255),bl=clamp(Math.round(col[2]*shade+spec),0,255);
   const cs='rgb('+r+','+g+','+bl+')';
   ctx.fillStyle=cs;ctx.strokeStyle=cs;
   ctx.beginPath();ctx.moveTo(px[fc[0]],py[fc[0]]);ctx.lineTo(px[fc[1]],py[fc[1]]);ctx.lineTo(px[fc[2]],py[fc[2]]);ctx.lineTo(px[fc[3]],py[fc[3]]);ctx.closePath();ctx.fill();ctx.stroke();
  }
 }else if(vp.mode==='wire'){
  const buckets=[[],[],[],[]];
  for(const e of geo.edges){const t=depthT((pz[e[0]]+pz[e[1]])/2);buckets[Math.min(3,Math.floor(t*4))].push(e);}
  const coreA=[.16,.32,.55,.9],haloA=[.04,.08,.14,.22];
  for(let pass=0;pass<2;pass++){
   ctx.lineWidth=pass===0?5:1.2;
   for(let b=0;b<4;b++){
    const a=pass===0?haloA[b]*vp.glow:coreA[b];if(a<=.005)continue;
    ctx.strokeStyle=rgb(a);ctx.beginPath();
    for(const e of buckets[b]){ctx.moveTo(px[e[0]],py[e[0]]);ctx.lineTo(px[e[1]],py[e[1]]);}
    ctx.stroke();
   }
  }
 }else if(vp.mode==='xray'){
  ctx.globalCompositeOperation='lighter';
  ctx.lineWidth=3;ctx.strokeStyle=rgb(.05+vp.glow*.06);ctx.beginPath();
  for(const e of geo.edges){ctx.moveTo(px[e[0]],py[e[0]]);ctx.lineTo(px[e[1]],py[e[1]]);}
  ctx.stroke();
  ctx.lineWidth=1;ctx.strokeStyle=rgb(.12+vp.glow*.14);ctx.beginPath();
  for(const e of geo.edges){ctx.moveTo(px[e[0]],py[e[0]]);ctx.lineTo(px[e[1]],py[e[1]]);}
  ctx.stroke();
  ctx.fillStyle=rgb(.4);
  for(let i=0;i<geo.n;i+=2){ctx.beginPath();ctx.arc(px[i],py[i],1.3,0,7);ctx.fill();}
  ctx.globalCompositeOperation='source-over';
 }else{
  for(let pass=0;pass<2;pass++){
   for(let i=0;i<geo.n;i++){
    const t=depthT(pz[i]),r=clamp(11.5/pz[i],1,5)*(pass===0?2.6:1);
    const a=pass===0?(.05+vp.glow*.1)*t:.25+.65*t;
    ctx.fillStyle=rgb(a);ctx.beginPath();ctx.arc(px[i],py[i],r,0,7);ctx.fill();
   }
  }
 }
 /* гизмо осей */
 const gx=W-52,gy=52,len=26;
 const axes=[[1,0,0,'#ff4d61','X'],[0,1,0,'#7ede57','Y'],[0,0,1,'#3f8cff','Z']];
 const gpr=axes.map(a=>{const p=rot(a[0],a[1],a[2],cy,sy,cp,sp);return{x:gx+p[0]*len,y:gy-p[1]*len,z:p[2],c:a[3],l:a[4],nx:gx-p[0]*len*.6,ny:gy+p[1]*len*.6};});
 gpr.sort((a,b)=>b.z-a.z);
 gizmoBalls=[];
 ctx.font='700 9px JetBrains Mono,monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 for(const g of gpr){
  ctx.strokeStyle='rgba(154,162,181,.25)';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(g.nx,g.ny);ctx.stroke();
  ctx.fillStyle='rgba(154,162,181,.2)';ctx.beginPath();ctx.arc(g.nx,g.ny,4,0,7);ctx.fill();
  ctx.strokeStyle=g.c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(gx,gy);ctx.lineTo(g.x,g.y);ctx.stroke();
  ctx.fillStyle=g.c;ctx.beginPath();ctx.arc(g.x,g.y,8,0,7);ctx.fill();
  ctx.fillStyle='#10131a';ctx.fillText(g.l,g.x,g.y+.5);
  gizmoBalls.push({x:g.x,y:g.y,axis:g.l});
 }
 ctx.font='700 9px JetBrains Mono,monospace';ctx.textAlign='right';
 ctx.fillStyle='rgba(154,162,181,.4)';ctx.fillText('blender · roadmap',W-12,H-12);
 ctx.textAlign='left';
 if(t-statsT>400){statsT=t;$('vpStats').textContent=geo.n+' verts · '+geo.faces.length+' faces · '+Math.round(fps)+' fps';}
}
/* управление камерой */
canvas.addEventListener('pointerdown',e=>{
 const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 for(const g of gizmoBalls){
  if(Math.hypot(x-g.x,y-g.y)<12){
   vp.auto=false;$('tAuto').checked=false;
   if(g.axis==='X'){vp.tYaw=Math.PI/2;vp.tPitch=0;}
   else if(g.axis==='Y'){vp.tPitch=1.5;}
   else{vp.tYaw=0;vp.tPitch=0;}
   vp.tDist=4.6;return;
  }
 }
 pointers.set(e.pointerId,{x,y});
 try{canvas.setPointerCapture(e.pointerId);}catch(err){}
 if(pointers.size===1)lastDrag={x,y};
 if(pointers.size===2){const p=[...pointers.values()];lastPinch=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);}
 canvas.classList.add('grabbing');
});
canvas.addEventListener('pointermove',e=>{
 if(!pointers.has(e.pointerId))return;
 const r=canvas.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 pointers.set(e.pointerId,{x,y});
 if(pointers.size===2){
  const p=[...pointers.values()],d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
  if(lastPinch>0&&d>0)vp.tDist=clamp(vp.tDist*lastPinch/d,2.4,9);
  lastPinch=d;
 }else if(lastDrag){
  vp.tYaw+=(x-lastDrag.x)*.0055;
  vp.tPitch=clamp(vp.tPitch+(y-lastDrag.y)*.0055,-1.5,1.5);
  lastDrag={x,y};
 }
});
const pUp=e=>{
 pointers.delete(e.pointerId);lastPinch=0;
 if(pointers.size===1)lastDrag=[...pointers.values()][0];
 if(pointers.size===0){lastDrag=null;canvas.classList.remove('grabbing');}
};
canvas.addEventListener('pointerup',pUp);canvas.addEventListener('pointercancel',pUp);
canvas.addEventListener('wheel',e=>{e.preventDefault();vp.tDist=clamp(vp.tDist*Math.exp(e.deltaY*.0012),2.4,9);},{passive:false});
canvas.addEventListener('dblclick',resetCam);
function resetCam(){vp.tYaw=.7;vp.tPitch=.35;vp.tDist=4.6;}
/* панель управления */
$$('.seg button').forEach(b=>b.onclick=()=>{vp.mode=b.dataset.mode;$$('.seg button').forEach(x=>x.classList.toggle('on',x===b));});
$$('.swatch').forEach(b=>b.onclick=()=>{vp.color=b.dataset.color;$$('.swatch').forEach(x=>x.classList.toggle('on',x===b));});
const rD=$('rDensity'),rS=$('rSpeed'),rG=$('rGlow'),rL=$('rLight');
rD.addEventListener('input',()=>{vp.density=+rD.value;$('vDensity').textContent=rD.value;paintRange(rD);buildTorus(vp.density);});
rS.addEventListener('input',()=>{vp.speed=rS.value/100;$('vSpeed').textContent=vp.speed.toFixed(1);paintRange(rS);});
rG.addEventListener('input',()=>{vp.glow=rG.value/100;$('vGlow').textContent=rG.value+'%';paintRange(rG);});
rL.addEventListener('input',()=>{vp.light=+rL.value;$('vLight').textContent=rL.value+'°';paintRange(rL);});
$('tGrid').onchange=e=>vp.grid=e.target.checked;
$('tAuto').onchange=e=>vp.auto=e.target.checked;
$('btnResetCam').onclick=resetCam;
$('btnRandom').onclick=()=>{
 vp.density=8+2*Math.floor(Math.random()*17);
 vp.mode=['wire','solid','xray','points'][Math.floor(Math.random()*4)];
 vp.color=['orange','blue','green'][Math.floor(Math.random()*3)];
 vp.speed=.2+Math.random()*1.2;vp.glow=.2+Math.random()*.8;vp.light=Math.floor(Math.random()*360);vp.auto=true;
 buildTorus(vp.density);syncVpUI();
};
$('btnPng').onclick=()=>{
 const a=document.createElement('a');a.href=canvas.toDataURL('image/png');a.download='blender-roadmap-viewport.png';a.click();
 toast('Снимок вьюпорта сохранён в PNG','ok');
};
function syncVpUI(){
 rD.value=vp.density;$('vDensity').textContent=vp.density;
 rS.value=Math.round(vp.speed*100);$('vSpeed').textContent=vp.speed.toFixed(1);
 rG.value=Math.round(vp.glow*100);$('vGlow').textContent=Math.round(vp.glow*100)+'%';
 rL.value=vp.light;$('vLight').textContent=vp.light+'°';
 [rD,rS,rG,rL].forEach(paintRange);
 $$('.seg button').forEach(x=>x.classList.toggle('on',x.dataset.mode===vp.mode));
 $$('.swatch').forEach(x=>x.classList.toggle('on',x.dataset.color===vp.color));
 $('tGrid').checked=vp.grid;$('tAuto').checked=vp.auto;
}

/* ================= ИНИЦИАЛИЗАЦИЯ ================= */
buildMap();buildMini();
$$('.chip').forEach(x=>x.classList.toggle('on',x.dataset.type===state.type));
$('statusSel').value=state.status;$('sortSel').value=state.sort;
$('sortSel').disabled=state.view!=='list';
$$('.viewtog button').forEach(x=>x.classList.toggle('on',x.dataset.view===state.view));
buildTorus(vp.density);resize();syncVpUI();
refresh();
requestAnimationFrame(frame);
$$('.reveal').forEach(el=>revIO.observe(el));
$$('.stage').forEach(el=>setTimeout(()=>el.classList.add('in'),60));
countUp($('statMods'),COURSE.length);
countUp($('statLess'),LESSONS.length);
countUp($('statHours'),TOTAL_H);
countUp($('statRes'),TOTAL_RES);
})();