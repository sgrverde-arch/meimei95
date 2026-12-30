/* medición anónima: sin cookies, sin nombres, sin lo que se escribe en formularios */
(function(){try{
var H=location.hostname.replace(/^www\./,''),S=window.__SITIO||{'madepizzabar.com':'made','meimei.mx':'meimei','ducky.mx':'ducky','paradisobakery.com':'paradiso'}[H];if(!S)return;
var L=localStorage,Q=new URLSearchParams(location.search);
if(Q.has('nomecuentes')){L.setItem('hv_no',Q.get('nomecuentes')==='0'?'':'1')}
if(L.getItem('hv_no')||navigator.webdriver&&!window.__PRUEBA||/bot|crawl|spider|preview|facebookexternalhit|lighthouse/i.test(navigator.userAgent))return;
var U=(window.__API||'https://zovcygyjtqaxbhcqzjjp.supabase.co')+'/rest/v1/rpc/web_track',K='sb_publishable_1T-HvWE8pP9xgial68-bhA_fSYYqmBN';
var id=function(){var a=new Uint8Array(12);crypto.getRandomValues(a);return Array.from(a,function(x){return(x%36).toString(36)}).join('')+Date.now().toString(36).slice(-6)};
var vis=L.getItem('hv_v');if(!/^[a-z0-9]{12,24}$/.test(vis||'')){vis=id();L.setItem('hv_v',vis)}
var s={};try{s=JSON.parse(L.getItem('hv_s')||'{}')}catch(e){}
var nueva=!s.i||Date.now()-s.t>18e5;if(nueva)s={i:id(),r:ref(),v:{}};
function ref(){var u=(Q.get('utm_source')||'').toLowerCase().replace(/[^a-z0-9._-]/g,'');if(u)return u;var a=navigator.userAgent;if(/Instagram/.test(a)||Q.has('igsh'))return'instagram';if(/FBAN|FBAV/.test(a))return'facebook';if(/TikTok|musical_ly/i.test(a))return'tiktok';
  try{var h=new URL(document.referrer).hostname.replace(/^www\./,'');if(!h||h===H)return'';if(/google\./.test(h))return'google';if(/instagram/.test(h))return'instagram';if(/facebook/.test(h))return'facebook';if(/whatsapp|wa\.me/.test(h))return'whatsapp';return h}catch(e){return''}}
function guarda(){s.t=Date.now();try{L.setItem('hv_s',JSON.stringify(s))}catch(e){}}
var W=Math.min(screen.width,screen.height),disp=/iPad|Tablet/.test(navigator.userAgent)||W>=700&&navigator.maxTouchPoints>1&&!/Macintosh|Windows/.test(navigator.userAgent)?'tablet':W<700&&navigator.maxTouchPoints>0?'cel':'compu';
var B=[],T=0,act=0,des=document.hidden?0:Date.now();
function seg(){return Math.min(99999,Math.round((s.a||0)+(act+(des?Date.now()-des:0))/1e3))}
function ev(e,q,p,n){if(nueva){nueva=0;if(e!=='entra')B.push({e:'entra',q:'',p:location.pathname.slice(0,40),n:0})}B.push({e:e,q:q||'',p:p||'',n:n===undefined?seg():n});guarda();if(!T)T=setTimeout(manda,1500)}
function manda(){clearTimeout(T);T=0;if(!B.length)return;var b=B.splice(0,40);fetch(U,{method:'POST',keepalive:true,headers:{apikey:K,'content-type':'application/json'},body:JSON.stringify({p_sitio:S,p_vis:vis,p_ses:s.i,p_ref:s.r||'',p_disp:disp,p_ev:b})}).catch(function(){})}
var FAM={'madepizzabar.com':'made','meimei.mx':'meimei','meimei.madepizzabar.com':'meimei','ducky.mx':'ducky','ducky-kart.vercel.app':'ducky','paradisobakery.com':'paradiso'};
function meta(h){if(!h)return null;if(/^tel:/i.test(h))return['llama','teléfono'];var u;try{u=new URL(h,location.href)}catch(e){return null}var d=u.hostname.replace(/^www\./,''),p=u.pathname;
  if(/^(wa\.me|wa\.link|api\.whatsapp\.com)$/.test(d)||u.protocol==='whatsapp:')return/[?&]text=[^&]*(ducky(%20|\+)kart|juega|reto)/i.test(u.search)?['clic','compartir por WhatsApp']:['reserva','WhatsApp'];
  if(/instagram\.com$/.test(d))return['instagram','@'+(p.split('/')[1]||'')];
  if(/(^maps\.|goo\.gl$)/.test(d)||/google\./.test(d)&&/maps/.test(p+d))return['mapa','cómo llegar'];
  if(/rappi|ubereats|didi/.test(d))return['delivery',/rappi/.test(d)?'Rappi':/uber/.test(d)?'Uber Eats':'DiDi Food'];
  if(/spotify/.test(d))return['musica','Spotify'];
  if(FAM[d]&&FAM[d]!==S)return['familia','a '+FAM[d],FAM[d]];
  if(d===H&&S==='made'){if(/^\/menu-made/.test(p))return['menu','El menú (PDF)'];if(/^\/menu|sfincione/.test(p))return['menu','Revista de temporada'];if(/^\/recomendaciones/.test(p))return['menu','Recomendaciones']}if(d===H&&S==='ducky'&&/^\/kart/.test(p)&&!/^\/kart/.test(location.pathname))return['clic','Jugar DUCKY KART'];
  return null}
function txt(x){var h=x.getAttribute('href')||'',w=x.getAttribute('data-open'),g=x.getAttribute('data-lang');if(g)return'Idioma: '+g;if(x.id==='bootgo')return'Entrar a Mei Mei 95';if(w&&N[w])return N[w];if(h[0]==='#'&&N[h.slice(1)])return'Botón '+N[h.slice(1)];var t=x.getAttribute('data-m')||x.getAttribute('aria-label')||(x.innerText||'')||x.title||(x.querySelector&&x.querySelector('img[alt]')||{}).alt||'';t=t.replace(/\s+/g,' ').trim();if(t.length>44)t=t.slice(0,43)+'…';return/\d{5}|@.+\./.test(t)?'':t}
var ult='',ut=0;function una(e,q,p){var k=e+q+p;if(k===ult&&Date.now()-ut<700)return;ult=k;ut=Date.now();ev(e,q,p)}
addEventListener('click',function(e){var x=e.target&&e.target.closest?e.target.closest('a,button,[role=button],[role=tab],[data-m],summary,[onclick]'):null;if(!x)return;var h=x.getAttribute('href')||x.getAttribute('xlink:href')||'',m=h&&!/^(#|javascript:|mailto:)/i.test(h)?meta(h):null;
  if(m)una(m[0],m[0]==='clic'?m[1]:(m[1]),m[2]||'');else{var t=txt(x);if(t)una('clic',t,'')}setTimeout(mira,500)},true);
var wo=window.open;window.open=function(u){try{var m=meta(String(u||''));if(m)una(m[0],m[1],m[2]||'')}catch(e){}return wo.apply(window,arguments)};
addEventListener('submit',function(e){var f=e.target,i=((f&&(f.id+' '+f.name+' '+f.className))||'')+location.hash;ev('empleo',/pract|aprend/i.test(i)?'envió solicitud de prácticas':'envió formulario')},true);
/* qué exploran: secciones y ventanas que de verdad se ven, una vez por visita */
var N={made:{home:'Inicio',menus:'Menús',familia:'La familia',nosotros:'Nosotros',unete:'Únete al equipo',aprende:'Prácticas',visit:'Ubicación'},
 meimei:{'w-pc':'Mi PC','w-menu':'Menú','w-bar':'Barra','w-revelado':'Fotos','w-reservar':'Reservar','w-delivery':'Delivery','w-mp':'Video','w-amp':'Música','w-familia':'La familia','w-nosotros':'Nosotros','w-equipo':'Trabaja','w-visita':'Ubicación','w-mines':'Buscaminas','w-sol':'Solitario','w-dos':'MS-DOS','w-view':'Visor de fotos'},
 ducky:/^\/kart|^\/jugar/.test(location.pathname)?{}:{historia:'La historia',menu:'Menú',fotos:'Fotos',arcade:'Arcade y juegos de mesa',misiones:'Nuestro juego',sabores:'Sabores',familia:'La familia',unete:'Únete al equipo',practicas:'Prácticas',collabs:'Collabs',visitanos:'Ubicación'}}[S]||{};
function pon(q){if(q&&q!==s.c&&(s.k=(s.k||0)+1)<90){s.c=q;ev('ve',q)}}
var cb='',ct=0;
function mira(){if(document.hidden)return;var P=location.pathname;
  if(S==='ducky'&&/^\/kart/.test(P)){return pon('DUCKY KART')}
  if(S==='ducky'&&/^\/jugar/.test(P))return pon('Ducky Misiones');
  if(S==='made'&&/^\/menu/.test(P))return pon('Revista de temporada');
  if(S==='paradiso'){var t=decodeURIComponent(location.hash.slice(1)).split('/')[0];return pon({'':'Portada',inicio:'Portada',portada:'Portada',comida:'Comida',pan:'Pan',bebidas:'Bebidas',mapa:'Mapa',contacto:'Mapa',discos:'Discos',local:'El local',bitacora:'Bitácora',hoy:'Bitácora',juegos:'Pasatiempos',pasatiempos:'Pasatiempos',trabajo:'Trabaja',gracias:'Trabaja'}[t]||t.slice(0,24))}
  /* la sección que más ocupa la pantalla, o la ventana de hasta adelante */
  var h=innerHeight,w=innerWidth,b='',m=0;for(var k in N){var x=document.getElementById(k);if(!x)continue;var r=x.getBoundingClientRect();if(!r.width||!r.height)continue;var a=Math.min(h,r.bottom)-Math.max(0,r.top),d=Math.min(w,r.right)-Math.max(0,r.left);if(d<40||a<Math.min(r.height,h)*.4)continue;var y=getComputedStyle(x);if(y.visibility==='hidden')continue;var v=S==='meimei'?1e6+(+y.zIndex||0):a;if(v>m){m=v;b=N[k]}}
  if(!b&&S==='ducky'&&scrollY<h*.6)b='Inicio';if(!b&&S==='meimei'){var bo=document.getElementById('boot');if(!bo||!bo.offsetHeight)b='Escritorio'}if(b&&b!==s.c){if(b!==cb){cb=b;ct=Date.now();setTimeout(mira,900);return}if(Date.now()-ct<800)return}pon(b)}
/* cuánto juegan: solo cuenta mientras de verdad están jugando, sin pausas ni pestaña escondida */
var jn='',js=0,jt=0,gt=-1;
function apodo(){try{return String(window.__store.nick||'').replace(/[|]/g,'').slice(0,24)}catch(e){return''}}
function kart(){try{return window.__game}catch(e){}}
function juega(){var P=location.pathname;if(S==='ducky'&&/^\/kart/.test(P)){var g=kart();return g&&g.state==='race'&&g.player?'Carrera con '+g.player.char.name:''}if(S==='ducky'&&/^\/jugar/.test(P))return'Ducky Misiones';if(S==='meimei'&&/^(Buscaminas|Solitario)$/.test(s.c||''))return s.c;if(S==='paradiso'&&s.c==='Pasatiempos')return s.c;return''}
function corta(sale){if(!jn)return;var k=/^Carrera/.test(jn),q=jn,g=k&&kart();if(k){q=sale?'Salió a media carrera':'Dejó la carrera';try{var p=g.player;if(p.finished)q='Terminó en '+(1+g.racers.filter(function(o){return o!==p&&o.finished&&o.finishTime<p.finishTime}).length)+'.º lugar'}catch(e){}}if(js>=2)ev('juego',q,Math.round(js)+'|'+(k?apodo():''));js=0;if(!sale)jn=''}
function reloj(){if(document.hidden){jt=0;return}var t=Date.now(),q=juega(),g;if(q!==jn){corta();jn=q;js=0;gt=-1;if(/^Carrera/.test(q))ev('juego',q,'|'+apodo())}else if(q&&jt){var d=Math.min(2,(t-jt)/1e3);if(/^Carrera/.test(q)){g=kart();if(g.time===gt)d=0;gt=g.time}js+=d}jt=t}
setInterval(reloj,1000);
setInterval(mira,1500);addEventListener('hashchange',function(){setTimeout(mira,300)});
/* tiempo activo */
document.addEventListener('visibilitychange',function(){if(document.hidden){corta(1);if(des)act+=Date.now()-des;des=0;s.a=(s.a||0)+Math.round(act/1e3);act=0;ev('sale','','',Math.min(99999,s.a));manda()}else des=Date.now()});
function arranca(){if(document.hidden)return void document.addEventListener('visibilitychange',arranca,{once:true});setTimeout(function(){if(nueva)ev('entra','',location.pathname.slice(0,40),0);mira();guarda()},1200)}arranca();
window.__hv=ev;
}catch(e){}})();
