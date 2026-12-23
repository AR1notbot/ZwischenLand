import fs from 'node:fs'
import path from 'node:path'
import vm from 'node:vm'
import {fileURLToPath} from 'node:url'
import {copy} from './hotel-text.mjs'
const project=fileURLToPath(new URL('../',import.meta.url))
const root=fs.existsSync(path.join(project,'dist/content'))?path.join(project,'dist'):project
const read=p=>fs.readFileSync(path.join(root,p),'utf8')
const write=(p,v)=>{const file=path.join(root,p);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,v)}
const ctx={window:{}}
for(const s of ['hotels-v05','journal-index','config-v05'])vm.runInNewContext(read('content/'+s+'.js'),ctx)
const {ZL_HOTELS:hotels,ZL_CATALOG:cat,ZL_CONFIG:cfg}=ctx.window
const active=hotels.filter(h=>h.active)
const issue=cat.issues.find(i=>i.id===cfg.currentIssue)
const profile=fs.readFileSync(path.join(project,'templates/hotel-profile-v01.html'),'utf8')
const original=fs.readFileSync(path.join(project,'templates/journal-home.html'),'utf8')
const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const crest='<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.6" aria-hidden="true"><path d="M2 35 17 14 25 24 38 4 62 35M17 35 25 24M34 11l5 8 4-2 12 18M10 35h34"/><circle cx="20" cy="6" r="4" fill="currentColor" stroke="none"/></svg>'
const icons=['<path d="M4 35V17L21 5l17 12v18M1 35h40M1 18 21 3l20 15M17 35V24h8v11M10 20v-3h3v3zm19 0v-3h3v3zm-19 9v-3h3v3zm19 0v-3h3v3z"/><circle cx="21" cy="14" r="2"/>','<path d="M21 11Q12 5 3 7v24q9-2 18 4 9-6 18-4V7q-9-2-18 4v24M8 13q4 0 8 2m-8 4q4 0 8 2m10-6q4-2 8-2m-8 8q4-2 8-2"/>']
const languages=['de','en','uk']
for(const [i,l] of languages.entries()){
 const t=(...values)=>values[i],hot=t('Hotels','Hotels','Готелі'),jr=t('Journal','Journal','Журнал'),all=t('Alle Hotels','All hotels','Усі готелі')
 const H='hotels/'+l+'/',J='journal/'+l+'/',C='club/'+l+'/',G=l+'/'
 const link=h=>H+h.id+'/'
 const header=(route,part='')=>'<header class="zl-mast '+(part?'inner':'')+'"><a class="word" href="'+G+'">'+crest+'<span>Zwischen<i>Land</i>.</span></a>'+(part?'<nav class="sections"><a '+(part==='H'?'aria-current="page"':'')+' href="'+H+'">'+hot+'</a><a '+(part==='J'?'aria-current="page"':'')+' href="'+J+'">'+jr+'</a></nav>':'<span class="strap">'+t('Bayern · Alpen · und mehr','Bavaria · Alps · and more','Баварія · Альпи · і більше')+'</span>')+'<nav class="langs" aria-label="'+t('Sprache','Language','Мова')+'">'+languages.map((x,k)=>'<a lang="'+x+'" title="'+['Deutsch','English','Українська'][k]+'" '+(x===l?'aria-current="page"':'')+' href="'+route(x)+'">'+x.toUpperCase()+'</a>').join('')+'</nav></header>'
 const head=(title,base,extra='')=>'<!doctype html><html lang="'+l+'"><head><meta charset="utf-8"><base href="'+base+'"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+escape(title)+' · ZwischenLand</title>'+extra+'<link rel="stylesheet" href="css/portal.css"><script defer src="js/portal.js"></script></head>'
 const panel=(n,src,title,sub,button,href)=>'<a class="gate '+(n?'read':'stay')+'" href="'+href+'"><img src="'+src+'" alt="" fetchpriority="high"><span class="emblem"><svg viewBox="0 0 42 40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[n]+'</svg></span><h2>'+title+'</h2><p>'+sub+'</p><span class="entry">'+button+'</span></a>'
 const entry='<body>'+header(x=>x+'/')+'<main class="gates"><h1 class="sr">ZwischenLand</h1>'+panel(0,hotels.find(h=>h.id==='sporthotel-schoenau').hero_photo.src,hot,t('Vier Häuser in Bayern','Four stays in Bavaria','Чотири готелі в Баварії'),t('Hotels entdecken','Explore hotels','Вибрати готель'),H)+panel(1,cat.articles.find(a=>a.id==='nachtzug-salzburg-krakau').cover,jr,t('Reisen, Kultur und Genuss','Travel, culture and food','Подорожі, культура й смаки'),t('Journal lesen','Read the journal','Читати журнал'),J)+'</main></body></html>'
 write(G+'index.html',head(hot+' & '+jr,'../')+entry)
 const data=h=>i?copy[h.id][l]:[h.summary,h.description,h.details,h.region_text,h.hero_photo.credit]
 const card=h=>'<a class="house" href="'+link(h)+'"><figure class="'+(h.hero_photo.kind==='logo'?'seal':'')+'"><img src="'+h.hero_photo.src+'" alt="" title="'+escape(data(h)[4])+'"></figure><span class="region">'+escape(h.place)+'</span><h2>'+escape(h.title)+'</h2><p>'+escape(data(h)[0])+'</p><b>'+t('Zum Hotel','View hotel','Про готель')+'</b></a>'
 const club=t('Der ZwischenLand Club ist in Planung. Vorgesehen sind eine Mitgliedskarte und Punkte für Direktbuchungen. Eine Anmeldung ist noch nicht möglich.','The ZwischenLand Club is being planned. A membership card and points for direct bookings are proposed. Registration is not open yet.','Плануємо членську картку ZwischenLand Club і бали за пряме бронювання. Реєстрацію ще не відкрито.')
 const tour=t('Von den Alpen in die Rhön. Wählen Sie eine Station, um das Haus und seine Umgebung kennenzulernen.','From the Alps to the Rhön hills. Choose a stop to explore the hotel and its surroundings.','Від Альп до пагорбів Рену. Вибери зупинку, щоб познайомитися з готелем та околицями.')
 const notice=t('Vorschau · Partnerschaften und Bildfreigaben sind noch zu bestätigen.','Preview · Partnerships and image approvals are pending.','Попередній перегляд · Партнерство та дозвіл на використання зображень ще потребують підтвердження.')
 const title=t('Vier Hotels in Bayern','Four hotels in Bavaria','Чотири готелі в Баварії')
 const stops=['sporthotel-schoenau','bad-fuessing','jugend-hotel-nuernberg','rhoener-land'].map(id=>active.find(h=>h.id===id)).filter(Boolean)
 const hub='<body>'+header(x=>'hotels/'+x+'/','H')+'<main class="hub"><div class="lead"><h1>'+title+'</h1><nav><a id="tour" href="'+C+'#tour" data-club-route>Grand Tour</a><a id="club" href="'+C+'" data-club-route>ZwischenLand Club</a></nav></div><div class="homes">'+active.map(card).join('')+'</div><p class="notice">'+notice+'</p></main></body></html>'
 const clubPage='<body>'+header(x=>'club/'+x+'/','C')+'<main class="hub club-page"><div class="lead"><h1>ZwischenLand Club</h1></div><p class="club-intro">'+t('Gemeinsam Bayern entdecken – unterwegs und im Journal.','Discover Bavaria together, on the road and in the journal.','Разом відкриваємо Баварію — у подорожах і на сторінках журналу.')+'</p><section class="kit club-sections"><details open id="tour"><summary>Grand Tour</summary><p>'+tour+'</p><ol class="route">'+stops.map(h=>'<li><a href="'+link(h)+'">'+escape(h.place)+'</a></li>').join('')+'</ol></details><details id="membership"><summary>'+t('Mitgliedschaft','Membership','Членство')+'</summary><p>'+club+'</p></details><details id="bonuses"><summary>'+t('Punkte &amp; Vorteile','Points &amp; benefits','Бали й переваги')+'</summary><p>'+t('Punkte für Direktbuchungen sind geplant. Die Bedingungen und Vorteile werden noch ausgearbeitet.','Points for direct bookings are planned. Terms and benefits are still being developed.','Плануємо бали за пряме бронювання. Умови та переваги ще розробляються.')+'</p></details></section><nav class="club-returns" aria-label="'+t('Zurück','Return','Повернутися')+'"><a href="'+H+'">'+hot+'</a><a href="'+J+'">'+jr+'</a></nav></main></body></html>'
 write(C+'index.html',head('ZwischenLand Club','../../')+clubPage)
 if(!i)write('club/index.html',head('ZwischenLand Club','../')+clubPage.replace('<body>','<body data-default="club/">'))
 write(H+'index.html',head(title,'../../')+hub)
 if(!i){
  for(const [p,base,body,dest] of [['index.html','./',entry,''],['hotels/index.html','../',hub,'hotels/'],['uebernachten/index.html','../',hub,'hotels/']]){
   write(p,head(hot+' & '+jr,base)+body.replace('<body>','<body data-default="'+dest+'">'))
  }
 }
 for(const h of active){
  const [summary,description,details,regionText,credit]=data(h),photo=h.hero_photo
  const website=t('Zur Hotelwebsite','Hotel website','Сайт готелю')
  const pending=h.website_status==='pending'
  const cta=pending?'':'<a class="cta" target="_blank" rel="noopener noreferrer" href="'+escape(h.website)+'">'+website+'</a>'
  const mobile=h.id==='sporthotel-schoenau'?null:photo.mobile_src
  const figure='<figure class="photo '+(photo.kind==='logo'?'photo-logo':'')+'"><picture '+(mobile?'class="has-mobile"':'')+'>'+(mobile?'<source media="(max-width:720px)" srcset="'+mobile+'">':'')+'<img src="'+photo.src+'" alt="'+escape(i?h.title+' · '+credit:photo.alt)+'"></picture><figcaption class="photo-credit">'+escape(credit)+'</figcaption></figure>'
  const map={HERO_PHOTO:figure,PRIMARY:h.palette.primary,ACCENT:h.palette.accent,SUBTITLE_COLOR:h.palette.subtitle,TITLE_LINES:h.title_lines.map(escape).join('<br>'),SUBTITLE:h.place===h.subtitle?'':h.subtitle==='in Franken'?t('in Franken','in Franconia','у Франконії'):escape(h.subtitle),PLACE:escape(h.place),REGION:escape(h.region),WEBSITE_CTA:cta,WEBSITE_HINT:pending?t('Website-Link wird geprüft.','Website link under review.','Посилання на сайт перевіряємо.'):t('Information und Buchung direkt beim Hotel.','Information and bookings directly with the hotel.','Інформація та бронювання безпосередньо в готелі.'),SUMMARY:escape(summary),DESCRIPTION:escape(description),ADDRESS:h.address.map(escape).join('<br>'),DETAILS:escape(details),REGION_TEXT:escape(regionText),ATTRACTIONS:h.attractions.map(v=>'<span>'+escape(v)+'</span>').join(''),DETAILS_HIDDEN:'',REGION_HIDDEN:''}
  const articles=cat.articles.filter(a=>a.status==='published'&&(a.hotel_id===h.id||h.id==='sporthotel-schoenau'&&['berchtesgaden-schlossplatz','bad-reichenhall-florianiplatz'].includes(a.id)))
  const stories=articles.length?'<section class="related"><h2>'+t('Aus der Region','Local stories · DE','Історії з околиць · DE')+'</h2><div class="stories">'+articles.map(a=>'<a lang="de" href="'+escape(a.href)+'">'+escape(a.title)+'</a>').join('')+'</div></section>':''
  const main=profile.slice(profile.indexOf('<body'),profile.indexOf('<div class="region-image"')).replace(/<header>.*?<\/header>/,header(x=>'hotels/'+x+'/'+h.id+'/','H')).replace(/<nav class="crumb".*?<\/nav>/,'<nav class="crumb"><a class="back" href="'+H+'">'+all+'</a></nav>').replace(' · Bayern',' · '+t('Bayern','Bavaria','Баварія')).replace('Ort / Region',t('Ort / Region','Location','Місце й регіон')).replace('Das Hotel',t('Das Hotel','The hotel','Про готель')).replace('Gut zu wissen',t('Gut zu wissen','Good to know','Корисна інформація')).replace('Vor der Hoteltür',t('Vor der Hoteltür','Nearby','Поруч із готелем')).replace(/\{\{([A-Z_]+)\}\}/g,(_,k)=>{if(!(k in map))throw Error(k);return map[k]})
  const body=main+stories+'<nav class="bottom">'+cta+'<a class="all-hotels" href="'+H+'">'+all+'</a></nav><p class="notice">'+notice+'</p></div></main></body></html>'
  const css='<link rel="stylesheet" href="css/hotel-profile-v01.css">'
  write(link(h)+'index.html',head(h.title,'../../../',css)+body)
 }
 const archive='<a lang="'+l+'" class="journal-archive" href="journal/archiv/index.html">'+t('Zum Journalarchiv','Journal archive','Архів журналу')+'</a>'
 const articleNote=i?'<p lang="'+l+'" class="journal-language">'+t('','Articles in German','Статті німецькою')+'</p>':''
 const magazine=original.slice(original.indexOf('<body>')).replace(/<header>.*?<\/header>/,header(x=>'journal/'+x+'/','J')).replace(/<section class="hotels".*?<\/section>/,'').replace('<main id="home">','<main id="home" lang="de">').replace('id="feed"','id="feed" data-magazine="'+l+'"').replace('href="uebernachten/index.html">Übernachten','href="'+C+'">ZwischenLand Club').replace('</noscript></div>','</noscript></div>'+articleNote+archive)
 const styles='<link rel="stylesheet" href="css/homepage-v05.css"><link rel="stylesheet" href="css/homepage-hero-v01.css">'
 write(J+'index.html',head(jr,'../../',styles)+magazine)
 if(!i)write('journal/index.html',head(jr,'../',styles)+magazine.replace('<body>','<body data-default="journal/">'))
}
