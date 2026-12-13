
const data=window.DAD_INDEX; const archiveData=data; const inlinePlayer=new Audio();let activeCue=null;
const $=id=>document.getElementById(id);let current=0,mode='índice',scope='all',photoIndex=0,photoSet=[];const pages=document.querySelectorAll('.page');

const customIds=new Set(['letter','joana','chambre','polidez','academias','musica','matins']),postById=new Map(window.DAD_POSTS.map(x=>[x.id,x])),photoMap=window.DAD_PHOTOS,sourceRoutes=window.DAD_ROUTES;
for(const im of document.querySelectorAll('img[data-asset]'))im.src=window.DAD_ASSETS[im.dataset.asset].data;
function imgSource(name){return window.DAD_ASSETS[photoMap[name]]?.data||''}
function htmlEscape(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let genericPlayer=null,genericButton=null;
function stopGeneric(){if(genericPlayer){genericPlayer.pause();genericPlayer.removeAttribute('src');genericPlayer.load();genericPlayer=null}if(genericButton){genericButton.textContent='▷';genericButton=null}}
function canonicalAudio(src){let u=String(src).replace(/^http:\/\//i,'https://');const m=u.match(/^https:\/\/(?:[^/]+\.)?archive\.org\/(?:\d+\/items|download)\/(.+)$/i);return m?'https://archive.org/download/'+m[1]:u}
function localMedia(url,kind){const key=canonicalAudio(url);return window.DAD_LOCAL?.[kind]?.[key]?.path||url}
function playSource(src,b,status){const original=canonicalAudio(src),verified=window.DAD_MEDIA?.playback?.[original];src=localMedia(verified?.url||original,'audio');if(verified&&!verified.url){status.hidden=false;status.replaceChildren(document.createTextNode('Fonte histórica sem reprodução confirmada. '));const a=document.createElement('a');a.href=original;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Referência original ↗';status.append(a);return}
 if(!/\.(mp3|ogg|wav|aac|m4a)(?:$|[?#])/i.test(src)){status.hidden=false;status.replaceChildren(document.createTextNode('Formato original sem reprodução direta neste navegador. '));const a=document.createElement('a');a.href=src;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Consultar fonte original ↗';status.append(a);return}
 if(genericPlayer&&genericButton===b&&!genericPlayer.paused){genericPlayer.pause();b.textContent='▷';return}
 stopGeneric();const player=new Audio();genericPlayer=player;player.src=src.replace(/^http:\/\//i,'https://');genericButton=b;status.hidden=true;player.onended=()=>b.textContent='▷';const failed=()=>{if(genericPlayer!==player)return;status.hidden=false;status.replaceChildren(document.createTextNode('Não foi possível reproduzir. '));const a=document.createElement('a');a.href=src;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Fonte original ↗';status.append(a);b.textContent='▷'};player.onerror=failed;player.play().then(()=>{if(genericPlayer===player)b.textContent='Ⅱ'}).catch(failed)
}
// Editorial link reconciliation — 2026-12-13. Verified destinations only; historical source bodies remain intact.
const DAD_VERIFIED_LINKS=Object.freeze({
  "http://www.tea.co.uk/": "https://tea.co.uk/",
  "http://oldcoursehotel.kohler.com/restaurants/afternoon_tea.html": "https://www.oldcoursehotel.co.uk/dining/afternoon-tea",
  "http://www.fisheranddonaldson.com/": "https://www.fisheranddonaldson.com/",
  "http://www.hbo.com/larrydavid/": "https://press.wbd.com/na/property/curb-your-enthusiasm",
  "http://www.teatro-tivoli.com/": "https://www.teatrotivolibbva.pt/",
  "http://en.wikipedia.org/wiki/11_%28number%29": "https://en.wikipedia.org/wiki/11_(number)",
  "http://en.wikipedia.org/wiki/33_%28number%29": "https://en.wikipedia.org/wiki/33_(number)",
  "http://en.wikipedia.org/wiki/Thor": "https://en.wikipedia.org/wiki/Thor",
  "http://en.wikipedia.org/wiki/Nu_metal": "https://en.wikipedia.org/wiki/Nu_metal",
  "http://en.wikipedia.org/wiki/Sol_Niger_Within": "https://en.wikipedia.org/wiki/Sol_Niger_Within",
  "http://en.wikipedia.org/wiki/Black_metal": "https://en.wikipedia.org/wiki/Black_metal",
  "http://en.wikipedia.org/wiki/Traviata": "https://en.wikipedia.org/wiki/La_traviata",
  "http://en.wikipedia.org/wiki/Freetown_Christiania": "https://en.wikipedia.org/wiki/Freetown_Christiania",
  "http://pt.wikipedia.org/wiki/Chouri%C3%A7o": "https://pt.wikipedia.org/wiki/Chouri%C3%A7o",
  "http://pt.wikipedia.org/wiki/Perua": "https://pt.wikipedia.org/wiki/Perua",
  "http://pt.wikipedia.org/wiki/Jiddu_Krishnamurti": "https://pt.wikipedia.org/wiki/Jiddu_Krishnamurti",
  "http://en.wikipedia.org/wiki/Chouri%C3%A7o": "https://en.wikipedia.org/wiki/Chorizo",
  "http://en.wikipedia.org/wiki/Cougar_%28disambiguation%29": "https://en.wikipedia.org/wiki/Cougar_(disambiguation)",
  "http://en.wikipedia.org/wiki/Demanufacture": "https://en.wikipedia.org/wiki/Demanufacture_(album)",
  "http://en.wikipedia.org/wiki/Noam_Chomsky": "https://en.wikipedia.org/wiki/Noam_Chomsky",
  "http://en.wikipedia.org/wiki/Colorless_green_ideas_sleep_furiously": "https://en.wikipedia.org/wiki/Colorless_green_ideas_sleep_furiously",
  "http://pt.wikipedia.org/wiki/Tribalistas": "https://pt.wikipedia.org/wiki/Tribalistas",
  "http://www.last.fm/music/Meshuggah/_/Future+Breed+Machine": "https://www.last.fm/music/Meshuggah/_/Future%2BBreed%2BMachine",
  "http://www.last.fm/music/Meshuggah/_/Concatenation": "https://www.last.fm/music/Meshuggah/_/Concatenation",
  "http://www.last.fm/music/Meshuggah/_/Lethargica": "https://www.last.fm/music/Meshuggah/_/Lethargica",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=582": "https://www.meshuggah.net/portfolio-item/rare-trax/",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=668": "https://www.meshuggah.net/portfolio-item/nothing/",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=1151": "https://www.meshuggah.net/portfolio-item/catch-thirtythree/",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=1465": "https://www.meshuggah.net/portfolio-item/contradictions-collapse/",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=1466": "https://www.meshuggah.net/portfolio-item/none/",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=1468": "https://www.meshuggah.net/portfolio-item/destroy-erase-improve/",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=1471": "https://www.meshuggah.net/portfolio-item/chaosphere/",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=1472": "https://www.meshuggah.net/portfolio-item/i/",
  "http://www.nuclearblast.de/index.php?Action=showDynamicPage&ident=releasedetail&rid=1557": "https://www.meshuggah.net/portfolio-item/obzen/",
  "http://www.nuclearblast.de/splash/meshuggah_splash/index.html": "https://www.meshuggah.net/portfolio-item/obzen/",
  "http://myspace.com/silospace": "https://myspace.com/silospace",
  "http://www.myspace.com/marcelocamelo": "https://myspace.com/marcelocamelo",
  "http://www.myspace.com/xptoband": "https://myspace.com/xptoband",
  "http://profile.imeem.com/gseQyq/music/GGkSqBA_/meshuggah_benzin_rammstein_combustion_remix/": "https://music.apple.com/us/song/1749143425",
  "http://www.euro2008.uefa.com/": "https://www.uefa.com/uefaeuro/history/seasons/2008/",
  "http://www.biscoitofino.com.br/bf/cat_produto_cada.php?id=336": "https://www.biscoitofino.com.br/dvd/dvd-arnaldo-antunes-ao-vivo-no-estudio",
  "http://www.biscoitofino.com.br/bf/cat_produto_cada.php?id=335": "https://www.biscoitofino.com.br/cd/cd-arnaldo-antunes-ao-vivo-no-estudio",
  "http://www2.uol.com.br/loshermanos/": "https://pt.wikipedia.org/wiki/Los_Hermanos",
  "http://cazuza.com.br/sec_discogra_view.php?language=pt_BR&id=5": "https://discografia.discosdobrasil.com.br/musica/5592",
  "http://www.arnaldoantunes.com.br/sec_discografia_view.php?id=38": "https://www.arnaldoantunes.com.br/ao-vivo-no-estudio-cd",
  "http://www.arnaldoantunes.com.br/sec_discografia_view.php?id=1": "https://www.arnaldoantunes.com.br/nome-cd",
  "http://www.arnaldoantunes.com.br/sec_discografia_view.php?id=32": "https://www.arnaldoantunes.com.br/saiba-cd",
  "http://www.arnaldoantunes.com.br/sec_discografia_view.php?id=37": "https://www.arnaldoantunes.com.br/qualquer-cd",
  "http://www.arnaldoantunes.com.br/sec_discografia_player.php?acao=toca&id=534&numero=15": "https://www.youtube.com/watch?v=0UCWcFo57pk&t=4513s",
  "http://www.arnaldoantunes.com.br/sec_discografia_player.php?acao=toca&id=528&numero=9": "https://www.arnaldoantunes.com.br/ao-vivo-no-estudio-cd",
  "http://www.arnaldoantunes.com.br/sec_discografia_player.php?acao=toca&id=523&numero=4": "https://www.youtube.com/watch?v=XsrKLp98RXw",
  "http://www.arnaldoantunes.com.br/sec_discografia_player.php?acao=toca&id=530&numero=11": "https://www.youtube.com/watch?v=pKyv-F32hU0",
  "http://www.arnaldoantunes.com.br/sec_discografia_player.php?acao=toca&id=526&numero=7": "https://www.arnaldoantunes.com.br/um-a-um",
  "http://www.arnaldoantunes.com.br/sec_discografia_player.php?acao=toca&id=520&numero=1": "https://www.youtube.com/watch?v=Mn2Bef350yQ",
  "http://www.clubpeslivres.pt/": "https://web.archive.org/web/20081021162930/http://www.clubpeslivres.pt/",
  "http://ilhadamadeira.weblog.com.pt/arquivo/247015.html": "https://web.archive.org/web/20081024090741/http://ilhadamadeira.weblog.com.pt/arquivo/247015.html",
  "http://couch4coffee.co.uk/": "https://web.archive.org/web/20080827235052/http://www.couch4coffee.co.uk/",
  "http://templarios.blog.pt/": "https://web.archive.org/web/20080817154327/http://templarios.blog.pt:80/",
  "http://www.mauroramos.com/": "https://www.roadcrew.pt/share-your-beat-com-mauro-ramos/",
  "http://www.notam02.no/%7Eespenth/mesh/": "https://web.archive.org/web/20080621100245/http://www.notam02.no:80/~espenth/mesh/",
  "http://www.funchal500anos.com/": "https://web.archive.org/web/20080724073911/http://www.funchal500anos.com/",
  "http://www.discotecavespas.com/jam/index.html": "https://web.archive.org/web/20080915093023/http://www.discotecavespas.com:80/jam/index.html",
  "http://www.andrefernandes.com/html/itinerary.php": "https://web.archive.org/web/20080627010858/http://www.andrefernandes.com:80/html/itinerary.php",
  "http://www.gorefest.nl/": "https://web.archive.org/web/20080902032455/http://www.gorefest.nl:80/",
  "http://www.coldmeat.se/catalogue/cmi/cmi15.html": "https://web.archive.org/web/20060923033301/http://www.coldmeat.se/catalogue/cmi/cmi15.html",
  "http://www.anythingbutipod.com/archives/2008/02/sandisk-sansa-clip-vs-ipod-shuffle.php": "https://web.archive.org/web/20080901013247/http://www.anythingbutipod.com:80/archives/2008/02/sandisk-sansa-clip-vs-ipod-shuffle.php",
  "http://cliquemusic.uol.com.br/br/generos/Generos.asp?Nu_Materia=18": "https://web.archive.org/web/20090114170133/http://cliquemusic.uol.com.br:80/br/Generos/Generos.asp?Nu_Materia=18",
  "http://marcelocamelo.globolog.com.br/": "https://web.archive.org/web/20080914045953/http://marcelocamelo.globolog.com.br:80/",
  "http://www.sunkissedmovie.com/home.html": "https://sunkissedmovie.com/",
  "http://tv.rtp.pt/EPG/tv/epg-janela.php?p_id=13421&e_id=&c_id=4": "https://www.rtp.pt/programa/tv/p13420",
  "http://www.madeirablog.eu/2006/11/01/safety-precautions-levada-walk/": "https://madeirablog.eu/2006/11/01/safety-precautions-levada-walk/",
  "http://www.oldchurch.eu/": "https://parrandier-the-old-church-of-urquhart.jimdosite.com/",
  "http://arnaldoantunes.com.br/": "https://www.arnaldoantunes.com.br/",
  "http://sombarato.blogspot.com/2007/12/arnaldo-antunes-ao-vivo-no-estdio-2007.html": "https://www.arnaldoantunes.com.br/ao-vivo-no-estudio-cd",
  "http://fearfactory.com/": "https://fearfactory.com/",
  "http://www.blogger.com/profile/05711134001886754183": "https://www.blogger.com/profile/05711134001886754183",
  "http://www.metal-archives.com/band.php?id=15555": "https://www.metal-archives.com/bands/Monumentum/15555",
  "http://www.tvi.iol.pt/morangos/site/default.htm": "https://tviplayer.iol.pt/programa/morangos-com-acucar/53c6b2e23004dc006243a9fd",
  "http://www.rtp.pt/wportal/sites/tv/gato_fedorento/": "https://www.rtp.pt/programa/tv/p20408",
  "http://www.korn.com/": "https://kornofficial.com/",
  "http://www.rammstein.com/": "https://www.rammstein.de/de/",
  "http://www.marilina.pt/": "https://marilina.pt/",
  "http://www.alzirae.com.br/": "https://www.alzirae.com.br/",
  "http://www.elcorteingles.pt/": "https://www.elcorteingles.pt/",
  "http://www.martini.pl/user.php#login": "https://www.martini.com/",
  "http://www.titas.net/": "https://www.universalmusic.com.br/artista/titas/",
  "http://rateyourmusic.com/release/album/arnaldo_antunes/arnaldo_antunes_ao_vivo_no_estudio/": "https://discografia.discosdobrasil.com.br/discos/arnaldo-antunes-ao-vivo-no-estudio",
  "http://www.last.fm/music/Arcana/_/The+Song+of+Mourning": "https://arcana.bandcamp.com/track/the-song-of-mourning",
  "http://www.youtube.com/watch?v=U5YEqmIIdj8": "https://www.youtube.com/watch?v=6gHViokllhY",
  "http://uk.youtube.com/watch?v=QaZxIam4xl4": "https://www.youtube.com/watch?v=umMIcZODm2k",
  "http://uk.youtube.com/watch?v=NzEBfL33IuU": "https://www.youtube.com/watch?v=NzEBfL33IuU",
  "http://www.imdb.com/title/tt0099871/": "https://www.imdb.com/title/tt0099871/",
  "http://www.imdb.com/title/tt0390521/": "https://www.imdb.com/title/tt0390521/",
  "http://www.imdb.com/title/tt0342172/": "https://www.imdb.com/title/tt0342172/",
  "http://www.imdb.com/title/tt0799954/": "https://www.imdb.com/title/tt0799954/",
  "http://www.imdb.com/title/tt0068688/": "https://www.imdb.com/title/tt0068688/",
  "http://www.imdb.com/title/tt0043014/": "https://www.imdb.com/title/tt0043014/",
  "http://www.imdb.com/title/tt0884328/": "https://www.imdb.com/title/tt0884328/",
  "http://www.youtube.com/watch?v=VKnVAZHehV0": "https://www.youtube.com/watch?v=VKnVAZHehV0",
  "http://www.youtube.com/watch?v=2v7fIpB-H-s": "https://www.youtube.com/watch?v=2v7fIpB-H-s",
  "http://www.youtube.com/watch?v=cOaVrUvY29g": "https://www.youtube.com/watch?v=cOaVrUvY29g",
  "http://www.youtube.com/watch?v=tVwtoVvaL1A": "https://www.youtube.com/watch?v=tVwtoVvaL1A",
  "http://www.youtube.com/watch?v=UcU33UISwRQ": "https://www.youtube.com/watch?v=UcU33UISwRQ",
  "http://www.youtube.com/watch?v=dCjAtXKvosc": "https://www.youtube.com/watch?v=dCjAtXKvosc",
  "http://www.youtube.com/watch?v=j8hhfwqqyzM": "https://www.youtube.com/watch?v=j8hhfwqqyzM",
  "http://www.youtube.com/watch?v=XfUnMLi9IEk": "https://www.youtube.com/watch?v=XfUnMLi9IEk",
  "http://www.last.fm/music/Meshuggah/_/Futile+Bread+Machine+%28Campfire+version%29": "https://www.youtube.com/watch?v=oWUvU3DizQA",
  "http://www.last.fm/music/Meshuggah/_/Personae+Non+Gratae": "https://www.last.fm/music/Meshuggah/Catch%2BThirtythree",
  "http://www.last.fm/music/Meshuggah/_/Spasm": "https://www.last.fm/music/Meshuggah/Nothing",
  "http://www.last.fm/music/Meshuggah/_/Don%27t+Speak": "https://open.spotify.com/album/6728u0oDVKFP6F8KpVj9nc",
  "http://www.last.fm/music/Meshuggah/_/Electric+Red": "https://www.last.fm/music/Meshuggah/_/Electric+Red",
  "http://www.last.fm/music/Meshuggah/_/Shed": "https://www.last.fm/music/Meshuggah/Catch%2BThirtythree",
  "http://www.last.fm/music/Meshuggah/_/The+Exquisite+Machinery+of+Torture": "https://meshuggah.afr.link/chaosphere",
  "http://www.last.fm/music/Meshuggah/_/Bleed": "https://www.meshuggah.net/portfolio-item/obzen/",
  "http://www.last.fm/music/Meshuggah/_/Obsidian": "https://www.last.fm/music/Meshuggah/Nothing/Obsidian",
  "http://www.last.fm/music/Meshuggah/_/ObZen": "https://www.last.fm/music/Meshuggah/_/obZen",
  "http://www.last.fm/music/Meshuggah/_/This+Spiteful+Snake": "https://www.meshuggah.net/portfolio-item/obzen/",
  "http://www.last.fm/music/Meshuggah/_/Pineal+Gland+Optics": "https://www.meshuggah.net/portfolio-item/obzen/",
  "http://www.last.fm/music/Meshuggah/_/Pravus": "https://www.last.fm/music/Meshuggah/_/Pravus",
  "http://www.last.fm/music/Meshuggah/_/The+Mouth+Licking+What+You%27ve+Bled": "https://music.apple.com/us/song/1882469873",
  "http://www.last.fm/music/Meshuggah/_/Dancers+To+A+Discordant+System": "https://www.last.fm/music/Meshuggah/_/Dancers%2Bto%2Ba%2BDiscordant%2BSystem",
  "http://www.last.fm/music/Meshuggah/_/Straws+Pulled+at+Random": "https://www.last.fm/music/Meshuggah/Nothing",
  "http://www.last.fm/music/Meshuggah/_/Sum": "https://www.last.fm/music/Meshuggah/Catch%2BThirtythree",
  "http://www.last.fm/music/Meshuggah/+videos/+1-SAB-HmwnGDM": "https://open.spotify.com/track/0RuEFlvtdmW3uHMBTfR8fc",
  "http://www.lastfm.pt/music/Fredrik+Thordendal%27s+Special+Defects/_/Zeta+1+-+reticuli": "https://www.last.fm/music/Fredrik%2BThordendal%27s%2BSpecial%2BDefects/Sol%2BNiger%2BWithin%3A%2BVersion%2B3.33",
  "http://www.last.fm/music/Fredrik+Thordendal%27s+Special+D/_/Bouncing+in+A+Bottomless+Pit": "https://www.last.fm/music/Fredrik%2BThordendal%27s%2BSpecial%2BDefects/Sol%2BNiger%2BWithin%3A%2BVersion%2B3.33",
  "http://moodswing.blogs.sapo.pt/": "https://web.archive.org/web/20081218125824/http://moodswing.blogs.sapo.pt:80/",
  "http://saudadedopapel.zip.net/": "https://web.archive.org/web/20090202004705/http://saudadedopapel.zip.net:80/",
  "http://uk.youtube.com/watch?v=jBE_v7C_D1E": "https://immub.org/album/joao-2",
  "http://uk.youtube.com/watch?v=addhIndFp0U": "https://www.youtube.com/watch?v=v-vuT5WcTTU"
});
const DAD_LEGACY_POST_ROUTES=Object.freeze({
  "/2007_12_05_archive.html": "p-3311739619945567509",
  "/2008_10_27_archive.html": "p-786208632970583564",
  "/2008/04/in-memoriam-victor-hugo-pt1-brief.html": "p-2741275478963137599",
  "/2008/04/ipod.html": "p-3790341417888999502",
  "/2008/10/o-medo.html": "p-6790962272696797424"
});
function reconcileEditorialLinks(root){for(const a of root.querySelectorAll('a[href]')){const old=a.getAttribute('href');if(!old)continue;let u;try{u=new URL(old,location.href)}catch{continue}if(/^https?:$/.test(u.protocol)&&u.hostname==='diasadois.blogspot.com'){const id=DAD_LEGACY_POST_ROUTES[u.pathname]||sourceRoutes[u.pathname.replace(/\/$/,'')];if(id&&postById.has(id)){a.setAttribute('href','#'+id);a.removeAttribute('target');a.removeAttribute('rel');continue}}if(u.hostname==='www.blogger.com'&&/^\/post-(create|edit)\.g$/.test(u.pathname)){a.replaceWith(...a.childNodes);continue}if(["http://festadasemana.pop.com.br/curitiba/noticia_view.php?id=2008","http://www.youtube.com/watch?v=JngnGlaTDVI"].includes(old)){a.replaceWith(...a.childNodes);continue}const dest=(old==='http://www.nuclearblast.de/splash/meshuggah_splash/index.html'&&/nuclear blast/i.test(a.textContent)?'https://www.nuclearblast.com/collections/meshuggah':null)||DAD_VERIFIED_LINKS[old]||DAD_VERIFIED_LINKS[old.replace(/^https:/,'http:')];if(dest){a.setAttribute('href',dest);a.target='_blank';a.rel='noopener noreferrer';if(old==='http://uk.youtube.com/watch?v=jBE_v7C_D1E')a.title='Referência equivalente: álbum João (2007), com A Outra, de Marcelo Camelo';if(old==='http://uk.youtube.com/watch?v=addhIndFp0U')a.title='Referência equivalente: Maria Rita interpreta Casa pré-fabricada, de Marcelo Camelo'}}}
function localizeContent(root,postId){
 const recovered=postId?window.DAD_MEDIA?.images[postId]||[]:[];const used=new Set();
 function restorePopups(){const items=window.DAD_MEDIA?.popups?.[postId]||[];for(const item of items){const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(node.parentElement.closest('a,button,script,style'))continue;const i=node.data.indexOf(item.context);if(i<0)continue;const at=i+item.context.indexOf(item.label);if(at<i)continue;const a=document.createElement('a');a.textContent=item.label;a.href=canonicalAudio(item.url);a.rel='noopener noreferrer';a.target='_blank';if(item.kind==='image'){a.dataset.originalPopup='true';a.title='Ver imagem original';}const tail=node.splitText(at);tail.splitText(item.label.length);tail.replaceWith(a);break}}}
 restorePopups();
 reconcileEditorialLinks(root);
 function basename(u){try{return decodeURIComponent(String(u).split(/[?#]/)[0].split('/').pop().replace(/\+/g,' '))}catch{return String(u)}}
 function take(n){let key=String(n).toLowerCase();let i=recovered.findIndex((r,i)=>!used.has(i)&&r.name.toLowerCase()===key);if(i<0)return null;used.add(i);return recovered[i]}
 function originalUrl(u){try{const v=new URL(String(u).replace(/^http:\/\//i,'https://'));return v.protocol==='https:'&&/(^|\.)(blogger\.googleusercontent\.com|blogspot\.com|ggpht\.com|googleusercontent\.com)$/i.test(v.hostname)?v.href:null}catch{return null}}
 function mediaImage(r,im){const local=r.asset&&window.DAD_ASSETS[r.asset]?.data;const remote=originalUrl(r.source);if(!local&&!remote)return null;if(!local&&window.DAD_MEDIA?.imageStatus?.[remote]?.status==='http-error'){const a=document.createElement('a');a.className='missing-media';a.textContent='Imagem indisponível na origem · '+r.name;a.href=remote;a.target='_blank';a.rel='noopener noreferrer';if(im)im.replaceWith(a);return a}im=im||document.createElement('img');im.alt=im.alt||r.name;im.loading='lazy';im.decoding='async';im.src=local||localMedia(remote,'images');im.classList.add('recovered-photo');im.onerror=()=>{const a=document.createElement('a');a.className='missing-media';a.textContent='Imagem original indisponível · '+r.name;if(remote){a.href=remote;a.target='_blank';a.rel='noopener noreferrer'}im.replaceWith(a)};im.onclick=()=>openPhoto([{src:im.src,name:r.name}],0);return im}
 if(recovered.length){for(const el of [...root.querySelectorAll('img[data-pic],a[href]')]){if(el.tagName==='IMG'){const r=take(el.dataset.pic);if(r){let im=mediaImage(r,el);if(im)el.dataset.recovered='true'}}else if(el.textContent.trim()==='[Imagem original — referência externa]'||el.textContent.trim()==='Complemento.gif (imagem original)'){const r=take(basename(el.getAttribute('href')));if(r){const im=mediaImage(r);if(im){im.dataset.recovered='true';el.replaceWith(im)}}}}}

 const inlineSources=new Set();
 for(const n of [...root.querySelectorAll('script,iframe,object,embed,form,style,link,meta,base')])n.remove();
 for(const e of root.querySelectorAll('*'))for(const a of [...e.attributes])if(/^on/i.test(a.name)||['srcdoc','style'].includes(a.name))e.removeAttribute(a.name);
 for(const im of root.querySelectorAll('img')){if(im.dataset.recovered==='true')continue;let name=im.dataset.pic;if(!postId&&name&&photoMap[name]){im.src=imgSource(name);im.alt=im.alt||name;im.loading='lazy';im.onclick=()=>openPhoto([{src:im.src,name:im.alt}],0)}else if(!im.getAttribute('src')?.startsWith('media/')){let b=document.createElement('span');b.className='missing-media';b.textContent='Imagem original ainda não recuperada.';im.replaceWith(b)}}
 for(const a of root.querySelectorAll('a[href]')){
   let u=a.getAttribute('href')||'';if(/^javascript:|^data:/i.test(u)){a.removeAttribute('href');continue}
   try{const v=new URL(u,location.href);if(/diasadois\.blogspot\./i.test(v.hostname)){let id=sourceRoutes[v.pathname.replace(/\/$/,'')];if(id){a.href='#'+id;a.onclick=e=>{e.preventDefault();e.stopPropagation();let i=data.findIndex(p=>p.id===id);if(i>=0)renderPage(i)}}else {a.href=v.href;a.target='_blank';a.rel='noopener noreferrer'}continue}
   if(/blogger\.googleusercontent\.com|blogspot\.com|ggpht\.com/i.test(v.hostname)&&a.textContent.trim()==='[Imagem original — referência externa]'){if(/(?:wrapper_logo|wrapper_viewshow|wrapper_getyourown|btn|btn_viewallimages)\.gif(?:$|[?#])/i.test(u)){a.remove();continue}a.className='missing-media';a.textContent='Consultar imagem original ↗';a.href=v.href;a.target='_blank';a.rel='noopener noreferrer';continue}
   if(a.dataset.originalPopup==='true'){const original=canonicalAudio(u);if(window.DAD_MEDIA?.imageStatus?.[original]?.status==='http-error'){a.title='Imagem indisponível na origem';continue}a.onclick=e=>{e.preventDefault();openPhoto([{src:localMedia(original,'images'),name:a.textContent}],0)};continue}
   if(/\.(wma|mp3|ogg|m3u|wav|aac|m4a)(?:$|[?#])/i.test(u)){inlineSources.add(canonicalAudio(u));let b=document.createElement('button');b.type='button';b.className='sound-cue';b.textContent='▷';b.title='Escutar áudio original';b.setAttribute('aria-label','Escutar '+a.textContent);let txt=document.createTextNode(a.textContent);let status=document.createElement('span');status.className='cue-status';status.hidden=true;b.onclick=()=>playSource(u,b,status);a.replaceWith(txt,b,status);continue}
   if(!['http:','https:','mailto:'].includes(v.protocol)&&!u.startsWith('#'))a.removeAttribute('href');else if(/^https?:/i.test(u)){a.target='_blank';a.rel='noopener noreferrer'}
   }catch{a.removeAttribute('href')}
 }
 return inlineSources
}
function commentsFor(p){
 if(!p.comments?.length)return null;
 const d=document.createElement('details');d.className='original-comments';let s=document.createElement('summary');s.textContent='co(m)ment(ário)s ('+p.comments.length+')';d.append(s);
 for(const c of p.comments){const item=document.createElement('p'),title=document.createElement('strong');title.textContent=c.author;item.append(title,document.createTextNode(' · '+c.date),document.createElement('br'));let body=document.createElement('span');body.innerHTML=c.body;localizeContent(body);item.append(body);d.append(item)}return d
}
function populateGeneric(p){
 $('generic-title').textContent=p.title;$('generic-reading-title').textContent=p.title;const m='<span class="author">'+htmlEscape(p.author)+'</span>'+htmlEscape(p.date.split('-').reverse().join('.'))+(p.cats.length?' · '+htmlEscape(p.cats.join(' · ')):'');$('generic-meta').innerHTML=m;$('generic-reading-meta').innerHTML=m;
 const body=$('generic-prose');body.innerHTML=p.body;const inline=localizeContent(body,p.id);let pics=(window.DAD_MEDIA?.images[p.id]||[]).filter(r=>r.asset&&window.DAD_ASSETS[r.asset]).map(r=>({src:window.DAD_ASSETS[r.asset].data,name:r.name}));if(!pics.length&&!window.DAD_MEDIA?.images[p.id])pics=p.pics.filter(x=>photoMap[x]).map(x=>({src:imgSource(x),name:x}));let cover=$('generic-visual');cover.hidden=!pics.length;if(pics.length){$('generic-cover').src=pics[0].src;$('generic-cover').alt=pics[0].name;cover.onclick=()=>openPhoto(pics,0)}
 const audio=$('generic-audio');audio.replaceChildren();const sources=[...new Set([...(window.DAD_MEDIA?.audio[p.id]||[]).map(a=>a.url),...(p.media||[]).filter(x=>/\.(mp3|m3u|wma|wav|ogg|aac|m4a)(?:$|[?#])/i.test(x))].map(canonicalAudio))].filter(x=>!inline.has(x));for(let i=0;i<sources.length;i++){let b=document.createElement('button');b.type='button';b.textContent='▷';b.setAttribute('aria-label','Escutar áudio '+(i+1));let t=document.createElement('span');t.textContent=' '+(sources.length>1?'áudio '+(i+1):'áudio original')+' · ';const sourceLink=document.createElement('a');sourceLink.href=sources[i];sourceLink.target='_blank';sourceLink.rel='noopener noreferrer';sourceLink.textContent='fonte ↗';let status=document.createElement('span');status.className='cue-status';status.hidden=true;b.onclick=()=>playSource(sources[i],b,status);let line=document.createElement('p');line.append(b,t,sourceLink,status);audio.append(line)}
 $('generic-comments').replaceChildren();let c=commentsFor(p);if(c)$('generic-comments').append(c);
}
function bindCustomComments(){for(const p of window.DAD_POSTS.filter(x=>customIds.has(x.id))){let page=$(p.id),c=commentsFor(p);if(page&&c){let footer=page.querySelector('.endnote');if(footer)footer.before(c);else page.append(c)}}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#p-"],a[href="#letter"],a[href="#joana"],a[href="#chambre"],a[href="#polidez"],a[href="#academias"],a[href="#musica"],a[href="#matins"]');if(!a)return;const i=data.findIndex(p=>'#'+p.id===a.getAttribute('href'));if(i>=0){e.preventDefault();renderPage(i)}});

const matching=()=>data.map((x,i)=>({...x,i})).filter(x=>scope==='all'||x.author===scope);
const archiveMatching=()=>archiveData.filter(x=>scope==='all'||x.author===scope);
function progress(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.progress').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'}
function updateScope(){document.querySelectorAll('[data-author]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.author===scope)));const a=matching();document.querySelectorAll('[data-step]').forEach(b=>{b.disabled=a.length<2;b.title=a.length<2?'Há uma publicação deste autor':''});$('drift').disabled=false;$('drift').title='Outra publicação';document.querySelectorAll('.position').forEach(e=>e.textContent=String(Math.max(1,a.findIndex(x=>x.i===current)+1)).padStart(2,'0')+' / '+String(a.length).padStart(2,'0'))}
function renderPage(i,hash=true,keepPanel=false){current=(i+data.length)%data.length;document.body.dataset.page=data[current].id;stopGeneric();inlinePlayer.pause();if(activeCue){activeCue.textContent='▷';activeCue=null}document.querySelectorAll('audio').forEach(a=>a.pause());const post=postById.get(data[current].id);const isSpecial=customIds.has(data[current].id);document.body.dataset.family=window.DAD_FAMILIES[data[current].id]||'ensaio';if(!isSpecial)populateGeneric(post);pages.forEach(p=>p.hidden=p.id!==(isSpecial?data[current].id:'generic'));document.title=data[current].title+' — dias a dois';if(hash&&location.hash!=='#'+data[current].id)history.pushState(null,'','#'+data[current].id);for(const d of document.querySelectorAll('dialog[open]'))if(!keepPanel||d.id!=='archive')d.close();window.scrollTo(0,0);progress();$('focus').disabled=data[current].id==='chambre';updateScope()}
function start(){let found=data.findIndex(x=>'#'+x.id===location.hash);renderPage(found>=0?found:Math.floor(Math.random()*data.length),false);const q=new URLSearchParams(location.search);const m=q.get('acervo'),a=q.get('autor');if(['Angelus','Saavedra'].includes(a))scope=a;if(['dias','dois','índice'].includes(m)||a){panel(['dias','dois','índice'].includes(m)?m:'dois');updateScope()}}
window.addEventListener('popstate',()=>{let i=data.findIndex(x=>'#'+x.id===location.hash);if(i>=0){if(scope!=='all'&&data[i].author!==scope)scope='all';renderPage(i,false)}});window.addEventListener('scroll',progress,{passive:true});window.addEventListener('resize',progress);
function step(n){let a=matching();let i=a.findIndex(x=>x.i===current);if(!a.length)return;renderPage(a[i<0?(n>0?0:a.length-1):(i+n+a.length)%a.length].i)}
document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>step(Number(b.dataset.step)));$('drift').onclick=()=>{let a=matching().filter(x=>x.i!==current);if(a.length)renderPage(a[Math.floor(Math.random()*a.length)].i);else driftArchive()};
let dateMode='publication';
function selectScope(v){scope=v;updateScope();list()}
document.querySelectorAll('[data-author]').forEach(b=>b.onclick=()=>selectScope(b.dataset.author));
function panel(m){mode=m;$('panel-title').textContent=m;$('search').value='';$('sort').value=m==='índice'?'az':'asc';$('sort').querySelector('[value=az]').hidden=m!=='índice';$('archive').dataset.mode=m;document.querySelectorAll('[data-switch]').forEach(b=>{if(!b.classList.contains('brand'))b.setAttribute('aria-current',b.dataset.switch===m?'page':'false')});$('date-choices').hidden=m!=='dias';$('author-choices').hidden=m!=='dois';list();if(!$('archive').open)$('archive').showModal();$('archive').scrollTop=0;$('panel-title').setAttribute('tabindex','-1');$('panel-title').focus({preventScroll:true})}
const searchCache=new Map();function searchable(x){if(!searchCache.has(x.id)){const p=postById.get(x.id),t=document.createElement('template');t.innerHTML=p?.body||'';const words=t.content.textContent.replace(/\[Imagem original — referência externa\]/g,'');searchCache.set(x.id,norm([x.title,x.author,x.cats.join(' '),words].join(' ')))}return searchCache.get(x.id)}
function norm(t){return String(t??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR')}
function chosenDate(x){return mode==='dias'&&dateMode==='event'?(x.event?.date||''):x.date}
function shortDate(d){return d?d.split('-').slice(1).reverse().join('.'):'—'}
function fullDate(d){return d?d.split('-').reverse().join('.'):'—'}
function list(){const q=norm($('search').value);const event=mode==='dias'&&dateMode==='event';$('event-note').hidden=!event;document.querySelectorAll('[data-date]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.date===dateMode)));document.querySelectorAll('[data-author]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.author===scope)));const status=$('scope-status');status.replaceChildren();status.hidden=scope==='all'||mode==='dois';if(!status.hidden){let b=document.createElement('button');b.textContent=scope+' ×';b.setAttribute('aria-label','Remover filtro de autoria');b.onclick=()=>selectScope('all');status.append(b)}
let a=archiveMatching().filter(x=>!q||q.trim().split(/\s+/).every(term=>searchable(x).includes(term)));const sort=$('sort').value;a.sort((x,y)=>{if(sort==='az')return x.title.localeCompare(y.title,'pt');let d=chosenDate(x),e=chosenDate(y);if(!d||!e)return d?-1:e?1:x.date.localeCompare(y.date);return sort==='desc'?e.localeCompare(d):d.localeCompare(e)});$('results').replaceChildren();$('archive-summary').textContent=a.length+' publicações';let key0=null,items;for(const x of a){let date=chosenDate(x),key=sort==='az'?norm(x.title)[0].toUpperCase():(date?date.slice(0,4):'sem data');if(key!==key0){let group=document.createElement('section');group.className='archive-group';let h=document.createElement('h3');h.className='year';h.textContent=key;items=document.createElement('div');items.className='archive-entries';group.append(h,items);$('results').append(group);key0=key}let b=document.createElement(x.local>=0?'button':'a');b.className='entry';if(x.local>=0){b.setAttribute('aria-current',String(current===x.local));b.onclick=()=>renderPage(x.local)}else{b.href=x.url;b.target='_blank';b.rel='noopener noreferrer'}let d=document.createElement('span');d.className='date';d.textContent=sort==='az'?fullDate(date):shortDate(date);let content=document.createElement('span');let name=document.createElement('span');name.className='name';name.textContent=x.title;let small=document.createElement('small');small.textContent=(mode==='dois'&&scope!=='all'?'':x.author)+(event&&x.event?' · '+x.event.kind:'');content.append(name);if(small.textContent)content.append(small);let mark=document.createElement('span');mark.className='destination';mark.textContent=x.local>=0?'→':'↗';mark.setAttribute('aria-label',x.local>=0?'Abrir publicação':'Abrir publicação');b.append(d,content,mark);items.append(b)}if(!a.length)$('results').textContent='Nenhuma publicação encontrada.'}
function driftArchive(){let a=archiveMatching().filter(x=>x.local!==current);if(!a.length)return;let x=a[Math.floor(Math.random()*a.length)];if(x.local>=0)renderPage(x.local);else window.open(x.url,'_blank','noopener,noreferrer')}
$('archive').addEventListener('click',e=>{if(e.target!==$('archive'))return;const r=$('archive').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('archive').close()});$('archive-drift').onclick=driftArchive;document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>panel(b.dataset.panel));document.querySelectorAll('[data-switch]').forEach(b=>b.onclick=()=>panel(b.dataset.switch));document.querySelectorAll('[data-date]').forEach(b=>b.onclick=()=>{dateMode=b.dataset.date;list()});$('search').oninput=list;$('sort').onchange=list;document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());$('settings').onclick=()=>{$('prefs').showModal();fontStatus()};
const fontNames={news:'Newsreader',bric:'Bricolage Grotesque',recursive:'Recursive',fraunces:'Fraunces',instrument:'Instrument Serif',serif:'Georgia'};const sansKeys=['bric','recursive'];const fonts=Object.fromEntries(Object.entries(fontNames).map(([k,v])=>[k,'"'+v+'",'+(sansKeys.includes(k)?'Arial,sans-serif':'Georgia,"Times New Roman",serif')]));
const B='#568cbe',Y='#e0bf43',G='#8baa72';const pairs=[[B,Y,G],[G,B,Y],[Y,G,B],[B,G,Y],[Y,B,G],[G,Y,B]];
let fontCheck=0;async function fontStatus(){const token=++fontCheck;let names=[...new Set([$('displayfont').value,$('font').value])];$('font-status').textContent='Verificando disponibilidade…';let result=await Promise.all(names.map(async k=>{if(k==='serif')return 'Georgia: fonte local ou equivalente';let name=fontNames[k];try{let f=await document.fonts.load('400 20px "'+name+'"','Joana Isabel');return name+': '+(f.length&&f.every(x=>x.status==='loaded')?'carregada':'fallback local')}catch(e){return name+': fallback local'}}));if(token===fontCheck)$('font-status').textContent=result.join(' · ')}
function apply(){document.documentElement.style.setProperty('--body',fonts[$('font').value]);document.documentElement.style.setProperty('--display',fonts[$('displayfont').value]);document.documentElement.style.setProperty('--size',$('size').value+'px');let [a,b,c]=pairs[Number($('palette').value)];let rgb=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));let mix='#'+rgb(a).map((v,i)=>Math.round(v*rgb(b)[i]/255).toString(16).padStart(2,'0')).join('');for(const [k,v] of [['--a',a],['--b',b],['--c',c],['--mix',mix]])document.documentElement.style.setProperty(k,v);if($('prefs').open)fontStatus()}
const preferenceIds=['displayfont','font','size','palette'];function persist(){try{localStorage.setItem('dad-preferences-v1',JSON.stringify(Object.fromEntries(preferenceIds.map(id=>[id,$(id).value]))))}catch{}}function restore(){try{const v=JSON.parse(localStorage.getItem('dad-preferences-v1')||'{}');for(const id of preferenceIds){if([...$(id).options].some(o=>o.value===v[id]))$(id).value=v[id]}}catch{}}for(const id of preferenceIds)$(id).onchange=()=>{apply();persist()};function focusMode(v){document.body.classList.toggle('focus',v);$('focus').setAttribute('aria-pressed',String(v));$('focus').textContent=v?'composição':'só texto';progress()};$('focus').onclick=()=>{focusMode(!document.body.classList.contains('focus'));$('prefs').close()};$('reset').onclick=()=>{$('displayfont').value='serif';$('font').value='news';$('size').value='21';$('palette').value='0';apply();persist();focusMode(false)};
const gallery=[...document.querySelectorAll('#chambre .photo img')].map(img=>({src:img.src,name:img.alt}));const joana={src:document.querySelector('.portrait').src,name:'joanaisabel.jpg'};function openPhoto(set,i){photoSet=set;photoIndex=i;showPhoto();$('viewer').showModal()};function showPhoto(){let x=photoSet[photoIndex];$('full').onerror=()=>{$('photo-info').textContent='Imagem externa indisponível · '+x.name};$('full').src=x.src;$('full').alt=x.name;$('photo-info').textContent=(photoSet.length>1?String(photoIndex+1).padStart(2,'0')+' / '+photoSet.length+' · ':'')+x.name;$('photo-prev').hidden=$('photo-next').hidden=photoSet.length===1};function shiftPhoto(n){photoIndex=(photoIndex+n+photoSet.length)%photoSet.length;showPhoto()};$('photo-prev').onclick=()=>shiftPhoto(-1);$('photo-next').onclick=()=>shiftPhoto(1);$('original-joana').onclick=()=>openPhoto([joana],0);document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=()=>openPhoto(gallery,Number(b.dataset.photo)));$('first').onclick=()=>openPhoto(gallery,0);$('sequence').onclick=()=>{let v=document.body.classList.toggle('sequence');$('sequence').setAttribute('aria-pressed',String(v));$('sequence').textContent=v?'ver composição':'ver em sequência';window.scrollTo(0,0);progress()};document.addEventListener('keydown',e=>{if($('viewer').open&&photoSet.length>1){if(e.key==='ArrowLeft')shiftPhoto(-1);if(e.key==='ArrowRight')shiftPhoto(1)}});document.querySelectorAll('.inline-photo').forEach(b=>b.onclick=()=>{const set=[...document.querySelectorAll('#matins .inline-photo img')].map(img=>({src:img.src,name:img.alt}));openPhoto(set,[...document.querySelectorAll('#matins .inline-photo')].indexOf(b))});document.querySelectorAll('audio').forEach(a=>a.addEventListener('error',()=>{const status=a.parentElement.querySelector('.media-status');if(status)status.textContent='Não foi possível carregar o áudio. Tente o arquivo original.'}));reconcileEditorialLinks(document.querySelector('main'));bindCustomComments();localizeContent(document.querySelector('#musica .original-prose'),'musica');restore();apply();start();


const dawnAnchors=[...document.querySelectorAll('#matins [data-dawn-anchor]')],dawnFrames=[...document.querySelectorAll('[data-dawn-frame]')];let dawnIndex=-1;
function showDawn(i){i=Math.max(0,Math.min(dawnFrames.length-1,i));if(i===dawnIndex)return;dawnIndex=i;dawnFrames.forEach((el,j)=>{el.classList.toggle('current',j===i);el.tabIndex=j===i?0:-1;el.setAttribute('aria-hidden',String(j!==i))});dawnAnchors.forEach((el,j)=>el.classList.toggle('is-active',j===i));$('dawn-count').textContent=String(i+1).padStart(2,'0')+' / 06';$('dawn-prev').disabled=i===0;$('dawn-next').disabled=i===5}
function dawnScroll(){if(document.body.dataset.page!=='matins'||document.body.classList.contains('focus')||innerWidth<=800)return;let i=0;for(let j=0;j<dawnAnchors.length;j++)if(dawnAnchors[j].getBoundingClientRect().top<=innerHeight*.55)i=j;showDawn(i)}
let dawnRaf=false;function queueDawn(){if(!dawnRaf){dawnRaf=true;requestAnimationFrame(()=>{dawnRaf=false;dawnScroll()})}}window.addEventListener('scroll',queueDawn,{passive:true});window.addEventListener('resize',queueDawn);window.addEventListener('popstate',queueDawn);new MutationObserver(queueDawn).observe(document.body,{attributes:true,attributeFilter:['data-page','class']});function goDawn(n){let i=Math.max(0,Math.min(5,dawnIndex+n));window.scrollTo({top:Math.max(0,window.scrollY+dawnAnchors[i].getBoundingClientRect().top-innerHeight*.42),behavior:'instant'});showDawn(i)}$('dawn-prev').onclick=()=>goDawn(-1);$('dawn-next').onclick=()=>goDawn(1);dawnFrames.forEach((b,i)=>b.onclick=()=>openPhoto(dawnAnchors.map(f=>({src:f.querySelector('img').src,name:f.querySelector('img').alt})),i));showDawn(0);
// WMA files are not included in the archive. Keep exact original words and source, without navigating or downloading. A verified MP3/Opus source can be attached as data-src.
function cueStatus(b,text){let el=b.nextElementSibling;el.textContent=text;el.hidden=!text;b.setAttribute('aria-expanded',String(Boolean(text)))}
document.querySelectorAll('#matins .sound-cue').forEach(b=>b.addEventListener('click',()=>{if(!b.dataset.src){let status=b.nextElementSibling;if(!status.hidden){cueStatus(b,'');return}cueStatus(b,'Formato WMA original. ');const a=document.createElement('a');a.href=canonicalAudio(b.dataset.legacyAudio);a.target='_blank';a.rel='noopener noreferrer';a.textContent='Consultar fonte ↗';status.append(a);return}if(activeCue===b&&!inlinePlayer.paused){inlinePlayer.pause();b.textContent='▷';return}if(activeCue&&activeCue!==b){activeCue.textContent='▷';cueStatus(activeCue,'')}activeCue=b;const playable=localMedia(b.dataset.src,'audio');if(inlinePlayer.getAttribute('src')!==playable)inlinePlayer.src=playable;inlinePlayer.play().then(()=>{b.textContent='Ⅱ';cueStatus(b,'')}).catch(()=>cueStatus(b,'Não foi possível reproduzir o áudio.'))}));inlinePlayer.addEventListener('ended',()=>{if(activeCue)activeCue.textContent='▷'});inlinePlayer.addEventListener('error',()=>{if(activeCue){activeCue.textContent='▷';cueStatus(activeCue,'Não foi possível reproduzir o áudio.')}});
