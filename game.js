(() => {
  "use strict";
  const SUPABASE_URL = "https://ztyngkrthfwtguuoxrwg.supabase.co";
  const SUPABASE_KEY = "sb_publishable_RY24JDRa3RjxyO55TS8TxA_DGcLIdV1";
  const translations = {
    ja: {
      back:"トップへ戻る", loading:"作品データを読み込んでいます…", loadError:"作品データを読み込めませんでした。時間をおいて再読み込みしてください。",
      noData:"利用できる作品データがありません。", question:"質問", yes:"はい", no:"いいえ", probablyYes:"たぶんそう", probablyNo:"たぶん違う", unknown:"わからない",
      remaining:"候補", guess:"候補から選ぶ", guessed:"この作品ですか？", correct:"正解！", incorrect:"違います",
      restart:"もう一度遊ぶ", allCandidates:"候補作品", candidates:"件", moreCandidates:"さらに表示", noCandidate:"条件に合う作品がなくなりました。最初からやり直してください。",
      modeAkinator:"アニメアキネーター", modeReverse:"逆アニメアキネーター",
      akiLead:"アニメを1作品思い浮かべてください。作品の形式や公開時期について質問し、候補を絞り込みます。",
      revLead:"ゲームが選んだアニメを、自由な質問で推理してください。登録されている作品情報から回答します。",
      formatTV:"思い浮かべた作品はテレビアニメですか？", formatMOVIE:"思い浮かべた作品は劇場公開作品ですか？",
      formatOVA:"思い浮かべた作品はOVAですか？", formatSPECIAL:"思い浮かべた作品は特別番組・スペシャルですか？",
      decade:"思い浮かべた作品の初回公開・放送は{decade}ですか？", year:"思い浮かべた作品の初回公開・放送は{year}年ですか？",
      yearAfter:"{year}年以降に公開・放送された作品ですか？", yearBefore:"{year}年以前に公開・放送された作品ですか？", yearRange:"{from}年から{to}年の間に公開・放送された作品ですか？",
      episodesAtMost:"全{n}話以下の作品ですか？", episodesAtLeast:"全{n}話以上の作品ですか？",
      directorQuestion:"監督は「{value}」ですか？", voiceActorQuestion:"出演声優に「{value}」がいますか？", characterQuestion:"「{value}」というキャラクターが登場しますか？",
      questionLimit:"20問に達しました。残った候補から作品を選んでください。", reverseQuestionLimit:"20問に達しました。答えを確認するか、ゲームを終了してください。", guessLimit:"3回推測しましたが、正解にたどり着けませんでした。",
      resultTitle:"候補作品", resultNote:"候補から作品を選んでください。該当作品がなければ「違います」で次の候補を表示します。",
      reversePrompt:"この作品について質問してください", ask:"質問する", selected:"今回の作品",
      answerYes:"はい", answerNo:"いいえ", answerUnknown:"登録情報からは判断できません",
      unsupported:"その質問に答えられる情報は、現在のデータベースにはありません。形式や公開年代について質問してください。",
      unknownYear:"公開・放送年が登録されていません", unknownEpisodes:"話数は登録されていません",
      yearQuestion:"公開・放送年は{year}年ですか？", decadeQuestion:"公開・放送時期は{decade}ですか？",
      formatQuestion:"この作品は{format}ですか？", episodesQuestion:"この作品は{n}話ですか？",
      hint:"登録済みの公開時期・作品形式・制作会社・スタッフ・声優・登場人物の情報から回答します。未登録の情報は推測しません。",
      noYear:"公開年不明", titlePlaceholder:"例：2010年以降の作品ですか？", count:"質問数：{count}",
      sourceNotice:"作品データ：メディア芸術データベース（MADB）。作品情報は順次拡充中です。"
    },
    en: {
      back:"Back to home", loading:"Loading anime data…", loadError:"Could not load anime data. Please reload later.",
      noData:"No anime data is currently available.", question:"Question", yes:"Yes", no:"No", probablyYes:"Probably", probablyNo:"Probably not", unknown:"Not sure",
      remaining:"Candidates", guess:"Choose from candidates", guessed:"Is this the anime?", correct:"Correct!", incorrect:"Not this one",
      restart:"Play again", allCandidates:"Candidate titles", candidates:"titles", moreCandidates:"Show more", noCandidate:"No titles match these answers. Please restart.",
      modeAkinator:"Anime Akinator", modeReverse:"Reverse Anime Akinator",
      akiLead:"Think of an anime. Answer questions about its format and release period to narrow down the candidates.",
      revLead:"The game has selected an anime. Identify it by asking questions. Answers are based on the available catalogue data.",
      formatTV:"Is your anime a TV series?", formatMOVIE:"Was your anime released as a theatrical film?",
      formatOVA:"Is your anime an OVA?", formatSPECIAL:"Is your anime a TV special?",
      decade:"Was your anime first released or broadcast in the {decade}?", year:"Was your anime first released or broadcast in {year}?",
      yearAfter:"Was it first released in or after {year}?", yearBefore:"Was it first released in or before {year}?", yearRange:"Was it first released between {from} and {to}?",
      episodesAtMost:"Does it have {n} episodes or fewer?", episodesAtLeast:"Does it have {n} episodes or more?",
      directorQuestion:"Was it directed by {value}?", voiceActorQuestion:"Does its voice cast include {value}?", characterQuestion:"Does it feature a character named {value}?",
      questionLimit:"You have reached 20 questions. Choose from the remaining candidates.", reverseQuestionLimit:"You have reached 20 questions. You can reveal the answer or end the game.", guessLimit:"You used all three guesses without finding the answer.",
      resultTitle:"Possible titles", resultNote:"Choose a title. If it is not correct, select “Not this one” to see another candidate.",
      reversePrompt:"Ask a question about this anime", ask:"Ask", selected:"Selected title",
      answerYes:"Yes", answerNo:"No", answerUnknown:"This cannot be determined from the available data",
      unsupported:"The current catalogue does not contain enough information to answer that. Try asking about its format or release period.",
      unknownYear:"Release year is not listed", unknownEpisodes:"Episode count is not listed",
      yearQuestion:"Was this anime released in {year}?", decadeQuestion:"Was this anime released in the {decade}?",
      formatQuestion:"Is this a {format}?", episodesQuestion:"Does this anime have {n} episodes?",
      hint:"Answers use registered release dates, format, studios, staff, voice cast, and characters. Missing information is not guessed.",
      noYear:"Release year unknown", titlePlaceholder:"e.g. Was this anime released in or after 2010?", count:"Questions: {count}",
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
  const chatProgress=(label,count,total=20)=>'<div class="chat-progress"><span>'+label+' '+count+'</span><div class="chat-progress-track"><div class="chat-progress-fill" style="width:'+Math.max(4,Math.min(100,count/Math.max(1,total)*100))+'%"></div></div><span>'+count+'</span></div>';
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const formatNames = {TV:lang==="ja"?"テレビアニメ":"TV anime",MOVIE:lang==="ja"?"劇場版":"movie",OVA:"OVA",SPECIAL:lang==="ja"?"スペシャル":"special",OTHER:lang==="ja"?"その他":"other"};
  function yearOf(w){const m=String(w.start_date||"").match(/^(\d{4})/);return m?Number(m[1]):null;}
  function decadeOf(y){return Math.floor(y/10)*10;}
  function titleOf(w){return lang==="en"?(w.title_en||w.title_romaji||w.title_native||w.title_ja||""):(w.title_ja||w.title_native||w.title_romaji||"");}
  function meta(w){const y=yearOf(w);return [formatNames[w.format]||w.format||"—",y?y+(lang==="ja"?"年":"") : t("noYear")].join(" / ");}
  function toHiragana(value){return String(value||"").replace(/[ァ-ヶ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-0x60));}
  function toKatakana(value){return String(value||"").replace(/[ぁ-ゖ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+0x60));}
  function normalizeTitle(value){return toHiragana(String(value||"").normalize("NFKC").toLocaleLowerCase()).replace(/[\s　・:：!！?？'’"「」『』（）()【】,.，．ー-]/g,"");}
  function normalizeQuestion(value){
    let s=toHiragana(String(value||"").normalize("NFKC").toLocaleLowerCase());
    const aliases=[
      [/てれびあにめ|てれびばんぐみ|tvしりーず/g,"tv"],
      [/げきじょうばん|えいがさくひん|えいが|しねま/g,"movie"],
      [/おりじなるびでお|おぶいえー/g,"ova"],
      [/とくべつばんぐみ|とくべつへん/g,"special"],
      [/こうかいねん|ほうそうねん|はつこうかいねん|はつほうそうねん/g,"ねん"],
      [/なんねんにこうかい|なんねんにほうそう|いつこうかい|いつほうそう/g,"なんねん"],
      [/なんわある|ぜんなんわ|えぴそーどすう|はなしすう/g,"わすう"],
      [/いつから|いつごろ|なんじき|なんねんだい/g,"こうかいじき"],
      [/つくったのは|せいさくしたのは|せいさくもと/g,"せいさくがいしゃ"],
      [/でているせいゆう|こえのひと|きゃすと/g,"せいゆう"],
      [/せいさくすたじお|あにめーしょんすたじお|つくったかいしゃ|つくっているかいしゃ/g,"せいさくがいしゃ"],
      [/こえのしゅつえん|こえをあてている|こえをたんとう|せいゆう/g,"voiceactor"],
      [/せいさくがいしゃ|せいさくすたじお|あにめーしょんすたじお|つくったかいしゃ|つくっているかいしゃ/g,"studio"],
      [/じゃんる/g,"genre"],
      [/とうじょうするひと|でてくるきゃらくたー|きゃらくたー|とうじょうじんぶつ/g,"character"],
      [/せいさくこく|げんさんこく|どこのくに/g,"countryoforigin"],
      [/にほんでせいさく|にほんせいさく|にほんのさくひん/g,"producedinjapan"],
      [/はるあにめ/g,"springanime"],
      [/なつあにめ/g,"summeranime"],
      [/あきあにめ/g,"autumnanime"],
      [/ふゆあにめ/g,"winteranime"]
    ];
    for(const [pattern,replacement] of aliases)s=s.replace(pattern,replacement);
    return s.replace(/[\s　・:：!！?？'’"「」『』（）()【】,.，．]/g,"");
  }
  async function loadWorks(){
    const url=SUPABASE_URL+"/rest/v1/anime_works?select=id,title_ja,title_en,title_romaji,title_native,synonyms,format,status,season,season_year,start_date,end_date,episodes,duration_minutes,synopsis,country_of_origin,is_japanese_origin,official_site_url,source_payload,anime_work_genres(genre:anime_genres(name_ja,name_en,category)),anime_work_studios(studio:anime_studios(name)),anime_work_characters(character:anime_characters(name_ja,name_en))&content_review_status=neq.excluded&order=title_ja.asc&limit=1000";
    const r=await fetch(url,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY}});
    if(!r.ok) throw new Error("HTTP "+r.status);
    const rows=await r.json();
    return rows.filter(w=>w.title_ja && w.title_ja.trim());
  }
  function showError(message){$("game-panel").innerHTML='<p class="message" role="alert">'+esc(message)+'</p><button class="action secondary" id="retry">'+(lang==="ja"?"再読み込み":"Reload")+'</button>';$("retry").onclick=()=>location.reload();}
  function renderAkinator(works){
    const allWorks=[...works];
    let candidates=[...allWorks],asked=new Set(),askedDomains=new Set(),questionCount=0,informativeAnswerCount=0,guessCount=0,chatHistory=[];
    const candidateScores=new Map(allWorks.map(w=>[w.id,0]));
    // A high posterior is not sufficient when the leading title has little
    // directly verified metadata behind the answers.
    const knownEvidenceCounts=new Map(allWorks.map(w=>[w.id,0]));
    const evidenceFamilies=new Map(allWorks.map(w=>[w.id,new Set()]));
    const staffFamilyIds=new Set(["director","music","series-composition","character-design","original-work","art-direction","screenplay","animation-direction","producer","series-director","editing","art-design","storyboard"]);
    const evidenceDomain=family=>family==="original-work"?"source-material":staffFamilyIds.has(family)?"staff":family==="genre-category:theme"?"theme":family.startsWith("genre-category:")?"genre":family;
    const featureList=(pool)=>{
      const features=[];
      const add=(id,family,text,test)=>{
        if(asked.has(id))return;
        let yes=0,no=0,yesWeight=0,noWeight=0,unknownWeight=0;
        for(const w of pool){
          const v=test(w),weight=Math.exp(Math.max(-20,Math.min(0,candidateScores.get(w.id)||0)));
          if(v===true){yes++;yesWeight+=weight;}
          else if(v===false){no++;noWeight+=weight;}
          else unknownWeight+=weight;
        }
        if(yes&&no)features.push({id,family,text,test,yes,no,yesWeight,noWeight,unknownWeight});
      };
      for(const f of ["TV","MOVIE","OVA","SPECIAL","ONA","OTHER"]){
        const label=formatNames[f]||f;
        add("format:"+f,"format",lang==="ja"?"作品形式は"+label+"ですか？":"Is the format "+label+"?",w=>w.format?w.format===f:null);
      }
      // Release period: ask one broad median split, never a list of exact-year questions.
      // This avoids repeatedly asking near-identical questions as the candidate pool changes.
      const years=[...new Set(pool.map(yearOf).filter(Boolean))].sort((a,b)=>a-b);
      if(years.length>=4){
        const middle=years[Math.floor((years.length-1)/2)];
        const threshold=Math.round(middle/5)*5;
        const splitId="release-split:"+threshold;
        const alreadyAsked=[...asked].some(id=>id.startsWith("release-split:"));
        if(!alreadyAsked){
          const older=pool.filter(w=>yearOf(w)!==null&&yearOf(w)<threshold).length;
          const newer=pool.filter(w=>yearOf(w)!==null&&yearOf(w)>=threshold).length;
          if(older&&newer){
            const askAfter=older>=newer;
            add(splitId,"release-period",askAfter?t("yearAfter",{year:threshold}):t("yearBefore",{year:threshold}),w=>yearOf(w)===null?null:(askAfter?yearOf(w)>=threshold:yearOf(w)<=threshold));
          }
        }
      }
      const episodeValues=pool.map(w=>Number(w.episodes)).filter(n=>Number.isFinite(n)&&n>0).sort((a,b)=>a-b);
      const episodeThresholds=[...new Set([0.25,0.5,0.75].map(p=>episodeValues[Math.min(episodeValues.length-1,Math.floor((episodeValues.length-1)*p))]).filter(Boolean))];
      for(const threshold of episodeThresholds){
        add("episodes-at-most:"+threshold,"work-length",t("episodesAtMost",{n:threshold}),w=>w.episodes==null?null:Number(w.episodes)<=threshold);
        add("episodes-at-least:"+threshold,"work-length",t("episodesAtLeast",{n:threshold}),w=>w.episodes==null?null:Number(w.episodes)>=threshold);
      }
      const episodeBands=[{id:"single",label:lang==="ja"?"1話構成":"a single episode",test:n=>n===1},{id:"short",label:lang==="ja"?"2〜13話":"2–13 episodes",test:n=>n>=2&&n<=13},{id:"standard",label:lang==="ja"?"14〜26話":"14–26 episodes",test:n=>n>=14&&n<=26},{id:"long",label:lang==="ja"?"27〜52話":"27–52 episodes",test:n=>n>=27&&n<=52},{id:"verylong",label:lang==="ja"?"53話以上":"53+ episodes",test:n=>n>=53}];
      for(const band of episodeBands)add("episode-band:"+band.id,"work-length",lang==="ja"?"話数は"+band.label+"ですか？":"Does it have "+band.label+"?",w=>Number.isFinite(w.episodes)?band.test(w.episodes):null);
      const durationBands=[{id:"short",label:lang==="ja"?"15分未満":"under 15 minutes",test:n=>n<15},{id:"tv",label:lang==="ja"?"15〜24分":"15–24 minutes",test:n=>n>=15&&n<=24},{id:"medium",label:lang==="ja"?"25〜45分":"25–45 minutes",test:n=>n>=25&&n<=45},{id:"long",label:lang==="ja"?"46分以上":"46+ minutes",test:n=>n>=46}];
      for(const band of durationBands)add("duration:"+band.id,"work-length",lang==="ja"?"1話あたりの長さは"+band.label+"ですか？":"Is its runtime "+band.label+"?",w=>Number.isFinite(w.duration_minutes)?band.test(w.duration_minutes):null);
      const statuses=[...new Set(pool.map(w=>w.status).filter(Boolean))];
      for(const status of statuses)add("status:"+status,"release-period",lang==="ja"?"公開・放送状態は「"+status+"」ですか？":"Is its release status "+status+"?",w=>w.status?w.status===status:null);
      const seasons=[...new Set(pool.map(w=>w.season).filter(Boolean))];
      const seasonLabels={WINTER:lang==="ja"?"冬":"Winter",SPRING:lang==="ja"?"春":"Spring",SUMMER:lang==="ja"?"夏":"Summer",FALL:lang==="ja"?"秋":"Fall"};
      for(const season of seasons){const label=seasonLabels[season]||season;add("season:"+season,"release-period",lang==="ja"?"初回公開・放送時期は"+label+"ですか？":"Did it first air/release in "+label+"?",w=>w.season?w.season===season:null);}
      const originValues=[...new Set(pool.map(w=>w.is_japanese_origin).filter(v=>typeof v==="boolean"))];
      if(originValues.length>1)add("origin:japanese","origin-country",lang==="ja"?"日本で制作されたアニメですか？":"Was it produced in Japan?",w=>typeof w.is_japanese_origin==="boolean"?w.is_japanese_origin:null);
      const countries=[...new Set(pool.map(w=>w.country_of_origin).filter(Boolean))];
      for(const country of countries)add("country:"+country,"origin-country",lang==="ja"?"主な制作国は"+country+"ですか？":"Is its country of origin "+country+"?",w=>w.country_of_origin?w.country_of_origin===country:null);
      const genres=[...new Set(pool.flatMap(w=>(w.anime_work_genres||[]).map(x=>x.genre?.name_ja||x.genre?.name_en).filter(Boolean)))];
      for(const genre of genres)add("genre:"+genre,"genre",lang==="ja"?"ジャンルに「"+genre+"」が含まれますか？":"Does it include the genre "+genre+"?",w=>{const a=w.anime_work_genres||[];return a.length?a.some(x=>(x.genre?.name_ja||x.genre?.name_en)===genre):null;});
      // Genre taxonomy: ask across distinct genre categories so the game does not
      // treat every genre as one repetitive question family.
      const genreCategories=[...new Set(pool.flatMap(w=>(w.anime_work_genres||[]).map(x=>x.genre?.category).filter(Boolean)))];
      for(const category of genreCategories){
        const label=category==="main"?(lang==="ja"?"主要ジャンル":"main genre"):category==="sub"?(lang==="ja"?"サブジャンル":"subgenre"):category==="theme"?(lang==="ja"?"テーマ・要素":"theme"):category;
        add("genre-category:"+category,"genre-category:"+category,lang==="ja"?"作品の"+label+"に該当する要素がありますか？":"Does it have a "+label+" classification?",w=>(w.anime_work_genres||[]).some(x=>x.genre?.category===category));
      }
      // Source material and catalogue tags are optional metadata. Only create
      // questions when the corresponding values are actually present.
      const sourceLabels={ORIGINAL:lang==="ja"?"オリジナル作品":"original anime",MANGA:lang==="ja"?"漫画原作":"manga",NOVEL:lang==="ja"?"小説原作":"novel",LIGHT_NOVEL:lang==="ja"?"ライトノベル原作":"light novel",GAME:lang==="ja"?"ゲーム原作":"game",VISUAL_NOVEL:lang==="ja"?"ビジュアルノベル原作":"visual novel",WEB_NOVEL:lang==="ja"?"ウェブ小説原作":"web novel",OTHER:lang==="ja"?"その他の原作":"other source"};
      const sources=[...new Set(pool.map(w=>w.source_payload?.source||w.source_payload?.source_material).filter(v=>typeof v==="string"&&v.trim()))];
      for(const source of sources){
        const key=String(source).toUpperCase().replace(/[ -]/g,"_");
        const label=sourceLabels[key]||source;
        add("source-material:"+key,"source-material",lang==="ja"?"原作・企画の種類は「"+label+"」ですか？":"Is its source material "+label+"?",w=>{const v=w.source_payload?.source||w.source_payload?.source_material;return typeof v==="string"?v.toUpperCase().replace(/[ -]/g,"_")===key:null;});
      }
      const readTags=w=>{
        const raw=w.source_payload?.tags||w.source_payload?.tag_entries||w.source_payload?.themes||[];
        return Array.isArray(raw)?raw.map(x=>typeof x==="string"?{name:x,category:"theme"}:{name:x?.name||x?.name_ja||x?.name_en,category:x?.category||x?.type||"theme"}).filter(x=>x.name):[];
      };
      const tags=[...new Map(pool.flatMap(readTags).map(x=>[String(x.category)+"|"+String(x.name),x])).values()];
      const tagFamily=category=>{
        const c=String(category||"").toLowerCase();
        if(/demographic|target|audience|対象/.test(c))return "audience";
        if(/setting|場所|舞台/.test(c))return "setting";
        if(/theme|テーマ|tag|トピック/.test(c))return "theme";
        return "tag:"+c;
      };
      for(const tag of tags){
        const family=tagFamily(tag.category);
        add("tag:"+tag.category+":"+tag.name,family,lang==="ja"?"「"+tag.name+"」という要素・設定がありますか？":"Does it include the element \""+tag.name+"\"?",w=>{const found=readTags(w);return found.length?found.some(x=>x.name===tag.name&&x.category===tag.category):null;});
      }
      // Synopsis-derived story and worldbuilding clues. These are deliberately
      // broad keyword signals, not claims about a complete plot analysis.
      // They are used only when a synopsis exists; absent synopses stay unknown.
      const synopsisTopics=[
        {id:"school",family:"setting",ja:"学校・学園",en:"a school setting",re:/学校|学園|高校|中学|大学|生徒|学生|school|academy|high school|student/i},
        {id:"fantasy-world",family:"worldbuilding",ja:"異世界・ファンタジー世界",en:"a fantasy world",re:/異世界|魔法|魔術|剣と魔法|ファンタジー世界|fantasy world|magic|magical/i},
        {id:"science-fiction",family:"worldbuilding",ja:"近未来・SFの世界観",en:"a science-fiction or futuristic setting",re:/宇宙|未来|近未来|科学技術|ロボット|人工知能|sf|science fiction|space|robot|artificial intelligence|futuristic/i},
        {id:"romance",family:"relationship-tone",ja:"恋愛・ラブストーリー",en:"a romance or love story",re:/恋愛|恋|ラブストーリー|恋人|告白|romance|love story|dating/i},
        {id:"battle",family:"story-action",ja:"戦闘・バトル",en:"battles or combat",re:/戦闘|戦い|バトル|決闘| ბრძოლ|battle|combat|fight|duel/i},
        {id:"mystery",family:"story-structure",ja:"謎解き・ミステリー",en:"mystery or investigation",re:/謎|真相|事件|推理|探偵|ミステリー|mystery|investigation|detective|conspiracy/i},
        {id:"comedy",family:"tone",ja:"コメディ・ギャグ",en:"comedy or gag elements",re:/コメディ|ギャグ|笑い|ドタバタ|喜劇|comedy|comic|humor|humour|gag/i},
        {id:"sports",family:"activity",ja:"スポーツ・競技",en:"sports or competition",re:/スポーツ|競技|大会|試合|選手|部活|sports|tournament|match|athlete|competition/i},
        {id:"music",family:"activity",ja:"音楽・演奏・歌",en:"music, singing, or performance",re:/音楽|歌|演奏|バンド|アイドル|ライブ|コンサート|music|singing|band|idol|concert/i},
        {id:"adventure",family:"story-action",ja:"冒険・旅",en:"adventure or a journey",re:/冒険|旅|旅立ち|探索|探検|journey|adventure|exploration|quest/i},
        {id:"supernatural",family:"worldbuilding",ja:"超常現象・不思議な力",en:"supernatural phenomena or powers",re:/超能力|超常|霊|幽霊|妖怪|悪魔|天使|呪い|異能力|supernatural|psychic|ghost|demon|angel|curse/i},
        {id:"historical",family:"setting",ja:"歴史・過去の時代",en:"a historical or past-era setting",re:/歴史|戦国|幕末|明治|大正|昭和|中世|古代|historical|medieval|ancient|period drama/i},
        {id:"military",family:"setting",ja:"軍事・戦争",en:"military or wartime elements",re:/軍|軍隊|戦争|兵士|戦場|ミリタリー|military|war|army|soldier|battlefield/i},
        {id:"survival",family:"story-structure",ja:"サバイバル・生き残り",en:"survival or a fight to stay alive",re:/サバイバル|生き残|脱出|極限状態| survival|survival|escape|stranded/i},
        {id:"family",family:"relationship-tone",ja:"家族・親子関係",en:"family or parent-child relationships",re:/家族|親子|兄弟|姉妹|母親|父親|family|parent|siblings|brother|sister/i},
        {id:"workplace",family:"setting",ja:"職場・仕事",en:"a workplace or professional setting",re:/職場|仕事|会社|社会人| ಉದ್ಯ|workplace|office|career|profession/i},
        {id:"time",family:"story-structure",ja:"時間・タイムリープ",en:"time travel, time loops, or altered timelines",re:/タイムリープ|時間跳躍|時間旅行|タイムトラベル|時間が戻|過去に戻|time travel|time loop|time leap|timeline/i}
      ];
      for(const topic of synopsisTopics){
        add("synopsis-topic:"+topic.id,topic.family,lang==="ja"?"あらすじに「"+topic.ja+"」に関する要素がありますか？":"Does its synopsis include "+topic.en+"?",w=>{
          const synopsis=typeof w.synopsis==="string"?w.synopsis.trim():"";
          return synopsis?topic.re.test(synopsis):null;
        });
      }
      const studios=[...new Set(pool.flatMap(w=>(w.anime_work_studios||[]).map(x=>x.studio?.name).filter(Boolean)))];
      for(const studio of studios)add("studio:"+studio,"studio",lang==="ja"?"制作会社に「"+studio+"」が含まれますか？":"Was it produced by "+studio+"?",w=>{const a=w.anime_work_studios||[];return a.length?a.some(x=>x.studio?.name===studio):null;});
      // Cross-attribute questions combine two independently recorded facts.
      const knownFormats=["TV","MOVIE","OVA","SPECIAL","ONA","OTHER"].filter(format=>pool.some(w=>w.format===format));
      const knownGenres=[...new Set(pool.flatMap(w=>(w.anime_work_genres||[]).map(x=>x.genre?.name_ja||x.genre?.name_en).filter(Boolean)))];
      for(const format of knownFormats){
        for(const genre of knownGenres){
          const label=formatNames[format]||format;
          add("combo:format-genre:"+format+":"+genre,"cross-attribute",lang==="ja"?"作品形式が"+label+"で、ジャンルに「"+genre+"」を含みますか？":"Is it a "+label+" anime with the genre "+genre+"?",w=>{
            if(!w.format)return null;
            const rows=w.anime_work_genres||[];
            if(!rows.length)return null;
            return w.format===format&&rows.some(x=>(x.genre?.name_ja||x.genre?.name_en)===genre);
          });
        }
      }
      const staffGroups=[
        {id:"director",pattern:/(?<!美術)(?:総)?監督|director/i,ja:"監督",en:"director"},
        {id:"music",pattern:/音楽|music|composer/i,ja:"音楽担当",en:"music composer"},
        {id:"series-composition",pattern:/シリーズ構成|series composition/i,ja:"シリーズ構成",en:"series composition"},
        {id:"character-design",pattern:/キャラクターデザイン|character design/i,ja:"キャラクターデザイン",en:"character designer"},
        {id:"original-work",pattern:/原作|原案|原作者|原著|original work|original story/i,ja:"原作・原案",en:"original work"},
        {id:"art-direction",pattern:/美術監督|美術監修|art director/i,ja:"美術監督",en:"art director"},
        {id:"screenplay",pattern:/脚本|シナリオ|screenplay|writer/i,ja:"脚本",en:"screenwriter"},
        {id:"animation-direction",pattern:/作画監督|総作画監督|animation director/i,ja:"作画監督",en:"animation director"},
        {id:"producer",pattern:/プロデューサー|producer/i,ja:"プロデューサー",en:"producer"},
        {id:"series-director",pattern:/シリーズディレクター|チーフディレクター|series director/i,ja:"シリーズディレクター",en:"series director"},
        {id:"editing",pattern:/編集|editor/i,ja:"編集",en:"editor"},
        {id:"art-design",pattern:/美術設定|美術デザイン|art design/i,ja:"美術設定・美術デザイン",en:"art design"},
        {id:"storyboard",pattern:/絵コンテ|コンテ|storyboard/i,ja:"絵コンテ",en:"storyboard artist"}
      ];
      for(const group of staffGroups){
        const names=[...new Set(pool.flatMap(w=>(Array.isArray(w.source_payload?.staff_entries)?w.source_payload.staff_entries:[]).filter(x=>x&&x.name&&group.pattern.test(x.role||"")).map(x=>x.name.trim()).filter(Boolean)))];
        for(const name of names)add(group.id+":"+name,group.id,lang==="ja"?group.ja+"は「"+name+"」ですか？":"Is the "+group.en+" "+name+"?",w=>{const a=Array.isArray(w.source_payload?.staff_entries)?w.source_payload.staff_entries:[];const matched=a.filter(x=>x&&x.name&&group.pattern.test(x.role||""));return matched.length?matched.some(x=>x.name.trim()===name):null;});
      }
      const voiceActors=[...new Set(pool.flatMap(w=>(Array.isArray(w.source_payload?.cast_entries)?w.source_payload.cast_entries:[]).map(x=>x?.voice_actor).filter(Boolean)))];
      for(const name of voiceActors)add("voice-actor:"+name,"cast",t("voiceActorQuestion",{value:name}),w=>{const a=Array.isArray(w.source_payload?.cast_entries)?w.source_payload.cast_entries:[];const v=a.map(x=>x?.voice_actor).filter(Boolean);return v.length?v.includes(name):null;});
      const castCharacters=[...new Set(pool.flatMap(w=>(Array.isArray(w.source_payload?.cast_entries)?w.source_payload.cast_entries:[]).map(x=>x?.character).filter(Boolean)))];
      for(const name of castCharacters)add("cast-character:"+name,"cast",t("characterQuestion",{value:name}),w=>{const a=Array.isArray(w.source_payload?.cast_entries)?w.source_payload.cast_entries:[];const v=a.map(x=>x?.character).filter(Boolean);return v.length?v.includes(name):null;});
      const characters=[...new Set(pool.flatMap(w=>(w.anime_work_characters||[]).map(x=>x.character?.name_ja||x.character?.name_en).filter(Boolean)))];
      for(const character of characters)add("character:"+character,"cast",lang==="ja"?"「"+character+"」というキャラクターが登場しますか？":"Does it feature the character "+character+"?",w=>{const a=w.anime_work_characters||[];return a.length?a.some(x=>(x.character?.name_ja||x.character?.name_en)===character):null;});
      return features;
    };
    // Model the five available replies explicitly. Missing catalogue data is
    // treated as non-evidence, while uncertain user replies remain weak evidence.
    // P(user answer | catalogue fact). Each column is a probability
    // distribution over the five replies and sums to 1. Missing catalogue
    // facts are deliberately answer-independent, so they add no evidence.
    const RESPONSE_LIKELIHOOD={
      yes:{true:0.65,false:0.03,unknown:0.20},
      probablyYes:{true:0.20,false:0.07,unknown:0.20},
      no:{true:0.03,false:0.65,unknown:0.20},
      probablyNo:{true:0.07,false:0.20,unknown:0.20},
      unknown:{true:0.05,false:0.05,unknown:0.20}
    };
    function chooseQuestion(options){
      const entropy=weights=>{
        const total=weights.reduce((a,b)=>a+b,0);
        if(!total)return 0;
        return weights.reduce((sum,w)=>{
          if(w<=0)return sum;
          const p=w/total;
          return sum-p*Math.log2(p);
        },0);
      };
      const prior=candidates.map(w=>Math.exp(Math.max(-40,Math.min(0,candidateScores.get(w.id)||0))));
      const priorTotal=prior.reduce((a,b)=>a+b,0)||1;
      const priorEntropy=entropy(prior);
      const answerKinds=["yes","probablyYes","no","probablyNo","unknown"];
      const ranked=options.map(q=>{
        const states=candidates.map(w=>{
          const v=q.test(w);
          return v===true?"true":v===false?"false":"unknown";
        });
        let expectedPosteriorEntropy=0;
        for(const answer of answerKinds){
          const likelihood=RESPONSE_LIKELIHOOD[answer];
          const posteriorWeights=prior.map((weight,i)=>weight*likelihood[states[i]]);
          const answerMass=posteriorWeights.reduce((a,b)=>a+b,0);
          if(answerMass>0)expectedPosteriorEntropy+=(answerMass/priorTotal)*entropy(posteriorWeights);
        }
        const informationGain=Math.max(0,priorEntropy-expectedPosteriorEntropy);
        const knownMass=Math.max(0.000001,q.yesWeight+q.noWeight);
        const unknownRatio=q.unknownWeight/(knownMass+q.unknownWeight);
        const imbalance=Math.abs(q.yesWeight-q.noWeight)/knownMass;
        const missingDataPenalty=unknownRatio*0.16;
        const balancePenalty=Math.max(0,imbalance-0.65)*0.035;
        const score=informationGain-missingDataPenalty-balancePenalty;
        return {...q,score,informationGain,unknownRatio};
      }).filter(q=>Number.isFinite(q.score)&&q.informationGain>0.00001)
        .sort((a,b)=>b.score-a.score);
      if(!ranked.length)return null;
      // Each broad question domain is used at most once per game.
      // If no unused domain has a useful question, show the remaining candidates.
      const pool=ranked.filter(q=>!askedDomains.has(evidenceDomain(q.family)));
      if(!pool.length)return null;
      const best=pool[0].score;
      const shortlist=pool.filter(q=>q.score>=best-Math.max(0.015,Math.abs(best)*0.025)).slice(0,Math.min(4,pool.length));
      return shortlist[Math.floor(Math.random()*shortlist.length)];
    }
    // Give each question domain its own conversational voice. The factual
    // question remains intact; the short lead-in makes the exchange feel less
    // like a database form and more like a deduction game.
    const questionLeadIns={
      format:["まずは作品のスタイルをチェック。","最初の手がかりは、作品の“形”から。","入口の質問です。どんな形で楽しむ作品？"],
      "release-period":["次は時代を絞り込みます。","いつごろの作品か、手がかりをください。","年代のヒントを探ってみましょう。"],
      "work-length":["作品のボリュームにも注目。","長さの感覚から候補を整理します。","次はボリューム感をチェック。"],
      "production-country":["制作のルーツをたどります。","どこで生まれた作品なのかも重要な手がかり。","作品の出身地を探ってみましょう。"],
      studio:["制作の裏側に注目。","作り手の手がかりを拾います。","スタジオから候補を絞ってみましょう。"],
      staff:["スタッフ情報も手がかりになります。","作品を支えたクリエイターに注目。","制作陣から少しずつ正体に迫ります。"],
      cast:["登場人物や声の出演もヒントです。","キャラクター周辺から探ってみましょう。","出演者の情報もチェックします。"],
      genre:["作品の雰囲気を手がかりにします。","ジャンルから候補の方向性を探ります。","どんな物語なのか、輪郭をつかみましょう。"],
      theme:["作品のテーマにも注目してみます。","物語の軸になっている要素を探ります。","テーマの手がかりをひとつ。"]
    };
    const usedLeadIns=new Set();
    const reactionLines={
      yes:["なるほど、その線で候補を絞ります。","了解。ひとつ手がかりが増えました。","いい手がかりです。次を見てみましょう。"],
      probablyYes:["「たぶんそう」ですね。確定しすぎずに反映します。","可能性ありとして、少しだけ重みを加えます。","了解、弱めのヒントとして受け取りました。"],
      no:["了解、その可能性は低そうです。","候補を整理しました。次の手がかりへ。","なるほど、別の方向から探してみます。"],
      probablyNo:["「たぶん違う」ですね。慎重に反映します。","了解。断定はせず、少しだけ候補を調整します。","その可能性は低めとして考えます。"]
    };
    const usedReactions=new Set();
    function pickFresh(lines,used,scope=""){
      const available=lines.map((line,index)=>({line,index,key:scope+":"+index})).filter(x=>!used.has(x.key));
      const choices=available.length?available:lines.map((line,index)=>({line,index,key:scope+":"+index}));
      const chosen=choices[Math.floor(Math.random()*choices.length)];
      used.add(chosen.key);
      return chosen.line;
    }
    function presentQuestion(q){
      const lines=questionLeadIns[q.family]||["ひとつずつ手がかりを集めましょう。"];
      const intro=pickFresh(lines,usedLeadIns,q.family);
      return intro+"\\n"+q.text;
    }
    // Convert the current log-likelihood scores into normalized confidence.
    // A guess is shown only when both the top probability and its lead are high
    // enough, reducing premature guesses when several titles remain plausible.
    function getTopConfidence(){
      if(!candidates.length)return null;
      if(candidates.length===1)return {work:candidates[0],confidence:1,margin:1,knownEvidence:knownEvidenceCounts.get(candidates[0].id)||0};
      const scores=candidates.map(w=>candidateScores.get(w.id)||0);
      const maxScore=Math.max(...scores);
      const weights=scores.map(s=>Math.exp(Math.max(-40,s-maxScore)));
      const total=weights.reduce((sum,n)=>sum+n,0);
      if(!total)return null;
      const ranked=candidates.map((work,i)=>({work,confidence:weights[i]/total}))
        .sort((a,b)=>b.confidence-a.confidence);
      return { ...ranked[0], margin:ranked[0].confidence-ranked[1].confidence, knownEvidence:knownEvidenceCounts.get(ranked[0].work.id)||0 };
    }
    // Avoid premature guesses: require a very high posterior, a clear lead,
    // and enough informative answers backed by known catalogue attributes.
    const AUTO_GUESS_CONFIDENCE=0.985;
    const AUTO_GUESS_MIN_MARGIN=0.50;
    const MIN_INFORMATIVE_ANSWERS=5;
    const MIN_TOP_KNOWN_EVIDENCE=4;
    function render(){
      if(!candidates.length){
        $("game-panel").innerHTML=chatHeader(t("modeAkinator"))+'<div class="chat-stream">'+botMessage(t("noCandidate"))+'</div><div class="chat-controls"><button class="action" id="restart">'+t("restart")+'</button></div>';
        $("restart").onclick=()=>location.reload();return;
      }
      const top=getTopConfidence();
      if(top&&informativeAnswerCount>=MIN_INFORMATIVE_ANSWERS&&top.knownEvidence>=MIN_TOP_KNOWN_EVIDENCE&&top.confidence>=AUTO_GUESS_CONFIDENCE&&top.margin>=AUTO_GUESS_MIN_MARGIN){
        confirmGuess(top.work,top.confidence);
        return;
      }
      const q=chooseQuestion(featureList(candidates));
      if(!q){renderGuesses();return;}
      asked.add(q.id);askedDomains.add(evidenceDomain(q.family));questionCount++;chatHistory.push({role:"bot",text:presentQuestion(q)});
      $("game-panel").innerHTML=chatHeader(t("modeAkinator"))+'<div class="chat-stream">'+chatProgress(t("question"),questionCount,Math.max(20,questionCount))+chatHistory.map(m=>m.role==="user"?userMessage(esc(m.text)):botMessage(esc(m.text))).join("")+'</div><div class="chat-controls"><div class="chat-answer-list"><button class="action" id="yes">'+t("yes")+'</button><button class="action secondary" id="probably-yes">'+t("probablyYes")+'</button><button class="action secondary" id="no">'+t("no")+'</button><button class="action secondary" id="probably-no">'+t("probablyNo")+'</button><button class="action secondary" id="unknown">'+t("unknown")+'</button></div><p class="chat-hint">'+t("sourceNotice")+'</p></div>';
      // Candidate scores are log-likelihoods. Certain answers strongly
      // reject contradictions; probable answers update the posterior softly.
      const updateScores=(kind)=>{
        if(kind!=="unknown")informativeAnswerCount++;
        const likelihood=RESPONSE_LIKELIHOOD[kind];
        if(!likelihood)return;
        candidates.forEach(w=>{
          const v=q.test(w),key=v===true?"true":v===false?"false":"unknown";
          if(kind!=="unknown"&&(v===true||v===false)){
            const domains=evidenceFamilies.get(w.id)||new Set();
            const domain=evidenceDomain(q.family);
            if(!domains.has(domain)){
              domains.add(domain);
              evidenceFamilies.set(w.id,domains);
              knownEvidenceCounts.set(w.id,domains.size);
            }
          }
          candidateScores.set(w.id,(candidateScores.get(w.id)||0)+Math.log(likelihood[key]));
        });
      };
      $("yes").onclick=()=>{chatHistory.push({role:"user",text:t("yes")});updateScores("yes");render();};
      $("no").onclick=()=>{chatHistory.push({role:"user",text:t("no")});updateScores("no");render();};
      $("probably-yes").onclick=()=>{chatHistory.push({role:"user",text:t("probablyYes")});updateScores("probablyYes");render();};
      $("probably-no").onclick=()=>{chatHistory.push({role:"user",text:t("probablyNo")});updateScores("probablyNo");render();};
      $("unknown").onclick=()=>{chatHistory.push({role:"user",text:t("unknown")});render();};
    }
    function renderGuesses(offset=0){
      const list=[...candidates].sort((a,b)=>(candidateScores.get(b.id)||0)-(candidateScores.get(a.id)||0)||titleOf(a).localeCompare(titleOf(b),lang==="ja"?"ja":"en")).slice(offset,offset+24);
      $("game-panel").innerHTML=chatHeader(t("resultTitle"))+'<div class="chat-stream">'+chatProgress(t("question"),questionCount,Math.max(20,questionCount))+botMessage(t("resultNote"))+'<div class="chat-candidates" id="candidate-list"></div><div class="chat-result-actions" id="candidate-actions"></div></div>';
      const wrap=$("candidate-list");
      list.forEach(w=>{const b=document.createElement("button");b.className="candidate";b.innerHTML='<strong>'+esc(titleOf(w))+'</strong><small>'+esc(meta(w))+'</small>';b.onclick=()=>confirmGuess(w);wrap.appendChild(b);});
      const actions=$("candidate-actions");
      if(offset+24<candidates.length){const more=document.createElement("button");more.className="action secondary";more.textContent=t("moreCandidates");more.onclick=()=>renderGuesses(offset+24);actions.appendChild(more);}
      const restart=document.createElement("button");restart.className="action secondary";restart.textContent=t("restart");restart.onclick=()=>location.reload();actions.appendChild(restart);
    }
    function confirmGuess(w,confidence=null){
      const confidenceNote=confidence===null?"":(lang==="ja"?"モデル上の推定値：":"Model estimate: ")+Math.round(confidence*100)+"%";
      $("game-panel").innerHTML=chatHeader(t("modeAkinator"))+'<div class="chat-stream">'+botMessage(t("guessed"))+(confidenceNote?botMessage(esc(confidenceNote)):"")+userMessage('<strong>'+esc(titleOf(w))+'</strong><span class="chat-meta">'+esc(meta(w))+'</span>')+'</div><div class="chat-controls"><div class="chat-answer-list"><button class="action" id="correct">'+t("correct")+'</button><button class="action secondary" id="wrong">'+t("incorrect")+'</button></div></div>';
      $("correct").onclick=()=>{$("game-panel").innerHTML=chatHeader(t("modeAkinator"))+'<div class="chat-stream">'+botMessage(t("correct"))+'</div><div class="chat-controls"><button class="action" id="again">'+t("restart")+'</button></div>';$("again").onclick=()=>location.reload();};
      $("wrong").onclick=()=>{
        guessCount++;
        candidates=candidates.filter(x=>x.id!==w.id);
        render();
      };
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
      const stream=$("chat-stream");const user=document.createElement("div");user.className="chat-row user";const userBubble=document.createElement("div");userBubble.className="chat-bubble";userBubble.textContent=q;user.appendChild(userBubble);const bot=document.createElement("div");bot.className="chat-row bot";const avatar=document.createElement("div");avatar.className="chat-mini-avatar";avatar.textContent="A";const bubble=document.createElement("div");bubble.className="chat-bubble";bubble.textContent=result;bot.append(avatar,bubble);stream.append(user,bot);stream.scrollTop=stream.scrollHeight;$("ask-input").value="";
      // Reverse mode has no fixed question cap; keep the composer available.
      $("ask-input").focus();
    });
    $("give-up").onclick=()=>{$("game-panel").innerHTML=chatHeader(t("modeReverse"))+'<div class="chat-stream">'+botMessage(lang==="ja"?"正解はこちらです。":"Here is the answer.")+userMessage('<strong>'+esc(titleOf(target))+'</strong><span class="chat-meta">'+esc(meta(target))+'</span>')+'</div><div class="chat-controls"><button class="action" id="again">'+t("restart")+'</button></div>';$("again").onclick=()=>location.reload();};
    $("restart").onclick=()=>location.reload();
  }
  function answerQuestion(w,q){
    const raw=String(q||"").normalize("NFKC").toLocaleLowerCase();
    const hira=toHiragana(raw);
    // Include original, kana-normalized, and common paraphrase forms.
    const s=[raw,hira,toKatakana(hira),normalizeQuestion(q)].join(" "),y=yearOf(w);
    const answer=(v)=>v===true?t("answerYes"):v===false?t("answerNo"):t("answerUnknown");
    const formats=[["TV",/テレビ|tv|tvアニメ|放送作品|tv series|テレビシリーズ/],["MOVIE",/劇場|映画|movie|theatrical|film|長編アニメ/],["OVA",/ova|オリジナルビデオ|ova作品/],["SPECIAL",/スペシャル|特別番組|special|番外編/],["ONA",/ona|webアニメ|ウェブアニメ|ネット配信/]];
    for(const [f,re] of formats)if(re.test(s))return answer(w.format?w.format===f:null);
    const extractTerm=(source,markers)=>{
      const quoted=source.match(/[「『"“]([^」』"”]+)[」』"”]/)?.[1];
      if(quoted)return quoted.trim();
      for(const marker of markers){
        const at=source.lastIndexOf(marker);
        if(at>=0){const tail=source.slice(at+marker.length).replace(/^[はがにを:：\s　]+/,"").replace(/[ですか？?。！!]+$/g,"").trim();if(tail.length>=2&&tail.length<=80)return tail;}
      }
      return null;
    };
    const includesName=(names,term)=>!!term&&names.some(name=>normalizeTitle(name)===normalizeTitle(term)||normalizeTitle(name).includes(normalizeTitle(term)));
    const genreRows=w.anime_work_genres||[];
    if(/ジャンル|genre/.test(s)){
      const term=extractTerm(raw,["ジャンル","じゃんる","genre"]);
      return term&&genreRows.length&&includesName(genreRows.map(x=>x.genre?.name_ja||x.genre?.name_en).filter(Boolean),term)?t("answerYes"):t("answerUnknown");
    }
    const studioRows=w.anime_work_studios||[];
    if(/制作会社|制作スタジオ|スタジオ|studio|production company/.test(s)){
      const term=extractTerm(raw,["制作会社","せいさくがいしゃ","制作スタジオ","スタジオ","すたじお","studio","production company"]);
      return term&&studioRows.length&&includesName(studioRows.map(x=>x.studio?.name).filter(Boolean),term)?t("answerYes"):t("answerUnknown");
    }
    const characterRows=w.anime_work_characters||[];
    if(/キャラクター|登場人物|character/.test(s)){
      const term=s.match(/[「『"“]([^」』"”]+)[」』"”]/)?.[1];
      const cast=Array.isArray(w.source_payload?.cast_entries)?w.source_payload.cast_entries:[];
      const knownNames=[...characterRows.map(x=>x.character?.name_ja||x.character?.name_en).filter(Boolean),...cast.map(x=>x?.character).filter(Boolean)];
      return term&&knownNames.length?answer(knownNames.some(name=>String(name).toLowerCase().includes(term.toLowerCase()))):t("answerUnknown");
    }
    if(/日本で制作|日本制作|日本の作品|produced\s*in\s*japan|producedinjapan/.test(s))return typeof w.is_japanese_origin==="boolean"?answer(w.is_japanese_origin):t("answerUnknown");
    if(/制作国|原産国|country\s*of\s*origin|countryoforigin/.test(s))return w.country_of_origin||t("answerUnknown");
    if(/公開状態|放送状態|status/.test(s))return w.status||t("answerUnknown");
    if(/春アニメ|spring\s*anime|springanime/.test(s))return w.season?answer(/spring|春/i.test(w.season)):t("answerUnknown");
    if(/夏アニメ|summer\s*anime|summeranime/.test(s))return w.season?answer(/summer|夏/i.test(w.season)):t("answerUnknown");
    if(/秋アニメ|autumn\s*anime|autumnanime|fall\s*anime/.test(s))return w.season?answer(/autumn|fall|秋/i.test(w.season)):t("answerUnknown");
    if(/冬アニメ|winter\s*anime|winteranime/.test(s))return w.season?answer(/winter|冬/i.test(w.season)):t("answerUnknown");
    const durationMatch=s.match(/(\d+)分/);
    if(durationMatch&&/長さ|時間|duration|runtime/.test(s))return w.duration_minutes==null?t("answerUnknown"):answer(w.duration_minutes===Number(durationMatch[1]));
        const decadeMatch=s.match(/(19|20)\d0年代|(19|20)\d{2}年代/);
    if(decadeMatch){const d=Number(decadeMatch[0].match(/\d{4}/)?.[0]||decadeMatch[0].match(/\d{3}/)?.[0]);const decade=decadeMatch[0].includes("年代")?Math.floor(d/10)*10:d;return y===null?t("answerUnknown"):answer(decadeOf(y)===decade);}
    const yearRange=s.match(/((?:19|20)\d{2})年?\s*(?:から|〜|～|to)\s*((?:19|20)\d{2})年?/i);
    if(yearRange)return y===null?t("answerUnknown"):answer(y>=Number(yearRange[1])&&y<=Number(yearRange[2]));
    const yearAfter=s.match(/((?:19|20)\d{2})年?\s*(?:以降|以後|から|より後|よりあと)/);
    if(yearAfter)return y===null?t("answerUnknown"):answer(y>=Number(yearAfter[1]));
    const yearBefore=s.match(/((?:19|20)\d{2})年?\s*(?:以前|まで|より前|よりまえ)/);
    if(yearBefore)return y===null?t("answerUnknown"):answer(y<=Number(yearBefore[1]));
    const yearMatch=s.match(/(19|20)\d{2}年/);
    if(yearMatch)return y===null?t("answerUnknown"):answer(y===Number(yearMatch[0].slice(0,4)));
    const episodeMax=s.match(/(\d+)話\s*(?:以下|まで|以内)/);
    if(episodeMax)return w.episodes==null?t("answerUnknown"):answer(Number(w.episodes)<=Number(episodeMax[1]));
    const episodeMin=s.match(/(\d+)話\s*(?:以上|から)/);
    if(episodeMin)return w.episodes==null?t("answerUnknown"):answer(Number(w.episodes)>=Number(episodeMin[1]));
    const episodeMatch=s.match(/(\d+)話/);
    if(episodeMatch)return w.episodes==null?t("answerUnknown"):answer(w.episodes===Number(episodeMatch[1]));
    if(/何年|いつ.*公開|いつ.*放送|公開年|放送年/.test(s))return y===null?t("unknownYear"):(lang==="ja"?y+"年":String(y));
    if(/何話|話数|エピソード数/.test(s))return w.episodes==null?t("unknownEpisodes"):(lang==="ja"?w.episodes+"話":w.episodes+" episodes");
    const mentioned=(values)=>values.find(v=>v&&normalizeTitle(s).includes(normalizeTitle(v)));
    if(/制作会社|スタジオ|制作|studio|animation studio/i.test(s)){
      const names=(w.anime_work_studios||[]).map(x=>x.studio?.name).filter(Boolean);
      if(mentioned(names))return t("answerYes");
    }
    if(/監督|director/i.test(s)){
      const staff=Array.isArray(w.source_payload?.staff_entries)?w.source_payload.staff_entries:[];
      if(mentioned(staff.filter(x=>x&&x.name&&/監督|director/i.test(x.role||"")).map(x=>x.name)))return t("answerYes");
    }
    if(/声優|cv|voice\s*actor|voiceactor|cast/i.test(s)){
      const cast=Array.isArray(w.source_payload?.cast_entries)?w.source_payload.cast_entries:[];
      if(mentioned(cast.map(x=>x?.voice_actor).filter(Boolean)))return t("answerYes");
    }
    if(/登場人物|キャラクター|character/i.test(s)){
      const cast=Array.isArray(w.source_payload?.cast_entries)?w.source_payload.cast_entries:[];
      if(mentioned(cast.map(x=>x?.character).filter(Boolean)))return t("answerYes");
    }
    return t("unsupported");
  }
  loadWorks().then(works=>{
    if(!works.length)throw new Error("empty");
    if(isReverse)renderReverse(works);else renderAkinator(works);
  }).catch(()=>showError(t("loadError")));
})();