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
var B=[],T=0;
function ev(e,q,p,n){B.push({e:e,q:q||'',p:p||'',n:n});guarda();if(!T)T=setTimeout(manda,1500)}
function manda(){clearTimeout(T);T=0;if(!B.length)return;var b=B.splice(0,40);fetch(U,{method:'POST',keepalive:true,headers:{apikey:K,'content-type':'application/json'},body:JSON.stringify({p_sitio:S,p_vis:vis,p_ses:s.i,p_ref:s.r||'',p_disp:disp,p_ev:b})}).catch(function(){})}
var FAM={'madepizzabar.com':'made','meimei.mx':'meimei','meimei.madepizzabar.com':'meimei','ducky.mx':'ducky','ducky-kart.vercel.app':'ducky','paradisobakery.com':'paradiso'};
function meta(h){if(!h)return null;if(/^tel:/i.test(h))return['llama','teléfono'];var u;try{u=new URL(h,location.href)}catch(e){return null}var d=u.hostname.replace(/^www\./,''),p=u.pathname;
  if(/^(wa\.me|wa\.link|api\.whatsapp\.com)$/.test(d)||u.protocol==='whatsapp:')return/[?&]text=[^&]*(ducky(%20|\+)kart|juega|reto)/i.test(u.search)?['clic','compartir por WhatsApp']:['reserva','WhatsApp'];
  if(/instagram\.com$/.test(d))return['instagram','@'+(p.split('/')[1]||'')];
  if(/(^maps\.|goo\.gl$)/.test(d)||/google\./.test(d)&&/maps/.test(p+d))return['mapa','cómo llegar'];
  if(/rappi|ubereats|didi/.test(d))return['delivery',/rappi/.test(d)?'Rappi':/uber/.test(d)?'Uber Eats':'DiDi Food'];
  if(/spotify/.test(d))return['musica','Spotify'];
  if(FAM[d]&&FAM[d]!==S)return['familia','a '+FAM[d],FAM[d]];
  if(d===H&&/^\/(menu|recomendaciones)/.test(p))return['menu',p.slice(1).replace(/\/$/,'').slice(0,30)];
  return null}
function txt(x){var t=x.getAttribute('data-m')||x.getAttribute('aria-label')||(x.innerText||'')||x.title||(x.querySelector&&x.querySelector('img[alt]')||{}).alt||'';t=t.replace(/\s+/g,' ').trim();if(t.length>44)t=t.slice(0,43)+'…';return/\d{5}|@.+\./.test(t)?'':t}
var ult='',ut=0;function una(e,q,p){var k=e+q+p;if(k===ult&&Date.now()-ut<700)return;ult=k;ut=Date.now();ev(e,q,p)}
addEventListener('click',function(e){var x=e.target&&e.target.closest?e.target.closest('a,button,[role=button],[role=tab],[data-m],summary,[onclick]'):null;if(!x)return;var h=x.getAttribute('href')||x.getAttribute('xlink:href')||'',m=/^(tel:|https?:|\/|whatsapp:)/i.test(h)?meta(h):null;
  if(m)una(m[0],m[0]==='clic'?m[1]:(m[1]),m[2]||'');else{var t=txt(x);if(t)una('clic',t,'')}setTimeout(mira,500)},true);
var wo=window.open;window.open=function(u){try{var m=meta(String(u||''));if(m)una(m[0],m[1],m[2]||'')}catch(e){}return wo.apply(window,arguments)};
addEventListener('submit',function(e){var f=e.target,i=((f&&(f.id+' '+f.name+' '+f.className))||'')+location.hash;ev('empleo',/pract|aprend/i.test(i)?'envió solicitud de prácticas':'envió formulario')},true);
/* qué exploran: secciones y ventanas que de verdad se ven, una vez por visita */
var N={made:{home:'Inicio',menus:'Menús',familia:'La familia',nosotros:'Nosotros',unete:'Únete al equipo',aprende:'Prácticas',visit:'Ubicación'},
 meimei:{'w-pc':'Mi PC','w-menu':'Menú','w-bar':'Barra','w-revelado':'Fotos','w-reservar':'Reservar','w-delivery':'Delivery','w-mp':'Video','w-amp':'Música','w-familia':'La familia','w-nosotros':'Nosotros','w-equipo':'Trabaja','w-visita':'Ubicación','w-mines':'Buscaminas','w-sol':'Solitario','w-dos':'MS-DOS','w-view':'Visor de fotos'}}[S]||{};
function pon(q){if(q&&!s.v[q]){s.v[q]=1;ev('ve',q)}}
function mira(){if(document.hidden)return;var h=innerHeight,w=innerWidth;for(var k in N){var x=document.getElementById(k);if(!x||s.v[N[k]])continue;var r=x.getBoundingClientRect();if(!r.width||!r.height)continue;var a=Math.min(h,r.bottom)-Math.max(0,r.top),c=Math.min(w,r.right)-Math.max(0,r.left);if(c>40&&a>Math.min(r.height,h)*.45&&getComputedStyle(x).visibility!=='hidden')pon(N[k])}
  if(S==='paradiso'){var t=decodeURIComponent(location.hash.slice(1)).split('/')[0];pon({'':'Portada',inicio:'Portada',portada:'Portada',comida:'Comida',pan:'Pan',bebidas:'Bebidas',mapa:'Mapa',discos:'Discos',local:'El local',bitacora:'Bitácora',juegos:'Pasatiempos',pasatiempos:'Pasatiempos',trabajo:'Trabaja'}[t]||t.slice(0,24))}
  if(S==='made'&&/^\/menu/.test(location.pathname))pon('Revista del menú');if(S==='ducky')pon(/^\/kart/.test(location.pathname)?'DUCKY KART':/^\/jugar/.test(location.pathname)?'Ducky Misiones':'Página de Ducky')}
setInterval(mira,2500);addEventListener('hashchange',function(){setTimeout(mira,300)});
/* tiempo activo */
var act=0,des=document.hidden?0:Date.now();document.addEventListener('visibilitychange',function(){if(document.hidden){if(des)act+=Date.now()-des;des=0;s.a=(s.a||0)+Math.round(act/1e3);act=0;ev('sale','','',Math.min(99999,s.a));manda()}else des=Date.now()});
function arranca(){if(document.hidden)return void document.addEventListener('visibilitychange',arranca,{once:true});setTimeout(function(){if(nueva)ev('entra','',location.pathname.slice(0,40));mira();guarda()},1200)}arranca();
window.__hv=ev;
}catch(e){}})();
