(() => {
  "use strict";
  const SUPABASE_URL = "https://ztyngkrthfwtguuoxrwg.supabase.co";
  const SUPABASE_KEY = "sb_publishable_RY24JDRa3RjxyO55TS8TxA_DGcLIdV1";
  const ANILIST_ENDPOINT = "https://graphql.anilist.co";
  const anilistImageCache = new Map();
  let lastAniListRequestAt = 0;
  const translations = {
    ja: {
      back:"トップへ戻る", loading:"作品データを読み込んでいます…", loadError:"作品データを読み込めませんでした。時間をおいて再読み込みしてください。",
      noData:"利用できる作品データがありません。", question:"質問", yes:"はい", no:"いいえ", unknown:"わからない",
      remaining:"候補", guess:"候補から選ぶ", guessed:"この作品ですか？", correct:"正解！", incorrect:"違います",
      restart:"もう一度遊ぶ", allCandidates:"候補作品", candidates:"件", moreCandidates:"さらに表示", noCandidate:"条件に合う作品がなくなりました。最初からやり直してください。",
      modeAkinator:"アニメアキネーター", modeReverse:"逆アニメアキネーター",
      akiLead:"アニメを1作品思い浮かべてください。作品の形式や公開時期について質問し、候補を絞り込みます。",
      revLead:"ゲームが選んだアニメを、自由な質問で推理してください。登録されている作品情報から回答します。",
      formatTV:"思い浮かべた作品はテレビアニメですか？", formatMOVIE:"思い浮かべた作品は劇場公開作品ですか？",
      formatOVA:"思い浮かべた作品はOVAですか？", formatSPECIAL:"思い浮かべた作品は特別番組・スペシャルですか？",
      decade:"思い浮かべた作品の初回公開・放送は{decade}ですか？", year:"思い浮かべた作品の初回公開・放送は{year}年ですか？",
      resultTitle:"候補作品", resultNote:"候補から作品を選んでください。該当作品がなければ「違います」で次の候補を表示します。",
      reversePrompt:"この作品について質問してください", ask:"質問する", selected:"今回の作品",
      answerYes:"はい", answerNo:"いいえ", answerUnknown:"登録情報からは判断できません",
      unsupported:"その質問に答えられる情報は、現在のデータベースにはありません。形式や公開年代について質問してください。",
      unknownYear:"公開・放送年が登録されていません", unknownEpisodes:"話数は登録されていません",
      yearQuestion:"公開・放送年は{year}年ですか？", decadeQuestion:"公開・放送時期は{decade}ですか？",
      formatQuestion:"この作品は{format}ですか？", episodesQuestion:"この作品は{n}話ですか？",
      hint:"現在の試作版は、登録済みの作品形式・公開年・話数に基づいて回答します。あらすじや制作会社など、未登録の情報には回答できません。",
      noYear:"公開年不明", titlePlaceholder:"例：この作品は2000年代ですか？", count:"質問数：{count}",
      sourceNotice:"作品データ：メディア芸術データベース（MADB）。作品情報は順次拡充中です。"
    },
    en: {
      back:"Back to home", loading:"Loading anime data…", loadError:"Could not load anime data. Please reload later.",
      noData:"No anime data is currently available.", question:"Question", yes:"Yes", no:"No", unknown:"Not sure",
      remaining:"Candidates", guess:"Choose from candidates", guessed:"Is this the anime?", correct:"Correct!", incorrect:"Not this one",
      restart:"Play again", allCandidates:"Candidate titles", candidates:"titles", moreCandidates:"Show more", noCandidate:"No titles match these answers. Please restart.",
      modeAkinator:"Anime Akinator", modeReverse:"Reverse Anime Akinator",
      akiLead:"Think of an anime. Answer questions about its format and release period to narrow down the candidates.",
      revLead:"The game has selected an anime. Identify it by asking questions. Answers are based on the available catalogue data.",
      formatTV:"Is your anime a TV series?", formatMOVIE:"Was your anime released as a theatrical film?",
      formatOVA:"Is your anime an OVA?", formatSPECIAL:"Is your anime a TV special?",
      decade:"Was your anime first released or broadcast in the {decade}?", year:"Was your anime first released or broadcast in {year}?",
      resultTitle:"Possible titles", resultNote:"Choose a title. If it is not correct, select “Not this one” to see another candidate.",
      reversePrompt:"Ask a question about this anime", ask:"Ask", selected:"Selected title",
      answerYes:"Yes", answerNo:"No", answerUnknown:"This cannot be determined from the available data",
      unsupported:"The current catalogue does not contain enough information to answer that. Try asking about its format or release period.",
      unknownYear:"Release year is not listed", unknownEpisodes:"Episode count is not listed",
      yearQuestion:"Was this anime released in {year}?", decadeQuestion:"Was this anime released in the {decade}?",
      formatQuestion:"Is this a {format}?", episodesQuestion:"Does this anime have {n} episodes?",
      hint:"This prototype answers using registered format, release year, and episode count. It cannot yet answer questions about synopsis, studios, or other missing data.",
      noYear:"Release year unknown", titlePlaceholder:"e.g. Was this anime released in the 2000s?", count:"Questions: {count}",
      sourceNotice:"Catalogue source: Media Arts Database (MADB). More anime information is being added."
    }
  };
  let lang = "ja";
  try { lang = localStorage.getItem("aniguess-language") || "ja"; } catch (_) {}
  if (!translations[lang]) lang = "ja";
  const t = (key, vars={}) => Object.entries(vars).reduce((s,[k,v])=>s.replaceAll("{"+k+"}",String(v)),translations[lang][key] || key);
  const $ = (id) => document.getElementById(id);
  document.querySelectorAll("[data-lang]").forEach(b=>{b.setAttribute("aria-pressed",String(b.dataset.lang===lang));b.addEventListener("click",()=>{try{localStorage.setItem("aniguess-language",b.dataset.lang)}catch(_){};location.reload();});});
  function setTheme(theme){const selected=theme==="dark"?"dark":"light";document.documentElement.dataset.theme=selected;const b=document.getElementById("theme-toggle");if(b){b.textContent=selected==="dark"?(lang==="ja"?"ライト":"Light"):(lang==="ja"?"ダーク":"Dark");b.setAttribute("aria-label",selected==="dark"?"Switch to light mode":"Switch to dark mode");}const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=selected==="dark"?"#121212":"#ffffff";try{localStorage.setItem("aniguess-theme",selected);}catch(_){}}
  let savedTheme;try{savedTheme=localStorage.getItem("aniguess-theme");}catch(_){}if(!savedTheme)savedTheme=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";setTheme(savedTheme);document.getElementById("theme-toggle")?.addEventListener("click",()=>setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));
  document.documentElement.lang = lang;
  const mode = document.body.dataset.mode;
  const isReverse = mode === "reverse";
  $("back-link").textContent = t("back");
  $("page-title").textContent = t(isReverse?"modeReverse":"modeAkinator");
  $("page-lead").textContent = t(isReverse?"revLead":"akiLead");
  $("game-panel").innerHTML = '<p class="message" id="status" role="status" aria-live="polite">'+t("loading")+'</p>';
  $("game-panel").classList.add("chat-shell");
  const chatHeader=(subtitle)=>'<div class="chat-topbar"><div class="chat-avatar">A</div><div class="chat-topbar-copy"><div class="chat-topbar-title">AniGuess</div><div class="chat-topbar-subtitle">'+subtitle+'</div></div><span class="chat-count">●</span></div>';
  const botMessage=(html)=>'<div class="chat-row bot"><div class="chat-mini-avatar">A</div><div class="chat-bubble">'+html+'</div></div>';
  const userMessage=(html)=>'<div class="chat-row user"><div class="chat-bubble">'+html+'</div></div>';
  const chatProgress=(label,count,total)=>'<div class="chat-progress"><span>'+label+' '+count+'</span><div class="chat-progress-track"><div class="chat-progress-fill" style="width:'+Math.max(4,Math.min(100,count/Math.max(1,total)*100))+'%"></div></div><span>'+count+'/'+total+'</span></div>';
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const formatNames = {TV:lang==="ja"?"テレビアニメ":"TV anime",MOVIE:lang==="ja"?"劇場版":"movie",OVA:"OVA",SPECIAL:lang==="ja"?"スペシャル":"special",OTHER:lang==="ja"?"その他":"other"};
  function yearOf(w){const m=String(w.start_date||"").match(/^(\d{4})/);return m?Number(m[1]):null;}
  function decadeOf(y){return Math.floor(y/10)*10;}
  function meta(w){const y=yearOf(w);return [formatNames[w.format]||w.format||"—",y?y+(lang==="ja"?"年":"") : t("noYear")].join(" / ");}
  function normalizeTitle(value){return String(value||"").normalize("NFKC").toLocaleLowerCase().replace(/[\s　・:：!！?？'’"「」『』（）()【】,.，．ー-]/g,"");}
  async function findAniListCover(title){
    const key=normalizeTitle(title);
    if(!key)return null;
    if(anilistImageCache.has(key))return anilistImageCache.get(key);
    const wait=Math.max(0,2200-(Date.now()-lastAniListRequestAt));
    if(wait)await new Promise(resolve=>setTimeout(resolve,wait));
    lastAniListRequestAt=Date.now();
    const query="query ($search: String) { Page(page: 1, perPage: 10) { media(search: $search, type: ANIME, isAdult: false) { title { romaji english native } synonyms coverImage { extraLarge large } } } }";
    const response=await fetch(ANILIST_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify({query,variables:{search:title}})});
    if(response.status===429)throw new Error("AniList rate limit");
    if(!response.ok){anilistImageCache.set(key,null);return null;}
    const payload=await response.json();
    const items=payload?.data?.Page?.media||[];
    const match=items.find(item=>[item.title?.native,item.title?.romaji,item.title?.english,...(item.synonyms||[])].some(name=>normalizeTitle(name)===key));
    const url=match?.coverImage?.extraLarge||match?.coverImage?.large||null;
    anilistImageCache.set(key,url);
    return url;
  }
  async function renderAniListCover(containerId,title){
    const box=$(containerId);
    if(!box)return;
    box.textContent=t("loadingImage");
    try{
      const url=await findAniListCover(title);
      box.replaceChildren();
      if(!url){box.textContent=t("noImage");return;}
      const img=document.createElement("img");
      img.src=url;img.alt=title;img.loading="lazy";img.referrerPolicy="no-referrer";
      box.appendChild(img);
    }catch(_){box.textContent=t("noImage");}
  }
  async function loadWorks(){
    const url=SUPABASE_URL+"/rest/v1/anime_works?select=id,title_ja,title_en,title_romaji,title_native,synonyms,format,status,season,season_year,start_date,end_date,episodes,duration_minutes,synopsis,country_of_origin,is_japanese_origin,official_site_url,anime_work_genres(genre:anime_genres(name_ja,name_en,category)),anime_work_studios(studio:anime_studios(name)),anime_work_characters(character:anime_characters(name_ja,name_en))&content_review_status=neq.excluded&order=title_ja.asc&limit=1000";
    const r=await fetch(url,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY}});
    if(!r.ok) throw new Error("HTTP "+r.status);
    const rows=await r.json();
    return rows.filter(w=>w.title_ja && w.title_ja.trim());
  }
  function showError(message){$("game-panel").innerHTML='<p class="message" role="alert">'+esc(message)+'</p><button class="action secondary" id="retry">'+(lang==="ja"?"再読み込み":"Reload")+'</button>';$("retry").onclick=()=>location.reload();}
  function renderAkinator(works){
    let candidates=[...works],asked=new Set(),questionCount=0,chatHistory=[],recentFamilies=[];
    const featureList=(pool)=>{
      const features=[];
      const add=(id,family,text,test)=>{
        if(asked.has(id))return;
        let yes=0,no=0;
        for(const w of pool){const v=test(w);if(v===true)yes++;else if(v===false)no++;}
        if(yes&&no)features.push({id,family,text,test,yes,no});
      };
      for(const f of ["TV","MOVIE","OVA","SPECIAL","ONA","OTHER"]){
        const label=formatNames[f]||f;
        add("format:"+f,"format",lang==="ja"?"作品形式は"+label+"ですか？":"Is the format "+label+"?",w=>w.format? w.format===f:null);
      }
      const years=[...new Set(pool.map(yearOf).filter(Boolean))].sort((a,b)=>a-b);
      for(const year of years)add("year:"+year,"release",t("year",{year}),w=>yearOf(w)===null?null:yearOf(w)===year);
      const decades=[...new Set(years.map(decadeOf))].sort((a,b)=>a-b);
      for(const d of decades)add("decade:"+d,"release",t("decade",{decade:d+"s"}),w=>{const y=yearOf(w);return y===null?null:decadeOf(y)===d;});
      const statuses=[...new Set(pool.map(w=>w.status).filter(Boolean))];
      for(const status of statuses)add("status:"+status,"release",lang==="ja"?"作品の公開・放送状態は「"+status+"」ですか？":"Is its release status "+status+"?",w=>w.status? w.status===status:null);
      const seasons=[...new Set(pool.map(w=>w.season).filter(Boolean))];
      for(const season of seasons)add("season:"+season,"release",lang==="ja"?"初回放送・公開時期は"+season+"ですか？":"Did it first air/release in "+season+"?",w=>w.season?w.season===season:null);
      const seasonYears=[...new Set(pool.map(w=>w.season_year).filter(Number.isFinite))];
      for(const year of seasonYears)add("seasonyear:"+year,"release",lang==="ja"?"初回放送・公開シーズンは"+year+"年ですか？":"Is its season year "+year+"?",w=>Number.isFinite(w.season_year)?w.season_year===year:null);
      const episodeBands=[{id:"1",label:lang==="ja"?"1話構成":"a single episode",test:n=>n===1},{id:"short",label:lang==="ja"?"2〜13話":"2–13 episodes",test:n=>n>=2&&n<=13},{id:"standard",label:lang==="ja"?"14〜26話":"14–26 episodes",test:n=>n>=14&&n<=26},{id:"long",label:lang==="ja"?"27〜52話":"27–52 episodes",test:n=>n>=27&&n<=52},{id:"verylong",label:lang==="ja"?"53話以上":"53+ episodes",test:n=>n>=53}];
      for(const band of episodeBands)add("episodes:"+band.id,"length",lang==="ja"?"話数は"+band.label+"ですか？":"Does it have "+band.label+"?",w=>Number.isFinite(w.episodes)?band.test(w.episodes):null);
      const durationBands=[{id:"short",label:lang==="ja"?"15分未満":"under 15 minutes",test:n=>n<15},{id:"tv",label:lang==="ja"?"15〜24分":"15–24 minutes",test:n=>n>=15&&n<=24},{id:"medium",label:lang==="ja"?"25〜45分":"25–45 minutes",test:n=>n>=25&&n<=45},{id:"long",label:lang==="ja"?"46分以上":"46+ minutes",test:n=>n>=46}];
      for(const band of durationBands)add("duration:"+band.id,"length",lang==="ja"?"1話あたりの長さは"+band.label+"ですか？":"Is its runtime "+band.label+"?",w=>Number.isFinite(w.duration_minutes)?band.test(w.duration_minutes):null);
      add("origin:japanese","origin",lang==="ja"?"日本で制作されたアニメですか？":"Was it produced in Japan?",w=>typeof w.is_japanese_origin==="boolean"?w.is_japanese_origin:null);
      const countries=[...new Set(pool.map(w=>w.country_of_origin).filter(Boolean))];
      for(const country of countries)add("country:"+country,"origin",lang==="ja"?"主な制作国は"+country+"ですか？":"Is its country of origin "+country+"?",w=>w.country_of_origin?w.country_of_origin===country:null);
      const genres=[...new Set(pool.flatMap(w=>(w.anime_work_genres||[]).map(x=>x.genre?.name_ja||x.genre?.name_en).filter(Boolean)))];
      for(const genre of genres)add("genre:"+genre,"genre",lang==="ja"?"ジャンルに「"+genre+"」が含まれますか？":"Does it include the genre "+genre+"?",w=>(w.anime_work_genres||[]).some(x=>(x.genre?.name_ja||x.genre?.name_en)===genre));
      const studios=[...new Set(pool.flatMap(w=>(w.anime_work_studios||[]).map(x=>x.studio?.name).filter(Boolean)))];
      for(const studio of studios)add("studio:"+studio,"production",lang==="ja"?"制作会社に「"+studio+"」が含まれますか？":"Was it produced by "+studio+"?",w=>(w.anime_work_studios||[]).some(x=>x.studio?.name===studio));
      const characters=[...new Set(pool.flatMap(w=>(w.anime_work_characters||[]).map(x=>x.character?.name_ja||x.character?.name_en).filter(Boolean)))];
      for(const character of characters)add("character:"+character,"cast",lang==="ja"?"「"+character+"」というキャラクターが登場しますか？":"Does it feature the character "+character+"?",w=>(w.anime_work_characters||[]).some(x=>(x.character?.name_ja||x.character?.name_en)===character));
      return features.filter(f=>{
        if(f.family==="release"){
          if(f.id.startsWith("year:")&&asked.has("decade:"+decadeOf(Number(f.id.slice(5)))))return false;
          if(f.id.startsWith("decade:")&&[...asked].some(id=>id.startsWith("year:")&&decadeOf(Number(id.slice(5)))===Number(f.id.slice(7))))return false;
          if(f.id.startsWith("seasonyear:")&&asked.has("year:"+Number(f.id.slice(11))))return false;
        }
        return true;
      });
    };
    function chooseQuestion(options){
      // Prefer questions that split the remaining candidates well, but randomize among similarly useful choices.
      const ranked=options.map(q=>{
        const known=q.yes+q.no;
        const balance=known?1-Math.abs(q.yes-q.no)/known:0;
        const unknownPenalty=(candidates.length-known)/Math.max(1,candidates.length);
        const recentCount=recentFamilies.slice(-4).filter(f=>f===q.family).length;
        const immediateRepeat=recentFamilies.at(-1)===q.family?0.22:0;
        const repetitionPenalty=Math.min(0.42,recentCount*0.11+immediateRepeat);
        return {...q,score:balance-unknownPenalty*0.3-repetitionPenalty};
      }).sort((a,b)=>b.score-a.score);
      if(!ranked.length)return null;
      const best=ranked[0].score;
      const shortlist=ranked.filter(q=>q.score>=best-0.16).slice(0,Math.min(5,ranked.length));
      return shortlist[Math.floor(Math.random()*shortlist.length)];
    }
    function render(){
      const count=candidates.length;
      if(!count){$("game-panel").innerHTML=chatHeader(t("modeAkinator"))+'<div class="chat-stream">'+botMessage(t("noCandidate"))+'</div><div class="chat-controls"><button class="action" id="restart">'+t("restart")+'</button></div>';$("restart").onclick=()=>location.reload();return;}
      if(count<=6){renderGuesses();return;}
      const q=chooseQuestion(featureList(candidates));
      if(!q){renderGuesses();return;}
      asked.add(q.id);recentFamilies.push(q.family);questionCount++;chatHistory.push({role:"bot",text:q.text});
      $("game-panel").innerHTML=chatHeader(t("modeAkinator"))+'<div class="chat-stream">'+chatProgress(t("question"),questionCount,12)+chatHistory.map(m=>m.role==="user"?userMessage(esc(m.text)):botMessage(esc(m.text))).join("")+'</div><div class="chat-controls"><div class="chat-answer-list"><button class="action" id="yes">'+t("yes")+'</button><button class="action secondary" id="no">'+t("no")+'</button><button class="action secondary" id="unknown">'+t("unknown")+'</button></div><p class="chat-hint">'+t("sourceNotice")+'</p></div>';
      $("yes").onclick=()=>{chatHistory.push({role:"user",text:t("yes")});candidates=candidates.filter(w=>q.test(w)!==false);render();};
      $("no").onclick=()=>{chatHistory.push({role:"user",text:t("no")});candidates=candidates.filter(w=>q.test(w)!==true);render();};
      $("unknown").onclick=()=>{chatHistory.push({role:"user",text:t("unknown")});render();};
    }
    function renderGuesses(offset=0){
      const list=[...candidates].sort((a,b)=>a.title_ja.localeCompare(b.title_ja,"ja")).slice(offset,offset+24);
      $("game-panel").innerHTML=chatHeader(t("resultTitle"))+'<div class="chat-stream">'+chatProgress(t("count",{count:questionCount}),questionCount,12)+botMessage(t("resultNote"))+'<div class="chat-candidates" id="candidate-list"></div><div class="chat-result-actions" id="candidate-actions"></div></div>';
      const wrap=$("candidate-list");
      list.forEach(w=>{const b=document.createElement("button");b.className="candidate";b.innerHTML='<strong>'+esc(w.title_ja)+'</strong><small>'+esc(meta(w))+'</small>';b.onclick=()=>confirmGuess(w);wrap.appendChild(b);});
      const actions=$("candidate-actions");
      if(offset+24<candidates.length){const more=document.createElement("button");more.className="action secondary";more.textContent=t("moreCandidates");more.onclick=()=>renderGuesses(offset+24);actions.appendChild(more);}
      const restart=document.createElement("button");restart.className="action secondary";restart.textContent=t("restart");restart.onclick=()=>location.reload();actions.appendChild(restart);
    }
    function confirmGuess(w){
      $("game-panel").innerHTML=chatHeader(t("modeAkinator"))+'<div class="chat-stream">'+botMessage(t("guessed"))+userMessage('<strong>'+esc(w.title_ja)+'</strong><span class="chat-meta">'+esc(meta(w))+'</span>')+'<div class="candidate-image chat-image" id="candidate-image"></div></div><div class="chat-controls"><div class="chat-answer-list"><button class="action" id="correct">'+t("correct")+'</button><button class="action secondary" id="wrong">'+t("incorrect")+'</button></div></div>';
      renderAniListCover("candidate-image",w.title_ja);
      $("correct").onclick=()=>{$("game-panel").innerHTML=chatHeader(t("modeAkinator"))+'<div class="chat-stream">'+botMessage(t("correct"))+'</div><div class="chat-controls"><button class="action" id="again">'+t("restart")+'</button></div>';$("again").onclick=()=>location.reload();};
      $("wrong").onclick=()=>{candidates=candidates.filter(x=>x.id!==w.id);renderGuesses();};
    }
    render();
  }
  function renderReverse(works){
    const target=works[Math.floor(Math.random()*works.length)];
    let questionCount=0;
    $("game-panel").innerHTML=chatHeader(t("modeReverse"))+'<div class="chat-stream" id="chat-stream">'+botMessage(t("reversePrompt"))+'</div><div class="chat-controls"><form class="chat-composer" id="ask-form"><input id="ask-input" type="text" maxlength="180" required placeholder="'+esc(t("titlePlaceholder"))+'"><button class="action" type="submit">'+t("ask")+'</button></form><div class="chat-tools"><button class="action secondary" id="give-up">'+(lang==="ja"?"答えを見る":"Reveal answer")+'</button><button class="action secondary" id="restart">'+t("restart")+'</button></div><p class="chat-hint">'+t("hint")+'</p></div>';
    $("ask-form").addEventListener("submit",e=>{
      e.preventDefault();const q=$("ask-input").value.trim();if(!q)return;
      const result=answerQuestion(target,q);
      questionCount++;
      const stream=$("chat-stream");const user=document.createElement("div");user.className="chat-row user";const userBubble=document.createElement("div");userBubble.className="chat-bubble";userBubble.textContent=q;user.appendChild(userBubble);const bot=document.createElement("div");bot.className="chat-row bot";const avatar=document.createElement("div");avatar.className="chat-mini-avatar";avatar.textContent="A";const bubble=document.createElement("div");bubble.className="chat-bubble";bubble.textContent=result;bot.append(avatar,bubble);stream.append(user,bot);stream.scrollTop=stream.scrollHeight;$("ask-input").value="";$("ask-input").focus();
    });
    $("give-up").onclick=()=>{$("game-panel").innerHTML=chatHeader(t("modeReverse"))+'<div class="chat-stream">'+botMessage(lang==="ja"?"正解はこちらです。":"Here is the answer.")+userMessage('<strong>'+esc(target.title_ja)+'</strong><span class="chat-meta">'+esc(meta(target))+'</span>')+'<div class="candidate-image chat-image" id="reverse-image"></div></div><div class="chat-controls"><button class="action" id="again">'+t("restart")+'</button></div>';renderAniListCover("reverse-image",target.title_ja);$("again").onclick=()=>location.reload();};
    $("restart").onclick=()=>location.reload();
  }
  function answerQuestion(w,q){
    const s=q.toLowerCase(),y=yearOf(w);
    const answer=(v)=>v===true?t("answerYes"):v===false?t("answerNo"):t("answerUnknown");
    const formats=[["TV",/テレビ|tv|tvアニメ|放送作品|tv series/],["MOVIE",/劇場|映画|movie|theatrical|film/],["OVA",/ova|オリジナルビデオ/],["SPECIAL",/スペシャル|特別番組|special/]];
    for(const [f,re] of formats)if(re.test(s))return answer(w.format?w.format===f:null);
    const decadeMatch=s.match(/(19|20)\d0年代|(19|20)\d{2}年代/);
    if(decadeMatch){const d=Number(decadeMatch[0].match(/\d{4}/)?.[0]||decadeMatch[0].match(/\d{3}/)?.[0]);const decade=decadeMatch[0].includes("年代")?Math.floor(d/10)*10:d;return y===null?t("answerUnknown"):answer(decadeOf(y)===decade);}
    const yearMatch=s.match(/(19|20)\d{2}年/);
    if(yearMatch)return y===null?t("answerUnknown"):answer(y===Number(yearMatch[0].slice(0,4)));
    const episodeMatch=s.match(/(\d+)話/);
    if(episodeMatch)return w.episodes==null?t("answerUnknown"):answer(w.episodes===Number(episodeMatch[1]));
    if(/何年|いつ.*公開|いつ.*放送|公開年|放送年/.test(s))return y===null?t("unknownYear"):(lang==="ja"?y+"年":String(y));
    if(/何話|話数|エピソード数/.test(s))return w.episodes==null?t("unknownEpisodes"):(lang==="ja"?w.episodes+"話":w.episodes+" episodes");
    return t("unsupported");
  }
  loadWorks().then(works=>{
    if(!works.length)throw new Error("empty");
    if(isReverse)renderReverse(works);else renderAkinator(works);
  }).catch(()=>showError(t("loadError")));
})();