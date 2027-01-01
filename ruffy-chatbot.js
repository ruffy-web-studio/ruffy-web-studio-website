/* ============================================================
   Ruffy Web Studio — Website Chatbot (WhatsApp Backend)
   ------------------------------------------------------------
   Lagane ka tareeqa:
   1. Ye file apni website par upload karo (ruffy-chatbot.js)
   2. Page ke </body> se pehle ye lagao:

      <script>
        window.RUFFY_CHATBOT = {
          business: "Ruffy Web Studio",
          whatsapp: "923053702871",   // owner ka number — client ke liye sirf ye badlo
          botName: "Sehar",
          avatar: "sehar-avatar.webp",
          welcome:  "Assalam-o-Alaikum! 👋 I'm Sehar — so nice to meet you! I help out at Ruffy Web Studio, where we build websites for every kind of business. Demo first, then we deal, so no pressure at all. Ask me anything, I'm happy to chat 😊 Or pick one below:"
        };
      </script>
      <script src="ruffy-chatbot.js"></script>

   Bot sawalon ke jawab khud deta hai, demo websites chat mein
   dikhata hai, aur website project ki details owner ke WhatsApp
   par bhejta hai. Bot kabhi price nahi batata.

   Bot ka naam Sehar hai — English mein shuru karti hai, phir
   visitor ki language (English / Roman Urdu / Urdu) mein jawab
   deti hai. Sirf text chat hai. Band chat ka button Sehar ki
   tasveer hai (circle mein, halki floating animation ke saath) —
   visitor tasveer dabaye to chat khul jati hai.
   ============================================================ */
(function () {
  "use strict";
  var CFG = window.RUFFY_CHATBOT || {};
  var BUSINESS = CFG.business || "Ruffy Web Studio";
  var WHATSAPP = String(CFG.whatsapp || "923053702871").replace(/\D/g, "");
  var BOTNAME = CFG.botName || "Sehar";
  var AVATAR = CFG.avatar || "";
  var WELCOME = CFG.welcome ||
    "Assalam-o-Alaikum! 👋 I'm " + BOTNAME + " — so nice to meet you! I help out at " + BUSINESS + ", where we build websites for every kind of business. Demo first, then we deal, so no pressure at all. Ask me anything, I'm happy to chat 😊 Or pick one below:";

  var css =
    /* Sehar launcher — photo circle, gentle float + soft pulse ring */
    "#rwc-fab{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:99999;width:66px;height:66px;border-radius:50%;border:2.5px solid rgba(34,211,238,.85);cursor:pointer;background:linear-gradient(135deg,#22d3ee,#0284c7);color:#04202e;font-size:27px;padding:0;box-sizing:border-box;box-shadow:0 14px 34px rgba(34,211,238,.45);animation:rwc-float 3.4s ease-in-out infinite}" +
    "#rwc-fab img{width:100%;height:100%;display:block;border-radius:50%;object-fit:cover;object-position:50% 32%}" +
    "#rwc-fab::after{content:'';position:absolute;inset:-2.5px;border-radius:50%;border:2px solid rgba(34,211,238,.65);pointer-events:none;animation:rwc-pulse 2.8s ease-out infinite}" +
    "#rwc-fab:hover{animation-play-state:paused}" +
    "#rwc-fab:focus-visible{outline:3px solid #22d3ee;outline-offset:3px}" +
    "#rwc-fab .rwc-ping{position:absolute;top:1px;right:1px;width:16px;height:16px;border-radius:50%;background:#25d366;border:3px solid #071627;box-sizing:border-box;z-index:1}" +
    "@keyframes rwc-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}" +
    "@keyframes rwc-pulse{0%{transform:scale(1);opacity:.65}70%{transform:scale(1.32);opacity:0}100%{transform:scale(1.32);opacity:0}}" +
    "@media (prefers-reduced-motion:reduce){#rwc-fab,#rwc-fab::after{animation:none}}" +
    "#rwc-box{position:fixed;right:16px;bottom:16px;z-index:100000;width:min(384px,calc(100vw - 24px));height:min(580px,calc(100dvh - 32px));display:none;flex-direction:column;background:#071627;border:1px solid rgba(125,211,252,.3);border-radius:24px;overflow:hidden;box-shadow:0 34px 80px rgba(0,0,0,.6);font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#eaf6ff}" +
    "#rwc-box.rwc-open{display:flex}" +
    "#rwc-head{display:flex;align-items:center;gap:8px;padding:12px 14px;background:linear-gradient(120deg,#0b2a44,#083344)}" +
    "#rwc-head .rwc-av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#22d3ee,#0369a1);color:#04202e;display:grid;place-items:center;font-weight:800;font-size:17px;flex:none}" +
    "#rwc-head b{font-size:15px;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#rwc-head span{font-size:12px;color:#7ee2b8;white-space:nowrap}" +
    "#rwc-close{margin-left:auto;width:38px;height:38px;border-radius:50%;border:1px solid rgba(125,211,252,.25);background:rgba(5,14,26,.45);color:#eaf6ff;cursor:pointer;font-size:16px}" +
    "#rwc-msgs{flex:1;overflow-y:auto;padding:16px 14px 8px;display:flex;flex-direction:column;gap:9px;background:#061222}" +
    ".rwc-msg{max-width:86%;padding:10px 14px;border-radius:17px;font-size:14.5px;line-height:1.55;white-space:pre-line;word-wrap:break-word}" +
    ".rwc-bot{background:#10283f;border:1px solid rgba(125,211,252,.16);border-bottom-left-radius:5px;align-self:flex-start}" +
    ".rwc-user{background:#0e7490;color:#f0fbff;border-bottom-right-radius:5px;align-self:flex-end}" +
    "#rwc-quick{display:flex;flex-wrap:wrap;gap:8px;padding:8px 14px 4px;background:#061222}" +
    "#rwc-quick button{border:1.5px solid #22d3ee;color:#22d3ee;background:rgba(34,211,238,.07);border-radius:999px;padding:8px 15px;font-size:13.5px;font-weight:700;cursor:pointer;font-family:inherit;min-height:36px}" +
    "#rwc-quick button.rwc-wa{background:#25d366;border-color:#25d366;color:#04331a;width:100%;padding:13px;font-size:15px}" +
    "#rwc-quick button.rwc-ghost{border-color:rgba(125,211,252,.25);color:#9db8cc}" +
    "#rwc-quick[hidden]{display:none}#rwc-see{padding:4px 14px 0;background:#061222}#rwc-see[hidden]{display:none}" +
    "#rwc-see button{background:none;border:none;color:#22d3ee;font-weight:700;font-size:13px;padding:6px 2px;min-height:32px;cursor:pointer;font-family:inherit;text-decoration:underline;text-underline-offset:3px}" +
    "#rwc-form{display:flex;gap:9px;padding:11px 12px;border-top:1px solid rgba(125,211,252,.16);background:#081a2e}" +
    "#rwc-input{flex:1;min-width:0;border:1px solid rgba(125,211,252,.16);background:#050e1a;color:#eaf6ff;border-radius:16px;padding:11px 14px;font-family:inherit;font-size:14.5px;outline:none}" +
    "#rwc-send{width:46px;height:46px;border-radius:50%;border:none;flex:none;background:linear-gradient(135deg,#22d3ee,#0284c7);color:#04202e;cursor:pointer;font-size:18px}" +
    ".rwc-sum{align-self:stretch;background:#0a2138;border:1px dashed rgba(37,211,102,.55);border-radius:17px;padding:14px 16px;font-size:14px;line-height:1.7;white-space:pre-line;word-wrap:break-word}" +
    "#rwc-head .rwc-who{flex:1;min-width:0}" +
    ".rwc-av img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}" +
    ".rwc-hbtn{height:36px;min-width:36px;border-radius:999px;border:1px solid rgba(125,211,252,.25);background:rgba(5,14,26,.45);color:#eaf6ff;cursor:pointer;font-size:15px;padding:0 10px;flex:none;font-family:inherit}" +
    "#rwc-wa-head{background:#25d366;border-color:#25d366;color:#04331a;font-weight:800}.rwc-msg a{color:#38bdf8;font-weight:700}";

  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var fab = document.createElement("button");
  fab.id = "rwc-fab"; fab.type = "button";
  fab.setAttribute("aria-label", BOTNAME + " se chat karo");
  fab.title = BOTNAME + " se chat karo";
  /* Launcher par Sehar ki tasveer (circle mein, halki si floating animation ke saath).
     Tasveer na mile to purana chat icon fallback hai. */
  if (AVATAR) {
    var fabImg = document.createElement("img");
    fabImg.src = AVATAR; fabImg.alt = "";
    fabImg.onerror = function () { fabImg.remove(); fab.insertAdjacentText("afterbegin", "💬"); };
    fab.appendChild(fabImg);
  } else {
    fab.textContent = "💬";
  }
  var ping = document.createElement("span");
  ping.className = "rwc-ping";
  fab.appendChild(ping);
  document.body.appendChild(fab);

  var box = document.createElement("div");
  box.id = "rwc-box";
  box.innerHTML =
    '<div id="rwc-head"><div class="rwc-av">' + (AVATAR ? '<img src="' + AVATAR + '" alt="' + BOTNAME + '" onerror="this.remove()">' : BOTNAME.charAt(0)) + "</div>" +
    '<div class="rwc-who"><b>' + BOTNAME + "</b><span>● " + BUSINESS + "</span></div>" +
    '<button class="rwc-hbtn" id="rwc-wa-head" type="button" aria-label="Seedha WhatsApp par baat karo">WhatsApp</button>' +
    '<button class="rwc-hbtn" id="rwc-close" type="button" aria-label="Chat band karo">✕</button></div>' +
    '<div id="rwc-msgs"></div>' +
    '<div id="rwc-see" hidden><button id="rwc-see-btn" type="button" aria-expanded="false" aria-controls="rwc-quick">See Options \u25BE</button></div>' +
    '<div id="rwc-quick" hidden></div>' +
    '<form id="rwc-form"><input id="rwc-input" type="text" placeholder="Type a message…" autocomplete="off">' +
    '<button id="rwc-send" type="submit" aria-label="Bhejo">➤</button></form>';
  document.body.appendChild(box);

  var msgs = box.querySelector("#rwc-msgs");
  var quick = box.querySelector("#rwc-quick");
  var input = box.querySelector("#rwc-input");
  var state = null, started = false;

  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function add(text, who){
    var d = document.createElement("div");
    d.className = "rwc-msg " + (who === "user" ? "rwc-user" : "rwc-bot");
    d.textContent = text; msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  }
  function bot(text, delay){
    return new Promise(function (res) {
      setTimeout(function () {
        add(text, "bot");
        res();
      }, delay == null ? 600 : delay);
    });
  }
  function botHtml(html){
    return new Promise(function (res) {
      setTimeout(function () {
        var d = document.createElement("div");
        d.className = "rwc-msg rwc-bot";
        d.innerHTML = html;
        msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
        res();
      }, 600);
    });
  }
  /* Options HIDDEN rehte hain — jawab pehle poora dikhe.
     Neeche chhota "See Options" hai; visitor tap kare to options khulte hain, dobara tap kare to band. */
  var seeWrap = box.querySelector("#rwc-see");
  var seeBtn = box.querySelector("#rwc-see-btn");
  var optionsOpen = false;
  function renderOptions(){
    if (!quick.children.length){ seeWrap.hidden = true; quick.hidden = true; return; }
    seeWrap.hidden = false;
    quick.hidden = !optionsOpen;
    seeBtn.setAttribute("aria-expanded", optionsOpen ? "true" : "false");
    seeBtn.textContent = optionsOpen ? "Hide Options \u25B4" : "See Options \u25BE";
  }
  seeBtn.addEventListener("click", function () {
    optionsOpen = !optionsOpen;
    renderOptions();
    msgs.scrollTop = msgs.scrollHeight;
  });
  function setQuick(items, openNow){
    quick.innerHTML = "";
    optionsOpen = !!openNow;
    (items || []).forEach(function (it) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = it.label;
      if (it.cls) b.className = it.cls;
      b.addEventListener("click", function () { add(it.label, "user"); setQuick([]); it.go(); });
      quick.appendChild(b);
    });
    renderOptions();
    msgs.scrollTop = msgs.scrollHeight;
  }
  function fresh(){ return { step: "menu", lang: "en", skipped: {}, askedDetails: false, d: { intent:"", name:"", businessType:"", service:"", pages:"", details:"" } }; }

  var DEMOS = [
    {name:"🦷 CareWell Dental", type:"Clinic", url:"https://ruffy-web-studio.github.io/demo-clinic/", keys:["clinic","doctor","dental","dentist","hospital","کلینک","ڈاکٹر"]},
    {name:"🍽 Saffron & Smoke", type:"Restaurant", url:"https://ruffy-web-studio.github.io/demo-restaurant/", keys:["restaurant","cafe","café","food","khana","ریسٹورنٹ"]},
    {name:"🛍 Zahra Jewels", type:"Shop / Jewellery", url:"https://ruffy-web-studio.github.io/demo-shop/", keys:["jewellery","jewelry","shop","store","dukaan","دکان"]},
    {name:"💇 Glow Studio", type:"Salon", url:"https://ruffy-web-studio.github.io/demo-salon/", keys:["salon","beauty parlour","parlour","سیلون"]},
    {name:"🎓 Bright Future Academy", type:"School", url:"https://ruffy-web-studio.github.io/demo-school/", keys:["school","academy","college","institute","اسکول"]},
    {name:"🏨 SereneStay Hotel", type:"Hotel", url:"https://ruffy-web-studio.github.io/demo-wordpress-hotel/", keys:["hotel","guest house"]},
    {name:"🥐 SweetCrumb Bakery", type:"Bakery", url:"https://ruffy-web-studio.github.io/demo-wordpress-bakery/", keys:["bakery","cake"]},
    {name:"💈 SharpLine Barbers", type:"Barbershop", url:"https://ruffy-web-studio.github.io/demo-wordpress-barbershop/", keys:["barbershop","barber"]},
    {name:"🔧 FlowFix Plumbing", type:"Plumbing", url:"https://ruffy-web-studio.github.io/demo-wordpress-plumbing/", keys:["plumbing","plumber"]},
    {name:"📷 LensCraft Studio", type:"Photography", url:"https://ruffy-web-studio.github.io/demo-wordpress-photography/", keys:["photography","photographer"]},
    {name:"🛋 CasaLuxe Interiors", type:"Interior Design", url:"https://ruffy-web-studio.github.io/demo-wordpress-interior/", keys:["interior"]},
    {name:"⚖ Haque & Associates", type:"Law Firm", url:"https://ruffy-web-studio.github.io/demo-wordpress-lawfirm/", keys:["law firm","lawyer","advocate","vakeel","وکیل"]},
    {name:"✈ WanderLust Travels", type:"Travel", url:"https://ruffy-web-studio.github.io/demo-wordpress-travel/", keys:["travel","tours","tour"]},
    {name:"🏠 PrimeNest Properties", type:"Real Estate", url:"https://ruffy-web-studio.github.io/demo-wordpress-realestate/", keys:["real estate","property","properties"]},
    {name:"🧾 LedgerPro Accounting", type:"Accounting", url:"https://ruffy-web-studio.github.io/demo-wordpress-accounting/", keys:["accounting","accountant"]},
    {name:"🏗 BuildRight Construction", type:"Construction", url:"https://ruffy-web-studio.github.io/demo-wordpress-construction/", keys:["construction","builder"]},
    {name:"📣 Boostly Digital", type:"Marketing", url:"https://ruffy-web-studio.github.io/demo-wordpress-marketing/", keys:["marketing","agency"]},
    {name:"🌿 Maya Collins", type:"Personal Brand", url:"https://ruffy-web-studio.github.io/demo-wordpress-personal/", keys:["personal brand","coach","coaching"]},
    {name:"📰 The Wandering Plate", type:"Blog", url:"https://ruffy-web-studio.github.io/demo-wordpress-blog/", keys:["blog","magazine"]},
    {name:"💄 Velvette Beauty", type:"Beauty", url:"https://ruffy-web-studio.github.io/demo-wordpress-beauty/", keys:["beauty","cosmetics","makeup","skincare"]},
    {name:"🛒 UrbanKart", type:"Shopify", url:"https://ruffy-web-studio.github.io/demo-wordpress-shopify/", keys:["shopify"]}
  ];
  var DEMO_GALLERY = "https://ruffy-web-studio.github.io/ruffy-web-studio-website/";
  function matchedDemo(text){
    var t = String(text || "").toLowerCase(), best = null, bestLen = 0;
    DEMOS.forEach(function(d){
      d.keys.forEach(function(k){ if (t.indexOf(k) > -1 && k.length > bestLen){ best = d; bestLen = k.length; } });
    });
    return best;
  }

  var STR = {
    en: {
      menuWebsite:"🌐 I Want a Website",
      menuDemo:"👀 See Demo Websites", menuAbout:"🏢 About the Studio", menuWhy:"⭐ Why Choose Us?", menuContact:"📩 Contact Boss",
      menuPrice:"💬 Price / Quote", menuQuestion:"❓ Ask a Question",
      menuBack:"↩ Back to Menu", menu:"↩ Menu", whatToDo:"No worries at all 😊 What shall we do next, friend?",
      priceIntro:"Good question! Honestly, pricing depends on each project's requirements, so I don't quote prices here — I don't want to guess and mislead you. Message Boss directly — on WhatsApp, Email, Instagram or Fiverr — and he'll give you the exact price for your project. Or tell me you want to talk to Boss — I'll ask a few project details, make one ready form message for you, and put a WhatsApp button below it so it goes to Boss from your own number. 👍",
      sawalIntro:"Of course! Ask me anything at all — just type it here and I'll answer you myself, friend to friend 😊 Studio, services, demos, process, whatever is on your mind.",
      leadIntro:"Yay, wonderful! 🎉 Let's get your website project started together — I'll just ask your name, your business and what kind of website you want. Then I'll make one ready form message with all your details and put a WhatsApp button below it, so it reaches Boss from your own number. I won't ask for your WhatsApp number, Email or Instagram at all. Easy peasy!",
      bossIntro:"Of course, friend! 😊 Before you talk to Boss, let me ask a few small details — your name, your business and what kind of website you want — so Boss understands everything at once. Then I'll make one ready form message and put a WhatsApp button below it; one tap and it goes to Boss from your own number. I won't ask for your WhatsApp number, Email or Instagram at all.",
      demoIntro:"Ooh, good choice — have a look at our demo websites! 👀 Open any of them and see, every business type has its own style:",
      demoOutro:"See one you like? Tell me, and we'll make one just like it for your business 😊 And remember, no pressure at all — we make a demo for you first, then we deal.",
      demoMake:"🌐 Make My Website",
      askName:"First things first — what's your name, friend? 😊",
      askBusiness:"Lovely to meet you, {name}! 😊 Now tell me, what type of business do you have?",
      types:["🍽 Restaurant / Cafe","🛍 Shop / Store","🦷 Clinic","💇 Salon","🎓 School","✨ Brand / Other"],
      askService:"Great! And what do you need from us?",
      optsService:["🌐 New Website","🎨 Website Redesign","📄 Landing Page","🛍 Shopify Store","📝 WordPress Website","🤖 Website Chatbot"],
      askPages:"How many pages would you like on your website? Pick one, or write your own number 😊",
      pagesOpts:["📄 1 Page","📄 5 Pages","📄 10 Pages","📄 20+ Pages","🤔 Not Sure Yet"],
      askDetails:"Almost done! Anything else about your dream website — photos, any special feature you are excited about, or something Boss should know? (No worries if not, you can skip this)",
      skip:"⏭ Skip",
      summaryPerfect:"Perfect, all done! ✅ I've made one form message with all your details — this exact message will go to Boss:",
      summaryWord:"Form Message",
      summaryPrompt:"Tap the WhatsApp button below — this whole message will open in your WhatsApp for Boss, ready to go from your own number with all your details. 👇",
      waSend:"Send to Boss on WhatsApp", editDetails:"✏️ Change Details",
      waOpened:"WhatsApp is open with your form message ready — just tap Send there and it reaches Boss from your own number ✅ He'll reply soon. And hey, if anything else comes to mind, I'm right here!",
      greeting:"Wa-Alaikum-Assalam! 👋 Hey, I'm Sehar — so nice to meet you! How can I help you today?",
      thanks:"Aww, you're most welcome! 😊 That's what I'm here for. Anything else on your mind, just ask me.",
      timeReply:"Oh, we're pretty quick, honestly! We build fast websites — yours can be ready in as little as 10 hours ⚡ First we make a demo for you, you decide after seeing it, then we deal. The exact time depends on your requirement, but we'll never keep you waiting without telling you.",
      chatbotReply:"Yes, absolutely! 😊 This same chatbot can live on your website too — chatting with your visitors like a friend, answering their questions, collecting project details and leads, and sending everything to your WhatsApp. When you want to talk to Boss, just say so — I'll make a form message with your project details and put a WhatsApp button below it.",
      rowType:"Type", rowName:"Name", rowBusiness:"Business", rowService:"Service",
      rowDetails:"Details", rowPages:"Pages",
      intentWebsite:"Website Project", intentBoss:"Talk to Boss", intentPrice:"Price Quote", intentQuestion:"Question",
      waGreeting:"Assalam-o-Alaikum {business}! 👋\nI'm coming from your website chatbot (Sehar).",
      waClosingLead:"I want to start my website project. Please share the price and details. Thank you!",
      waClosingBoss:"Boss, please contact me and share the price and details. Thank you!",
      fbText:"Ooh, good question! Let me explain it simply, friend: we build websites for every kind of business — first we get to know your business, make a demo website for you, you approve it, then we build and launch it. Demo first, then we deal, so there's no pressure at all. If you meant something specific, tap one of these or tell me a little more — I'll answer right here, promise 😊",
      fbAbout:"🏢 About the Studio", fbServices:"🛠 Services", fbHow:"🔄 How It Works",
      fbOwner:"📩 Talk to Boss",
      infoServices:"🛠 What services do you offer?", infoHow:"🔄 How does it work?",
      infoDemo:"👀 Show me demos", infoWebsite:"🌐 I want a website",
      inputPlaceholder:"Type a message…",
      noContactNeeded:"Not at all, friend — I never ask for your WhatsApp number, Email or Instagram here. 😊 I only answer your questions. Only when you say you want to talk to Boss (or tap 'Boss Se Rabta Karo' / 'Website Banwani Hai') do I ask your name, business and what kind of website you want — then I make one form message and put a WhatsApp button below it, so it reaches Boss from your own number.",
      skipAck:"No worries at all, friend 😊 We can come back to that later.",
      flowAck:"Of course, friend 😊 That's exactly what we're doing.",
      resumeName:"And whenever you're ready, friend — what name shall I put on the form? No pressure at all, you can also skip it for now 😊",
      resumeBusiness:"And whenever you're ready — what type of business do you have? You can also skip this for now 😊",
      resumeService:"And whenever you're ready — what do you need from us? You can also skip this for now 😊",
      resumePages:"And whenever you're ready — how many pages would you like? You can also skip this for now 😊",
      resumeDetails:"And whenever you're ready — anything else Boss should know? No worries if not, you can skip this 😊",
      onlyWebsites:"Haha, that's not really our thing, friend — we build websites, and that's what we're good at 🌐 If you'd like, I can start your website project right here, or answer any question about how it works first. Your call!",
      askBusinessOnly:"And what type of business do you have? Tell me, I'm curious 😊",
      demoForYou:"Ooh, I have just the one for your kind of business — open it and have a look:",
      demoMore:"And here are a few more you might enjoy:",
      demoGallery:"Want to see them all? All 21 demo websites are right here:",
      contactIntro:"You can message Boss directly, friend — whichever way feels easiest for you:",
      contactOutro:"Just tell him a little about your business and he'll take it from there, don't worry. And if anything's still on your mind first, ask me — I'll clear it right here, that's what I'm here for 😊",
    },
    ru: {
      menuWebsite:"🌐 Website Banwani Hai",
      menuDemo:"👀 Demo Websites Dekho", menuAbout:"🏢 Studio Ke Baare Mein", menuWhy:"⭐ Humein Kyun Choose Karein?", menuContact:"📩 Boss Se Rabta Karo",
      menuPrice:"💬 Price / Quote Chahiye", menuQuestion:"❓ Kuch Aur Sawal",
      menuBack:"↩ Menu Par Wapas", menu:"↩ Menu", whatToDo:"Koi baat nahi, bilkul fikar na karein 😊 Ab bataein, aage kya karein, dost?",
      priceIntro:"Bohat acha sawal hai! Sach ye hai ke price har project ki requirement par depend karti hai, is liye main yahan andazay se price nahi batati — aap ko ghalat maloomat nahi dena chahti. Boss ko seedha message kar dein — WhatsApp, Email, Instagram ya Fiverr par — woh aapke project ki sahi price bata dega. Ya mujhe keh dein ke Boss se baat karni hai — main kuch project details poochh kar ek ready form message bana dungi, neeche WhatsApp button de dungi, aur woh message aapke apne number se Boss ko chala jayega. 👍",
      sawalIntro:"Bilkul, be-jhijhak pooch lein! Apna sawal yahin likh dein, main doston ki tarha khud jawab dungi 😊 Studio, services, demo, process — jo bhi zehen mein hai, pooch lein.",
      leadIntro:"Arre wah, bohat khoob! 🎉 Chaliye mil kar aapka website project shuru karte hain — main bas aapka naam, business aur ye poochhungi ke kaisi website chahiye. Phir aapki saari details ka ek ready form message bana kar neeche WhatsApp button de dungi, taake woh aapke apne number se Boss ko chala jaye. Aapka WhatsApp number, Email ya Instagram main bilkul nahi mangungi. Bilkul asaan hai!",
      bossIntro:"Bilkul dost! 😊 Boss se baat karne se pehle bas kuch chhoti si details de dein — aapka naam, business aur kaisi website chahiye — taake Boss ko sab kuch ek hi baar samajh aa jaye. Phir main ek ready form message bana kar neeche WhatsApp button de dungi; ek tap par woh aapke apne number se Boss ko chala jayega. Aapka WhatsApp number, Email ya Instagram main bilkul nahi mangungi.",
      demoIntro:"Oho, bohat acha faisla! Ye hamari demo websites hain — khol kar dekhein, har business type ke liye alag style hai, aap ko maza aayega 👀",
      demoOutro:"Koi style dil ko lag jaye to mujhe bata dein, aapke business ke liye waisa hi bana dein ge 😊 Aur bilkul pressure nahi — pehle aap ke liye demo banta hai, phir deal hoti hai.",
      demoMake:"🌐 Meri Website Banao",
      askName:"Sab se pehle to ye bataein — aapka naam kya hai, dost? 😊",
      askBusiness:"Aap se mil kar bohat khushi hui, {name}! 😊 Ab ye bataein, aapka business kis type ka hai?",
      types:["🍽 Restaurant / Cafe","🛍 Shop / Store","🦷 Clinic","💇 Salon","🎓 School","✨ Brand / Other"],
      askService:"Bohat khoob! Ab bataein, aapko hum se kya chahiye?",
      optsService:["🌐 New Website","🎨 Website Redesign","📄 Landing Page","🛍 Shopify Store","📝 WordPress Website","🤖 Website Chatbot"],
      askPages:"Website mein kitne pages chahiye? Ek choose kar lein, ya apna number likh dein 😊",
      pagesOpts:["📄 1 Page","📄 5 Pages","📄 10 Pages","📄 20+ Pages","🤔 Abhi Samajh Nahi"],
      askDetails:"Bas aakhri cheez! Apni pasandeeda website ke baare mein kuch aur bata dein — photos, koi khaas feature jo aap ko bohat pasand ho, ya koi baat jo Boss ko pata honi chahiye? (Na ho to koi baat nahi, skip bhi kar sakte hain)",
      skip:"⏭ Skip Karo",
      summaryPerfect:"Perfect, ho gaya! ✅ Maine aapki saari details ka ek form message bana diya hai — yehi message Boss ko jayega:",
      summaryWord:"Form Message",
      summaryPrompt:"Neeche WhatsApp button dabayein — ye poora message aapke WhatsApp mein Boss ke liye khul jayega, aur aapke apne number se saari details ke saath Boss ko chala jayega. 👇",
      waSend:"WhatsApp Se Boss Ko Bhejo", editDetails:"✏️ Details Badlo",
      waOpened:"WhatsApp khul gaya hai, aapka form message tayyar hai — wahan bas Send dabayein, woh aapke apne number se Boss ko pohanch jayega ✅ Boss jald jawab dega. Aur haan, kuch aur zehen mein aaye to main yahin hoon!",
      greeting:"Wa-Alaikum-Assalam! 👋 Hey, main Sehar hoon — aap se mil kar bohat khushi hui! Bataein, aaj main aapki kya madad kar sakti hoon?",
      thanks:"Arre, is mein shukriya ki kya baat hai! 😊 Main yahin isi liye hoon. Aur kuch zehen mein aaye to be-jhijhak pooch lein.",
      timeReply:"Sach bataoon to hum bohat fast hain! Hum fast websites banate hain — aapki website sirf 10 hours mein bhi tayyar ho sakti hai ⚡ Pehle aap ke liye demo banta hai, aap dekh kar decide karte hain, phir deal hoti hai. Exact time requirement par depend karta hai, lekin hum aap ko bina bataye intezaar kabhi nahi karwayenge.",
      chatbotReply:"Ji haan, bilkul! 😊 Yehi chatbot aapki website par bhi lag sakta hai — visitors se doston ki tarha baat karta hai, unke sawalon ke jawab deta hai, project ki details aur leads leta hai, aur sab kuch seedha aapke WhatsApp par bhej deta hai. Jab Boss se baat karni ho to bas keh dein — main aapki project details ka form message bana kar neeche WhatsApp button de dungi.",
      rowType:"Type", rowName:"Naam", rowBusiness:"Business", rowService:"Service",
      rowDetails:"Details", rowPages:"Pages",
      intentWebsite:"Website Project", intentBoss:"Boss Se Baat", intentPrice:"Price Quote", intentQuestion:"Sawal",
      waGreeting:"Assalam-o-Alaikum {business}! 👋\nMain aapki website ke chatbot (Sehar) se aa raha hoon.",
      waClosingLead:"Main apna website project shuru karna chahta hoon. Baraye meharbani price aur details bata dein. Shukriya!",
      waClosingBoss:"Boss, baraye meharbani mujh se rabta karke price aur details bata dein. Shukriya!",
      fbText:"Oho, bohat acha sawal hai! Main asaan lafzon mein samjhati hoon, dost: hum har tarah ke business ke liye websites banate hain — pehle aapka business samajhte hain, phir aapke liye demo website banate hain, aap approve karein to website bana kar live kar dete hain. Pehle demo, phir deal — bilkul koi pressure nahi. Agar aap kuch khaas poochna chahte hain to neeche se choose kar lein ya thoda aur bata dein — main yahin jawab dungi, wada 😊",
      fbAbout:"🏢 Studio Ke Baare Mein", fbServices:"🛠 Services Kya Hain?", fbHow:"🔄 Kaam Kaise Hota Hai?",
      fbOwner:"📩 Boss Se Baat Karo",
      infoServices:"🛠 Services Kya Kya Hain?", infoHow:"🔄 Kaam Kaise Hota Hai?",
      infoDemo:"👀 Demo Websites Dekho", infoWebsite:"🌐 Website Banwani Hai",
      inputPlaceholder:"Message likho…",
      noContactNeeded:"Bilkul bhi nahi, dost — main yahan aapka WhatsApp number, Email ya Instagram kabhi nahi mangti. 😊 Main bas aapke sawalon ke jawab deti hoon. Sirf jab aap kahein ke Boss se baat karni hai (ya 'Boss Se Rabta Karo' / 'Website Banwani Hai' choose karein) tab main aapka naam, business aur kaisi website chahiye, ye poochhti hoon — phir ek form message bana kar neeche WhatsApp button de deti hoon, taake woh aapke apne number se Boss ko chala jaye.",
      skipAck:"Koi baat nahi dost 😊 Ye baad mein bhi bata sakte hain.",
      flowAck:"Bilkul dost 😊 Hum wahi kar rahe hain.",
      resumeName:"Aur haan dost, jab aap tayyar hon — form par naam kya likhoon? Bilkul pressure nahi, chahein to abhi skip bhi kar sakte hain 😊",
      resumeBusiness:"Aur jab aap tayyar hon — aapka business kis type ka hai? Chahein to abhi skip bhi kar sakte hain 😊",
      resumeService:"Aur jab aap tayyar hon — aapko hum se kya chahiye? Chahein to abhi skip bhi kar sakte hain 😊",
      resumePages:"Aur jab aap tayyar hon — website mein kitne pages chahiye? Chahein to abhi skip bhi kar sakte hain 😊",
      resumeDetails:"Aur jab aap tayyar hon — kuch aur hai jo Boss ko pata hona chahiye? Na ho to koi baat nahi, skip bhi kar sakte hain 😊",
      onlyWebsites:"Haha, ye to hamara kaam nahi hai dost — hum websites banate hain, aur yehi kaam hum bohat achay se karte hain 🌐 Chahein to main yahin aapka website project shuru kar dun, ya pehle jo poochna hai pooch lein. Faisla aapka hai!",
      askBusinessOnly:"Aur aapka business kis type ka hai? Bataein na, mujhe jaanna hai 😊",
      demoForYou:"Oho, aap ke business ke liye to mere paas bilkul perfect demo hai — khol kar dekhein:",
      demoMore:"Aur ye kuch aur demos hain, ye bhi pasand aayenge:",
      demoGallery:"Saare dekhne hain? Saari 21 demo websites yahan hain:",
      contactIntro:"Aap Boss ko seedha message kar sakte hain dost — jo tareeqa aap ko sab se asaan lage:",
      contactOutro:"Bas apne business ke baare mein thoda sa bata dein, baaki Boss khud sambhal lega, fikar na karein. Aur pehle koi doubt zehen mein hai to mujh se pooch lein — main yahin clear kar dungi, main hoon hi isi liye 😊",
    },
    ur: {
      menuWebsite:"🌐 ویب سائٹ بنوانی ہے",
      menuDemo:"👀 ڈیمو ویب سائٹس دیکھیں", menuAbout:"🏢 اسٹوڈیو کے بارے میں", menuWhy:"⭐ ہمیں کیوں منتخب کریں؟", menuContact:"📩 باس سے رابطہ کریں",
      menuPrice:"💬 قیمت / کوٹ چاہیے", menuQuestion:"❓ کوئی اور سوال",
      menuBack:"↩ مینو پر واپس", menu:"↩ مینو", whatToDo:"کوئی بات نہیں، بالکل فکر نہ کریں 😊 اب بتائیں، آگے کیا کریں، دوست؟",
      priceIntro:"بہت اچھا سوال ہے! سچ یہ ہے کہ قیمت ہر پروجیکٹ کی ضرورت پر منحصر ہوتی ہے، اس لیے میں یہاں اندازے سے قیمت نہیں بتاتی — آپ کو غلط معلومات نہیں دینا چاہتی۔ باس کو سیدھا پیغام کر دیں — واٹس ایپ، ای میل، انسٹاگرام یا فائیور پر — وہ آپ کے پروجیکٹ کی صحیح قیمت بتا دے گا۔ یا مجھے کہہ دیں کہ باس سے بات کرنی ہے — میں کچھ پروجیکٹ تفصیلات پوچھ کر ایک تیار فارم پیغام بنا دوں گی، نیچے واٹس ایپ بٹن دے دوں گی، اور وہ پیغام آپ کے اپنے نمبر سے باس کو چلا جائے گا۔ 👍",
      sawalIntro:"بالکل، بے جھجھک پوچھ لیں! اپنا سوال یہیں لکھ دیں، میں دوستوں کی طرح خود جواب دوں گی 😊 اسٹوڈیو، سروسز، ڈیمو، طریقہ کار — جو بھی ذہن میں ہے، پوچھ لیں۔",
      leadIntro:"ارے واہ، بہت خوب! 🎉 چلیے مل کر آپ کا ویب سائٹ پروجیکٹ شروع کرتے ہیں — میں بس آپ کا نام، بزنس اور یہ پوچھوں گی کہ کیسی ویب سائٹ چاہیے۔ پھر آپ کی ساری تفصیلات کا ایک تیار فارم پیغام بنا کر نیچے واٹس ایپ بٹن دے دوں گی تاکہ وہ آپ کے اپنے نمبر سے باس کو چلا جائے۔ آپ کا واٹس ایپ نمبر، ای میل یا انسٹاگرام میں بالکل نہیں مانگوں گی۔ بالکل آسان ہے!",
      bossIntro:"بالکل دوست! 😊 باس سے بات کرنے سے پہلے بس کچھ چھوٹی سی تفصیلات دے دیں — آپ کا نام، بزنس اور کیسی ویب سائٹ چاہیے — تاکہ باس کو سب کچھ ایک ہی بار سمجھ آ جائے۔ پھر میں ایک تیار فارم پیغام بنا کر نیچے واٹس ایپ بٹن دے دوں گی؛ ایک ٹیپ پر وہ آپ کے اپنے نمبر سے باس کو چلا جائے گا۔ آپ کا واٹس ایپ نمبر، ای میل یا انسٹاگرام میں بالکل نہیں مانگوں گی۔",
      demoIntro:"اوہو، بہت اچھا فیصلہ! یہ ہماری ڈیمو ویب سائٹس ہیں — کھول کر دیکھیں، ہر بزنس کے لیے الگ اسٹائل ہے، آپ کو مزہ آئے گا 👀",
      demoOutro:"کوئی اسٹائل دل کو لگ جائے تو مجھے بتا دیں، آپ کے بزنس کے لیے ویسا ہی بنا دیں گے 😊 اور بالکل دباؤ نہیں — پہلے آپ کے لیے ڈیمو بنتا ہے، پھر ڈیل ہوتی ہے۔",
      demoMake:"🌐 میری ویب سائٹ بنائیں",
      askName:"سب سے پہلے تو یہ بتائیں — آپ کا نام کیا ہے، دوست؟ 😊",
      askBusiness:"آپ سے مل کر بہت خوشی ہوئی، {name}! 😊 اب یہ بتائیں، آپ کا بزنس کس قسم کا ہے؟",
      types:["🍽 ریسٹورنٹ / کیفے","🛍 دکان / اسٹور","🦷 کلینک","💇 سیلون","🎓 اسکول","✨ برانڈ / دیگر"],
      askService:"بہت خوب! اب بتائیں، آپ کو ہم سے کیا چاہیے؟",
      optsService:["🌐 نئی ویب سائٹ","🎨 ویب سائٹ ری ڈیزائن","📄 لینڈنگ پیج","🛍 شاپیفائی اسٹور","📝 ورڈپریس ویب سائٹ","🤖 ویب سائٹ چیٹ بوٹ"],
      askPages:"ویب سائٹ میں کتنے پیجز چاہیے؟ ایک منتخب کر لیں، یا اپنا نمبر لکھ دیں 😊",
      pagesOpts:["📄 1 پیج","📄 5 پیجز","📄 10 پیجز","📄 20+ پیجز","🤔 ابھی سمجھ نہیں"],
      askDetails:"بس آخری چیز! اپنی پسندیدہ ویب سائٹ کے بارے میں کچھ اور بتا دیں — تصاویر، کوئی خاص فیچر جو آپ کو بہت پسند ہو، یا کوئی بات جو باس کو پتا ہونی چاہیے؟ (نہ ہو تو کوئی بات نہیں، چھوڑ بھی سکتے ہیں)",
      skip:"⏭ چھوڑیں",
      summaryPerfect:"بہترین، ہو گیا! ✅ میں نے آپ کی ساری تفصیلات کا ایک فارم پیغام بنا دیا ہے — یہی پیغام باس کو جائے گا:",
      summaryWord:"فارم پیغام",
      summaryPrompt:"نیچے واٹس ایپ بٹن دبائیں — یہ پورا پیغام آپ کے واٹس ایپ میں باس کے لیے کھل جائے گا، اور آپ کے اپنے نمبر سے ساری تفصیلات کے ساتھ باس کو چلا جائے گا۔ 👇",
      waSend:"واٹس ایپ سے باس کو بھیجیں", editDetails:"✏️ تفصیلات بدلیں",
      waOpened:"واٹس ایپ کھل گیا ہے، آپ کا فارم پیغام تیار ہے — وہاں بس Send دبائیں، وہ آپ کے اپنے نمبر سے باس کو پہنچ جائے گا ✅ باس جلد جواب دے گا۔ اور ہاں، کچھ اور ذہن میں آئے تو میں یہیں ہوں!",
      greeting:"وعلیکم السلام! 👋 میں سہر ہوں — آپ سے مل کر بہت خوشی ہوئی! بتائیں، آج میں آپ کی کیا مدد کر سکتی ہوں؟",
      thanks:"ارے، اس میں شکریہ کی کیا بات ہے! 😊 میں یہیں اسی لیے ہوں۔ اور کچھ ذہن میں آئے تو بے جھجھک پوچھ لیں۔",
      timeReply:"سچ بتاؤں تو ہم بہت تیز ہیں! ہم تیز ویب سائٹس بناتے ہیں — آپ کی ویب سائٹ صرف 10 گھنٹوں میں بھی تیار ہو سکتی ہے ⚡ پہلے آپ کے لیے ڈیمو بنتا ہے، آپ دیکھ کر فیصلہ کرتے ہیں، پھر ڈیل ہوتی ہے۔ اصل وقت ضرورت پر منحصر ہے، لیکن ہم آپ کو بغیر بتائے انتظار کبھی نہیں کروائیں گے۔",
      chatbotReply:"جی ہاں، بالکل! 😊 یہی چیٹ بوٹ آپ کی ویب سائٹ پر بھی لگ سکتا ہے — وزٹرز سے دوستوں کی طرح بات کرتا ہے، ان کے سوالوں کے جواب دیتا ہے، سوالوں کے جواب دیتا ہے، اور جب وزٹر آپ سے بات کرنا چاہے تو اس کی تفصیلات کا ایک فارم پیغام بنا کر نیچے واٹس ایپ بٹن دے دیتا ہے — ایک ٹیپ پر وہ وزٹر کے اپنے نمبر سے آپ کو آ جاتا ہے۔ جب باس سے بات کرنی ہو تو بس کہہ دیں — میں آپ کی پروجیکٹ تفصیلات کا فارم پیغام بنا کر نیچے واٹس ایپ بٹن دے دوں گی۔",
      rowType:"قسم", rowName:"نام", rowBusiness:"بزنس", rowService:"سروس",
      rowDetails:"تفصیلات", rowPages:"پیجز",
      intentWebsite:"ویب سائٹ پروجیکٹ", intentBoss:"باس سے بات", intentPrice:"قیمت کوٹ", intentQuestion:"سوال",
      waGreeting:"السلام علیکم {business}! 👋\nمیں آپ کی ویب سائٹ کے چیٹ بوٹ (سہر) سے آ رہا ہوں۔",
      waClosingLead:"میں اپنا ویب سائٹ پروجیکٹ شروع کرنا چاہتا ہوں۔ برائے مہربانی قیمت اور تفصیلات بتا دیں۔ شکریہ!",
      waClosingBoss:"باس، برائے مہربانی مجھ سے رابطہ کر کے قیمت اور تفصیلات بتا دیں۔ شکریہ!",
      fbText:"اوہو، بہت اچھا سوال ہے! میں آسان لفظوں میں سمجھاتی ہوں، دوست: ہم ہر طرح کے بزنس کے لیے ویب سائٹس بناتے ہیں — پہلے آپ کا بزنس سمجھتے ہیں، پھر آپ کے لیے ڈیمو ویب سائٹ بناتے ہیں، آپ منظور کریں تو ویب سائٹ بنا کر لائیو کر دیتے ہیں۔ یعنی پہلے ڈیمو، پھر ڈیل — بالکل کوئی دباؤ نہیں۔ اگر آپ کچھ خاص پوچھنا چاہتے ہیں تو نیچے سے منتخب کر لیں یا تھوڑا اور بتا دیں — میں یہیں جواب دوں گی، وعدہ 😊",
      fbAbout:"🏢 اسٹوڈیو کے بارے میں", fbServices:"🛠 سروسز کیا ہیں؟", fbHow:"🔄 کام کیسے ہوتا ہے؟",
      fbOwner:"📩 باس سے بات کریں",
      infoServices:"🛠 سروسز کیا کیا ہیں؟", infoHow:"🔄 کام کیسے ہوتا ہے؟",
      infoDemo:"👀 ڈیمو ویب سائٹس دیکھیں", infoWebsite:"🌐 ویب سائٹ بنوانی ہے",
      inputPlaceholder:"پیغام لکھیں…",
      noContactNeeded:"بالکل بھی نہیں، دوست — میں یہاں آپ کا واٹس ایپ نمبر، ای میل یا انسٹاگرام کبھی نہیں مانگتی۔ 😊 میں بس آپ کے سوالوں کے جواب دیتی ہوں۔ صرف جب آپ کہیں کہ باس سے بات کرنی ہے (یا 'باس سے رابطہ کریں' / 'ویب سائٹ بنوانی ہے' منتخب کریں) تب میں آپ کا نام، بزنس اور کیسی ویب سائٹ چاہیے، یہ پوچھتی ہوں — پھر ایک فارم پیغام بنا کر نیچے واٹس ایپ بٹن دے دیتی ہوں تاکہ وہ آپ کے اپنے نمبر سے باس کو چلا جائے۔",
      skipAck:"کوئی بات نہیں دوست 😊 یہ بعد میں بھی بتا سکتے ہیں۔",
      flowAck:"بالکل دوست 😊 ہم وہی کر رہے ہیں۔",
      resumeName:"اور ہاں دوست، جب آپ تیار ہوں — فارم پر نام کیا لکھوں؟ بالکل دباؤ نہیں، چاہیں تو ابھی چھوڑ بھی سکتے ہیں 😊",
      resumeBusiness:"اور جب آپ تیار ہوں — آپ کا بزنس کس قسم کا ہے؟ چاہیں تو ابھی چھوڑ بھی سکتے ہیں 😊",
      resumeService:"اور جب آپ تیار ہوں — آپ کو ہم سے کیا چاہیے؟ چاہیں تو ابھی چھوڑ بھی سکتے ہیں 😊",
      resumePages:"اور جب آپ تیار ہوں — ویب سائٹ میں کتنے پیجز چاہیے؟ چاہیں تو ابھی چھوڑ بھی سکتے ہیں 😊",
      resumeDetails:"اور جب آپ تیار ہوں — کچھ اور ہے جو باس کو پتا ہونا چاہیے؟ نہ ہو تو کوئی بات نہیں، چھوڑ بھی سکتے ہیں 😊",
      onlyWebsites:"ہاہا، یہ تو ہمارا کام نہیں ہے دوست — ہم ویب سائٹس بناتے ہیں، اور یہی کام ہم بہت اچھے سے کرتے ہیں 🌐 چاہیں تو میں یہیں آپ کا ویب سائٹ پروجیکٹ شروع کر دوں، یا پہلے جو پوچھنا ہے پوچھ لیں۔ فیصلہ آپ کا ہے!",
      askBusinessOnly:"اور آپ کا بزنس کس قسم کا ہے؟ بتائیں نا، مجھے جاننا ہے 😊",
      demoForYou:"اوہو، آپ کے بزنس کے لیے تو میرے پاس بالکل پرفیکٹ ڈیمو ہے — کھول کر دیکھیں:",
      demoMore:"اور یہ کچھ اور ڈیموز ہیں، یہ بھی پسند آئیں گے:",
      demoGallery:"سارے دیکھنے ہیں؟ ساری 21 ڈیمو ویب سائٹس یہاں ہیں:",
      contactIntro:"آپ باس کو سیدھا پیغام کر سکتے ہیں دوست — جو طریقہ آپ کو سب سے آسان لگے:",
      contactOutro:"بس اپنے بزنس کے بارے میں تھوڑا سا بتا دیں، باقی باس خود سنبھال لے گا، فکر نہ کریں۔ اور پہلے کوئی شک ذہن میں ہے تو مجھ سے پوچھ لیں — میں یہیں واضح کر دوں گی، میں ہوں ہی اسی لیے 😊",
    }
  };
  /* Har topic ke RELATED option labels — jo sawal, waisay options */
  var OPT = {
    en: {
      shopify:"🛍 What is Shopify?", wordpress:"📝 What is WordPress?",
      figma:"🎨 Figma to WordPress?", chatbot:"🤖 What is a Chatbot?",
      chatbotStart:"🤖 Put a Chatbot on My Website",
      clinicDemo:"🦷 Clinic Demo", restDemo:"🍽 Restaurant Demo", shopDemo:"🛍 Shop Demo",
      salonDemo:"💇 Salon Demo", schoolDemo:"🎓 School Demo", shopifyDemo:"🛒 Shopify Demo",
      howLong:"⏰ How Long Will It Take?", changes:"🎨 Can I Change Things Later?",
      domain:"🌐 Domain / Hosting?", payment:"🤝 How Does Payment Work?",
      google:"🔍 How Will Customers Find Me on Google?",
      look:"👀 What Will My Website Look Like?", whyWeb:"💡 Why Do I Need a Website?",
      wa:"💬 WhatsApp Boss", email:"✉️ Email Boss", insta:"📸 Boss on Instagram",
      fiverr:"🧑‍💻 Hire on Fiverr",
      opened:"Done, I've opened that for you 😊 Just say hello to Boss there and tell him a little about your business. And if anything else is on your mind, I'm right here!",
      ack:"Perfect 😊 I'm glad that makes sense, friend. Anything else on your mind? Ask me freely, or pick one of these:"
    },
    ru: {
      shopify:"🛍 Shopify Kya Hota Hai?", wordpress:"📝 WordPress Kya Hota Hai?",
      figma:"🎨 Figma to WordPress Kya Hai?", chatbot:"🤖 Chatbot Kya Hota Hai?",
      chatbotStart:"🤖 Meri Website Par Chatbot Lagao",
      clinicDemo:"🦷 Clinic Ka Demo", restDemo:"🍽 Restaurant Ka Demo", shopDemo:"🛍 Shop Ka Demo",
      salonDemo:"💇 Salon Ka Demo", schoolDemo:"🎓 School Ka Demo", shopifyDemo:"🛒 Shopify Ka Demo",
      howLong:"⏰ Kitna Time Lagega?", changes:"🎨 Baad Mein Change Ho Sakta Hai?",
      domain:"🌐 Domain / Hosting Kya Hai?", payment:"🤝 Payment Kaise Hogi?",
      google:"🔍 Google Par Customers Kaise Milenge?",
      look:"👀 Meri Website Kaisi Hogi?", whyWeb:"💡 Website Kyun Zaroori Hai?",
      wa:"💬 Boss Ko WhatsApp Karo", email:"✉️ Boss Ko Email Karo", insta:"📸 Boss Ka Instagram",
      fiverr:"🧑‍💻 Fiverr Par Hire Karo",
      opened:"Ho gaya, maine aap ke liye khol diya hai 😊 Wahan Boss ko salam karke apne business ke baare mein thoda sa bata dein. Aur kuch zehen mein ho to main yahin hoon!",
      ack:"Perfect 😊 Khushi hui ke baat samajh aa gayi, dost. Aur kuch zehen mein hai? Be-jhijhak pooch lein, ya in mein se choose kar lein:"
    },
    ur: {
      shopify:"🛍 شاپیفائی کیا ہوتا ہے؟", wordpress:"📝 ورڈپریس کیا ہوتا ہے؟",
      figma:"🎨 فگما ٹو ورڈپریس کیا ہے؟", chatbot:"🤖 چیٹ بوٹ کیا ہوتا ہے؟",
      chatbotStart:"🤖 میری ویب سائٹ پر چیٹ بوٹ لگائیں",
      clinicDemo:"🦷 کلینک کا ڈیمو", restDemo:"🍽 ریسٹورنٹ کا ڈیمو", shopDemo:"🛍 دکان کا ڈیمو",
      salonDemo:"💇 سیلون کا ڈیمو", schoolDemo:"🎓 اسکول کا ڈیمو", shopifyDemo:"🛒 شاپیفائی کا ڈیمو",
      howLong:"⏰ کتنا وقت لگے گا؟", changes:"🎨 بعد میں تبدیلی ہو سکتی ہے؟",
      domain:"🌐 ڈومین / ہوسٹنگ کیا ہے؟", payment:"🤝 ادائیگی کیسے ہوگی؟",
      google:"🔍 گوگل پر کسٹمرز کیسے ملیں گے؟",
      look:"👀 میری ویب سائٹ کیسی ہوگی؟", whyWeb:"💡 ویب سائٹ کیوں ضروری ہے؟",
      wa:"💬 باس کو واٹس ایپ کریں", email:"✉️ باس کو ای میل کریں", insta:"📸 باس کا انسٹاگرام",
      fiverr:"🧑‍💻 فائیور پر ہائر کریں",
      opened:"ہو گیا، میں نے آپ کے لیے کھول دیا ہے 😊 وہاں باس کو سلام کر کے اپنے بزنس کے بارے میں تھوڑا سا بتا دیں۔ اور کچھ ذہن میں ہو تو میں یہیں ہوں!",
      ack:"بہترین 😊 خوشی ہوئی کہ بات سمجھ آ گئی، دوست۔ اور کچھ ذہن میں ہے؟ بے جھجھک پوچھ لیں، یا ان میں سے منتخب کر لیں:"
    }
  };
  function O(k){ return (OPT[lang()] && OPT[lang()][k]) || OPT.en[k] || k; }
  function lang(){ return (state && state.lang) || "en"; }
  function T(k){ return (STR[lang()] && STR[lang()][k]) || STR.en[k] || k; }
  function TF(k, vars){
    var s = T(k);
    Object.keys(vars || {}).forEach(function(key){ s = s.split("{"+key+"}").join(vars[key]); });
    return s;
  }
  function detectLang(text){
    var urduChars = (String(text).match(/[\u0600-\u06FF]/g) || []).length;
    if (urduChars >= 2) return "ur";
    var t = " " + String(text).toLowerCase().replace(/[^a-z]+/g, " ") + " ";
    var ru = [" kya "," kaise "," kaisi "," kyun "," hai "," ha "," hogi "," hoga "," zaroori ",
      " pehla "," pehle "," batao "," bata "," mujhe "," chahiye "," banwani "," banwana ",
      " banati "," banate "," aap "," tum "," mera "," meri "," nahi "," bhi "," aur "," mein ",
      " wala "," wali "," karte "," hota "," liye "," dein "," sakte "," sakta "," sakti ",
      " acha "," theek "," shukriya "," salam "," hoon "," karna "," karo "," dikhao "," kiss "," liya "];
    var en = [" what "," how "," why "," when "," where "," which "," who "," please ",
      " thank "," thanks "," want "," need "," show me "," tell me "," hello "," hi "," price "];
    var rs = 0, es = 0, i;
    for (i=0;i<ru.length;i++) if (t.indexOf(ru[i]) > -1) rs++;
    for (i=0;i<en.length;i++) if (t.indexOf(en[i]) > -1) es++;
    if (rs > es) return "ru";
    if (es > rs) return "en";
    return null;
  }
  function intentLabel(intent){
    if (intent === "Website / Lead") return T("intentWebsite");
    if (intent === "Boss Talk") return T("intentBoss");
    if (intent === "Price Quote") return T("intentPrice");
    if (intent === "Sawal") return T("intentQuestion");
    return intent;
  }

  var MENU = [
    { labelKey:"menuWebsite", intent:"Website / Lead" },
    { labelKey:"menuDemo", intent:"demo" },
    { labelKey:"menuAbout", intent:"about" },
    { labelKey:"menuWhy", intent:"why" },
    { labelKey:"menuContact", intent:"contact" },
    { labelKey:"menuPrice", intent:"Price Quote" },
    { labelKey:"menuQuestion", intent:"Sawal" }
  ];
  function showMenu(){
    state.step = "menu";
    setQuick(MENU.map(function (m) {
      return { label: T(m.labelKey), go: function () { startIntent(m.intent); } };
    }));
  }
  function backBtn(){
    return { label: T("menuBack"), cls: "rwc-ghost",
      go: function () { bot(T("whatToDo")).then(showMenu); } };
  }
  function startProjectBtn(){
    return { label: T("infoWebsite"), go: function () { startIntent("Website / Lead"); } };
  }
  var STUDIO_EMAIL = "ruffy18121618@gmail.com";
  var STUDIO_INSTAGRAM = "https://www.instagram.com/ruffy_web_studio/";
  var STUDIO_FIVERR = "https://www.fiverr.com/users/ruffy_web_studi";
  function prettyWa(){
    if (WHATSAPP.indexOf("92") === 0 && WHATSAPP.length === 12)
      return "+92 " + WHATSAPP.slice(2,5) + " " + WHATSAPP.slice(5);
    return "+" + WHATSAPP;
  }
  function contactHtml(){
    return esc(T("contactIntro")) + "\n" +
      '• WhatsApp: <a href="https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent("Assalam-o-Alaikum " + BUSINESS + "! Main apna website project shuru karna chahta hoon.")+'" target="_blank" rel="noopener">'+esc(prettyWa())+'</a>\n' +
      '• Email: <a href="mailto:'+STUDIO_EMAIL+'">'+STUDIO_EMAIL+'</a>\n' +
      '• Instagram: <a href="'+STUDIO_INSTAGRAM+'" target="_blank" rel="noopener">@ruffy_web_studio</a>\n' +
      '• Fiverr: <a href="'+STUDIO_FIVERR+'" target="_blank" rel="noopener">Hire on Fiverr</a>\n\n' +
      esc(T("contactOutro"));
  }
  function showContact(resume){
    botHtml(contactHtml()).then(function () {
      if (resume) resumeStep();
      else { state.step = "menu"; setQuick(relatedOptions("contact")); }
    });
  }
  function contactBtn(){
    return { label: T("menuContact"), go: function () { startIntent("Boss Talk"); } };
  }
  /* ===== Sawal se RELATED options — har topic ke apne options, ek hi fixed set nahi =====
     Services ka sawal -> service options, demo ka -> demo options,
     price/contact ka -> contact options, process ka -> process options. */
  function qBtn(label, query){
    return { label: label, go: function () { state.step = "menu"; answerKnowledge(query); } };
  }
  function demoBtn(label, keyword){
    return { label: label, go: function () { showDemos(keyword, false); } };
  }
  function linkBtn(label, url){
    return { label: label, go: function () {
      state.step = "menu";
      window.open(url, "_blank", "noopener");
      bot(O("opened")).then(function () { setQuick(relatedOptions("contact")); });
    } };
  }
  function priceBtn(){
    return { label: T("menuPrice"), go: function () {
      state.step = "menu";
      bot(T("priceIntro")).then(function () { setQuick(relatedOptions("price")); });
    } };
  }
  function timeBtn(){
    return { label: O("howLong"), go: function () {
      state.step = "menu";
      bot(T("timeReply")).then(function () { setQuick(relatedOptions("time")); });
    } };
  }
  function chatbotStartBtn(){
    return { label: O("chatbotStart"), go: function () {
      state.d.service = "Website Chatbot"; startIntent("Website / Lead");
    } };
  }
  function relatedOptions(topic, arg){
    var services = qBtn(T("infoServices"), "services kya kya hain");
    var how = qBtn(T("infoHow"), "kaam kaise hota hai");
    var demo = demoBtn(T("infoDemo"), "");
    var why = qBtn(T("menuWhy"), "why choose");
    var about = qBtn(T("menuAbout"), "studio ke baare mein");
    var start = startProjectBtn();
    var contact = contactBtn();
    var wa = linkBtn(O("wa"), "https://wa.me/" + WHATSAPP + "?text=" +
      encodeURIComponent("Assalam-o-Alaikum " + BUSINESS + "! Main apna website project shuru karna chahta hoon."));
    var email = linkBtn(O("email"), "mailto:" + STUDIO_EMAIL);
    var insta = linkBtn(O("insta"), STUDIO_INSTAGRAM);
    var fiverr = linkBtn(O("fiverr"), STUDIO_FIVERR);
    var clinicDemo = demoBtn(O("clinicDemo"), "clinic demo dikhao");
    var restDemo = demoBtn(O("restDemo"), "restaurant demo dikhao");
    var shopDemo = demoBtn(O("shopDemo"), "shop demo dikhao");
    var salonDemo = demoBtn(O("salonDemo"), "salon demo dikhao");
    var schoolDemo = demoBtn(O("schoolDemo"), "school demo dikhao");
    switch(topic){
      case "services":
        return [qBtn(O("shopify"), "shopify kya hai"), qBtn(O("wordpress"), "wordpress kya hai"),
          qBtn(O("figma"), "figma kya hai"), qBtn(O("chatbot"), "chatbot kya hai"), demo, start];
      case "demo": {
        var all = [{t:"Clinic", b:clinicDemo}, {t:"Restaurant", b:restDemo},
          {t:"Shop / Jewellery", b:shopDemo}, {t:"Salon", b:salonDemo}, {t:"School", b:schoolDemo}];
        var list = all.filter(function (x) { return x.t !== arg; }).map(function (x) { return x.b; });
        list.push({ label: T("demoMake"), go: function () { startIntent("Website / Lead"); } });
        return list;
      }
      case "price":
        return [wa, email, insta, fiverr, start, how];
      case "contact":
        return [wa, email, insta, fiverr, start, backBtn()];
      case "process":
        return [demo, timeBtn(), qBtn(O("changes"), "change ho sakta hai"),
          qBtn(O("payment"), "payment kaise hogi"), qBtn(O("look"), "website kaise hogi"), start];
      case "about": case "who": case "chat":
        return [services, why, demo, how, contact, start];
      case "why":
        return [demo, services, how, priceBtn(), start, contact];
      case "whyWeb":
        return [why, qBtn(O("google"), "google par kaise aaye"), demo,
          qBtn(O("look"), "website kaise hogi"), start];
      case "look":
        return [demo, qBtn(O("changes"), "change ho sakta hai"), how, services, start];
      case "bizTypes":
        return [clinicDemo, restDemo, shopDemo, salonDemo, schoolDemo, start];
      case "domain":
        return [qBtn(O("payment"), "payment kaise hogi"), how, priceBtn(), contact, start];
      case "payment":
        return [priceBtn(), how, demo, contact, start];
      case "google":
        return [qBtn(O("whyWeb"), "website kyun zaroori hai"), why, demo,
          qBtn(O("look"), "website kaise hogi"), start];
      case "changes":
        return [qBtn(O("look"), "website kaise hogi"), demo, how, start, contact];
      case "shopify":
        return [demoBtn(O("shopifyDemo"), "shopify demo dikhao"), services,
          qBtn(O("wordpress"), "wordpress kya hai"), start, contact];
      case "wordpress":
        return [services, qBtn(O("figma"), "figma kya hai"), demo, start, contact];
      case "figma":
        return [qBtn(O("wordpress"), "wordpress kya hai"), services, demo, start];
      case "chatbot":
        return [chatbotStartBtn(), services, demo, contact, start];
      case "time":
        return [how, demo, start, contact];
      case "question":
        return [services, demo, how, why, priceBtn()];
      case "fallback":
        return [about, services, how, demo, why,
          { label: T("fbOwner"), cls: "rwc-ghost", go: function () {
            var q = arg || "";
            startIntent("Boss Talk");
            if (q) state.d.details = q;
          } }];
      default:
        return [about, services, how, demo, why, contact];
    }
  }

  function demoLink(d){
    return '• <a href="'+d.url+'" target="_blank" rel="noopener">'+esc(d.name)+' — '+esc(d.type)+' Demo</a>';
  }
  function showDemos(text, resume){
    var m = matchedDemo(text) || matchedDemo(state.d.businessType);
    var main = DEMOS.slice(0, 5);
    var gallery = "\n\n" + esc(T("demoGallery")) +
      '\n• <a href="'+DEMO_GALLERY+'" target="_blank" rel="noopener">Ruffy Web Studio — Demo Websites</a>';
    var html;
    if (m){
      var others = main.filter(function (d) { return d !== m; }).slice(0, 3);
      html = esc(T("demoForYou")) + "\n" + demoLink(m) +
        "\n\n" + esc(T("demoMore")) + "\n" + others.map(demoLink).join("\n") +
        gallery + "\n\n" + esc(T("demoOutro"));
    } else {
      html = esc(T("demoIntro")) + "\n" + main.map(demoLink).join("\n") +
        gallery + "\n\n" + esc(T("demoOutro"));
    }
    botHtml(html).then(function () {
      if (resume){ resumeStep(); return; }
      state.step = "menu";
      setQuick(relatedOptions("demo", m ? m.type : ""));
    });
  }
  function startIntent(intent){
    if (intent === "demo"){ showDemos("", false); return; }
    if (intent === "about"){ state.step = "menu"; answerKnowledge("studio ke baare mein batao"); return; }
    if (intent === "why"){ state.step = "menu"; answerKnowledge("why choose"); return; }
    if (intent === "contact") intent = "Boss Talk";
    state.d.intent = intent;
    if (intent === "Price Quote"){
      bot(T("priceIntro")).then(function () {
        state.step = "menu";
        setQuick(relatedOptions("price"));
      });
    } else if (intent === "Sawal"){
      bot(T("sawalIntro")).then(function () {
        state.step = "freeQuestion";
        setQuick(relatedOptions("question").concat([backBtn()]));
      });
    } else bot(T(intent === "Boss Talk" ? "bossIntro" : "leadIntro")).then(askNextMissing);
  }
  /* Jo detail mil chuki hai ya skip ho chuki hai, woh dobara nahi mangi jati —
     visitor beech mein chala jaye to wapas wahin se shuru hota hai */
  function askNextMissing(){
    if (!state.d.name && !state.skipped.name) askName();
    else if (!state.d.businessType && !state.skipped.businessType) askBusiness();
    else if (!state.d.service && !state.skipped.service) askService();
    else if (!state.d.pages && !state.skipped.pages) askPages();
    else if (!state.askedDetails) askDetails();
    else showSummary();
  }
  function nameButtons(){ setQuick([skipBtn("name")]); }
  function askName(){ state.step = "name"; bot(T("askName")).then(nameButtons); }
  function businessButtons(){
    setQuick(T("types").map(function (t) {
      return { label: t, go: function () { state.d.businessType = t.replace(/^\S+\s/, ""); askNextMissing(); } };
    }).concat([skipBtn("businessType")]));
  }
  function askBusiness(){
    state.step = "businessType";
    var nm = state.d.name;
    bot(nm && nm.length <= 30 ? TF("askBusiness", {name: nm}) : T("askBusinessOnly")).then(businessButtons);
  }
  function serviceButtons(){
    setQuick(T("optsService").map(function (o) {
      return { label: o, go: function () { state.d.service = o.replace(/^\S+\s/, ""); askNextMissing(); } };
    }).concat([skipBtn("service")]));
  }
  function askService(){
    state.step = "service";
    bot(T("askService")).then(serviceButtons);
  }
  function pagesButtons(){
    setQuick(T("pagesOpts").map(function (o) {
      return { label: o, go: function () { state.d.pages = o.replace(/^\S+\s/, ""); askNextMissing(); } };
    }).concat([skipBtn("pages")]));
  }
  function askPages(){
    state.step = "pages";
    bot(T("askPages")).then(pagesButtons);
  }
  function detailsQuick(){
    setQuick([{ label: T("skip"), cls: "rwc-ghost", go: function () { showSummary(); } }]);
  }
  function askDetails(){
    state.step = "details";
    state.askedDetails = true;
    bot(T("askDetails")).then(detailsQuick);
  }
  function resumeStep(){
    /* jawab ke baad pending detail sirf ek baar, narmi se — wahi demand dohrana nahi */
    var s = state.step;
    if (s === "name"){ bot(T("resumeName")).then(nameButtons); }
    else if (s === "businessType"){ bot(T("resumeBusiness")).then(businessButtons); }
    else if (s === "service"){ bot(T("resumeService")).then(serviceButtons); }
    else if (s === "pages"){ bot(T("resumePages")).then(pagesButtons); }
    else if (s === "details"){ bot(T("resumeDetails")).then(detailsQuick); }
    else { showMenu(); }
  }
  function parseName(text){
    var s = String(text).trim().replace(/[.!؟?]+$/, "");
    s = s.split(/[,;،]/)[0].trim();
    for (var i=0;i<3;i++)
      s = s.replace(/^(assalam[- ]o[- ]alaikum|salam|hello|hi|hey|acha+|achha|theek hai|ok|okay|chalo|ji|haan|yes)[,!. ]+/i, "");
    var m = s.match(/(?:mera naam|mera name|my name is|name is|i am|i'm|میرا نام(?: ہے)?)\s+(.+)$/i);
    if (!m) m = s.match(/^main\s+(.+?)\s+(?:hoon|ہوں)$/i);
    if (m) s = m[1];
    s = s.split(/\s+(?:aur|and)\s+/i)[0];
    return s.replace(/\s+(hai|ha|hoon|ہے|ہوں)$/i, "").trim();
  }
  function isQuestion(text){
    if (/[?؟]/.test(text)) return true;
    var t = " " + String(text).toLowerCase().replace(/[^a-z\u0600-\u06FF]+/g, " ") + " ";
    var qw = [" kya "," kaise "," kaisi "," kyun "," kis "," kahan "," kab "," kitna "," kitne ",
      " batao "," bataein "," bata "," samjhao "," samjha "," dikhao "," dikha ",
      " dekhna hai "," dekhna chahta "," dekhna chahti "," janna hai "," janna chahta "," janna chahti ",
      " sawal hai "," ek sawal "," maloomat chahiye "," info chahiye ",
      " bata sakti "," bata sakte "," ho sakta hai "," ho sakti hai ",
      " what "," how "," why "," when "," where "," which "," who "," explain ",
      " tell me "," show me "," tell "," show "," can you "," could you "," do you ",
      " does "," is it "," are you "," will you "," i want to know "," i have a question ",
      " کیا "," کیسے "," کیوں "," کس "," کہاں "," کب "," کتنا "," بتاؤ "," بتا "," دکھاؤ "," دکھا ",
      " سمجھاؤ "," سمجھا "," سوال ہے "," جاننا ہے "," معلومات چاہیے "," ہو سکتا ہے "," ہو سکتی ہے "];
    for (var i=0;i<qw.length;i++) if (t.indexOf(qw[i]) > -1) return true;
    return false;
  }
  /* ===== Details flow mein sawal aaye to pehle jawab, phir narmi se wapas =====
     Visitor kisi step (naam / business / service / pages / details) par jawab
     dene ke bajaye sawal poochh le to Sehar atakti nahi: pehle sawal ka poora
     jawab, phir pending detail ek baar politely dobara. Koi validation loop
     nahi, aur har step skip karke baad mein bhi aa sakte hain. */
  var FLOW_STEPS = ["name","businessType","service","pages","details"];
  function inFlow(){ return FLOW_STEPS.indexOf(state.step) > -1; }
  function wantsSkip(text){
    var s = String(text || "").toLowerCase().trim();
    if (s.split(/\s+/).filter(Boolean).length > 7) return false;
    var pats = ["skip","rehne do","baad mein bata","baad me bata","baad mein dunga","baad mein dungi",
      "nahi batana","nahi bata sakta","nahi bata sakti","mat poochho","mat poocho",
      "chhor do","chor do","چھوڑ","بعد میں بتاؤں","نہیں بتانا"];
    for (var i=0;i<pats.length;i++) if (s.indexOf(pats[i]) > -1) return true;
    return s === "baad mein" || s === "baad me" || s === "later" || s === "بعد میں";
  }
  function wantsExitFlow(text){
    var s = String(text || "").toLowerCase().trim().replace(/[.!]+$/, "");
    return ["menu","main menu","wapas","wapas jao","back","cancel","band karo","ruk jao",
      "menu par wapas","مینو","واپس"].indexOf(s) > -1;
  }
  function smallTalkReply(text){
    var s = String(text || "").toLowerCase().trim();
    if (s.split(/\s+/).filter(Boolean).length > 4) return "";
    function has(){ for (var i=0;i<arguments.length;i++) if (s.indexOf(arguments[i]) > -1) return true; return false; }
    if (s === "hi" || has("salam","hello","hey","assalam","السلام","سلام","ہیلو")) return T("greeting");
    if (has("shukriya","thanks","thank you","meharbani","شکریہ")) return T("thanks");
    if (["acha","achha","ok","okay","theek hai","hmm","ji","haan","yes","جی","ہاں"].indexOf(s.replace(/[.!]+$/, "")) > -1) return T("flowAck");
    return "";
  }
  /* Sawal wale alfaaz na bhi hon, topic ki request bhi sawal hi hai —
     maslan naam wale step par "Price bata do" ya "Demo dekhna hai" */
  function isTopicRequest(text){
    if (state.step === "details") return false; /* details free text hai, sirf sawaal par jawab */
    var t = String(text || "").toLowerCase();
    function has(){ for (var i=0;i<arguments.length;i++) if (t.indexOf(arguments[i]) > -1) return true; return false; }
    return has("demo","price","qeemat","cost","charges","quote","discount","services",
      "kaam kaise","process","domain","hosting","payment","advance","google par","seo",
      "chatbot kya","shopify kya","wordpress kya","figma kya","website kaise hogi","kaisi hogi",
      "kyun choose","choose karoon","choose karun","website kyun","contact","rabta",
      "boss ka number","number do","number bata","email bata","instagram bata","fiverr",
      "kitna time","time lagega","kitne din","delivery","booking","appointment","online ordering",
      "dost ban","meri dost","tum kaun","aap kaun","who are you","studio ke baare","about the studio",
      "banwani","banwana","ڈیمو","قیمت","رابطہ","سروسز","ڈومین","ہوسٹنگ","ادائیگی","بنوانی","بنوانا");
  }
  /* Visitor ne step ka jawab hi diya hai to use sawal samajh kar na roko —
     maslan service wale step par "Chatbot lagwana hai" jawab hai, sawal nahi */
  function isStepAnswer(text){
    if (/[?؟]/.test(text)) return false;
    var t = String(text || "").toLowerCase();
    function has(){ for (var i=0;i<arguments.length;i++) if (t.indexOf(arguments[i]) > -1) return true; return false; }
    if (state.step === "name")
      return /mera naam|mera name|my name is|میرا نام/.test(t) && !has("price","qeemat","demo","قیمت","ڈیمو");
    if (state.step === "businessType")
      return has("clinic","restaurant","cafe","shop","store","salon","school","brand","dukaan","doctor",
        "hotel","bakery","pharmacy","gym","academy","کلینک","ریسٹورنٹ","دکان","سیلون","اسکول") &&
        !has("demo","price","qeemat","قیمت","ڈیمو");
    if (state.step === "service")
      return has("website","redesign","landing","shopify","wordpress","chatbot","figma","ویب سائٹ","چیٹ بوٹ") &&
        has("chahiye","banwana","banwani","lagwana","bana do","karwana","need","want","چاہیے","بنوانا","بنوانی") &&
        !has("price","qeemat","demo","قیمت","ڈیمو");
    if (state.step === "pages")
      return (/\d/.test(t) || has("page","pages","پیج")) &&
        !has("kitna","kitne","کتنا","کتنے","price","qeemat","قیمت");
    return false;
  }
  function skipStep(step){
    state.skipped[step] = true;
    bot(T("skipAck")).then(askNextMissing);
  }
  function skipBtn(step){
    return { label: T("skip"), cls: "rwc-ghost", go: function () { skipStep(step); } };
  }
  /* Visitor Boss se baat karna chahe to hi details ka form banta hai —
     us se pehle Sehar sirf sawalon ke jawab deti hai, contact details kabhi nahi mangti. */
  function wantsBossTalk(text){
    var t = String(text || "").toLowerCase();
    var pats = ["boss se baat","boss se rabta","boss ko message","boss se connect",
      "owner se baat","owner se rabta","talk to boss","talk to the boss","speak to boss",
      "talk to owner","talk to the owner","speak to the owner","contact boss",
      "talk to a human","real person","insan se baat","bande se baat","banday se baat",
      "باس سے بات","باس سے رابطہ","اونر سے بات","باس کو پیغام"];
    for (var i=0;i<pats.length;i++) if (t.indexOf(pats[i]) > -1) return true;
    return false;
  }
  function handleQuestion(text){
    var resume = ["name","businessType","service","pages","details"].indexOf(state.step) > -1;
    var t = text.toLowerCase();
    function has(){ for (var i=0;i<arguments.length;i++) if (t.indexOf(arguments[i])>-1) return true; return false; }
    function thenButtons(topic){
      if (resume) resumeStep();
      else setQuick(relatedOptions(topic));
    }
    if (has("whatsapp","number","email","instagram","واٹس ایپ") && has("zaroori","necessary","required","lazmi","kyun","skip","dena","mang","ضروری","لازمی")){
      bot(T("noContactNeeded")).then(function () { thenButtons("contact"); });
      return true;
    }
    if (has("booking","appointment","online ordering","order karna","order kar sakte","بکنگ","اپائنٹمنٹ","آن لائن آرڈرنگ")){
      bot(T("onlyWebsites")).then(function () { thenButtons("services"); });
      return true;
    }
    if (has("demo","sample","portfolio","ڈیمو") && has("dikhao","show","dekhna","see","link","دکھاؤ","دیکھنا")){
      showDemos(text, resume);
      return true;
    }
    if (resume && has("banwani","banwana","website chahiye","بنوانی","بنوانا")){
      bot(T("flowAck")).then(resumeStep);
      return true;
    }
    if (answerKnowledge(text, resume)) return true;
    if (has("demo","sample","example","portfolio","ڈیمو")){ showDemos(text, resume); return true; }
    if (has("kitne din","time lagega","delivery","kab ban","jaldi","deadline","how long","کتنے دن")){
      bot(T("timeReply")).then(function () { thenButtons("time"); });
      return true;
    }
    if (has("price","qeemat","kitne","kitna","cost","charges","rate","budget","quote","discount","قیمت","کتنے","کتنا")){
      bot(T("priceIntro")).then(function () { thenButtons("price"); });
      return true;
    }
    if (has("chatbot","چیٹ بوٹ")){
      bot(T("chatbotReply")).then(function () { thenButtons("chatbot"); });
      return true;
    }
    if (has("whatsapp","number","contact","rabta","phone","email","instagram","fiverr","واٹس ایپ","رابطہ")){
      showContact(resume);
      return true;
    }
    if (state.step === "freeQuestion"){
      state.step = "menu";
      fallbackReply(text);
      return true;
    }
    if (resume){ bot(T("fbText")).then(resumeStep); return true; }
    fallbackReply(text);
    return true;
  }
  function rows(){
    var d = state.d, r = [];
    if (d.name) r.push([T("rowName"), d.name]);
    if (d.businessType) r.push([T("rowBusiness"), d.businessType]);
    if (d.service) r.push([T("rowService"), d.service]);
    if (d.pages) r.push([T("rowPages"), d.pages]);
    if (d.details) r.push([T("rowDetails"), d.details]);
    return r;
  }
  function formMessage(){
    var lines = [TF("waGreeting", {business: BUSINESS}), "",
      "📋 *" + intentLabel(state.d.intent) + " — " + T("summaryWord") + "*"];
    rows().forEach(function (r) { lines.push(r[0] + ": " + r[1]); });
    lines.push("", T(state.d.intent === "Boss Talk" ? "waClosingBoss" : "waClosingLead"));
    return lines.join("\n");
  }
  function sendWhatsApp(){
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(formMessage()), "_blank", "noopener");
    bot(T("waOpened")).then(showMenu);
  }
  function showSummary(){
    state.step = "done";
    bot(T("summaryPerfect")).then(function () {
      var card = document.createElement("div");
      card.className = "rwc-sum";
      card.innerHTML = "<b>📋 " + esc(T("summaryWord")) + "</b>\n" + esc(formMessage());
      msgs.appendChild(card); msgs.scrollTop = msgs.scrollHeight;
      return bot(T("summaryPrompt"));
    }).then(function () {
      setQuick([
        { label: "💬 " + T("waSend"), cls: "rwc-wa", go: sendWhatsApp },
        { label: T("editDetails"), cls: "rwc-ghost", go: function () {
          var keepIntent = state.d.intent || "Website / Lead", keepLang = state.lang;
          state = fresh(); state.lang = keepLang; startIntent(keepIntent);
        } },
        { label: T("menu"), cls: "rwc-ghost", go: function () { bot(T("whatToDo")).then(showMenu); } }
      ], true);
    });
  }
  function infoFollowUps(topic){
    /* options sawal ke topic se related — har sawal ke apne options */
    setQuick(relatedOptions(topic || "general"));
  }
  function answerKnowledge(rawText, resume){
    var t = " " + rawText.toLowerCase() + " ";
    var topic = "general";
    function has(){ for (var i=0;i<arguments.length;i++) if (t.indexOf(arguments[i])>-1) return true; return false; }
    function reply(en, ru, ur){
      var msg = lang() === "ur" ? ur : (lang() === "ru" ? ru : en);
      bot(msg).then(function () { if (resume) resumeStep(); else infoFollowUps(topic); });
      return true;
    }

    /* Sehar kaun hai / ye kis liye hai */
    topic = "who";
    if (has("tum kaun","aap kaun","ap kaun","tum kya ho","aap kya ho","who are you","what are you","your name","tumhara naam","aapka naam","insan ho","robot ho","ai ho","ye kya hai","what is this","kis liye hai","kis liye ho","kiss liya","kis liya","kya karti ho","kya kar sakti ho","tum kya karti","aap kya karti","kis kaam ke liye","what is this for","کس لیے ہو","کیا کرتی ہو","is ka kya kaam","iska kya kaam","sehar kaun","who is sehar","تم کون","آپ کون","یہ کیا ہے","کس لیے ہے","سہر کون")){
      return reply(
        "Heyy, I'm Sehar! 😊 I help out here at " + BUSINESS + ". Think of me as your friend here — my job is to clear all your doubts: tell you everything about the studio, why you should choose us, what we can give you and how your business benefits — right here in this chat.\n\nWhen you're ready, you can message Boss directly on WhatsApp, Email, Instagram or Fiverr — or just tell me you want to talk to Boss and I'll make a ready form message with a WhatsApp button below it. Pricing is shared by Boss himself.\n\nAnything else on your mind, just ask me like you'd ask a friend — I'll answer it right here. 😊",
        "Assalam-o-Alaikum! Main Sehar hoon 😊 — " + BUSINESS + " ki assistant, lekin samajh lein aapki dost hoon yahan. Mera kaam hai aapke saare doubts clear karna: studio ke baare mein sab kuch batana, ye samjhana ke humein kyun choose karein, hum aap ko kya de sakte hain aur aapke business ko kya faida hoga — yahin, isi chat mein.\n\nJab aap tayyar hon, to Boss ko seedha WhatsApp, Email, Instagram ya Fiverr par message kar dein — ya mujhe keh dein ke Boss se baat karni hai, main form message bana kar neeche WhatsApp button de dungi. Price Boss khud batata hai.\n\nUs ke ilawa jo bhi zehen mein aaye, dost samajh kar be-jhijhak pooch lein — main yahin jawab dungi. 😊",
        "السلام علیکم! میں سہر ہوں 😊 — " + BUSINESS + " کی اسسٹنٹ، لیکن سمجھ لیں آپ کی دوست ہوں یہاں۔ میرا کام ہے آپ کے سارے شکوک واضح کرنا: اسٹوڈیو کے بارے میں سب کچھ بتانا، یہ سمجھانا کہ ہمیں کیوں منتخب کریں، ہم آپ کو کیا دے سکتے ہیں اور آپ کے بزنس کو کیا فائدہ ہوگا — یہیں، اسی چیٹ میں۔\n\nجب آپ تیار ہوں تو باس کو سیدھا واٹس ایپ، ای میل، انسٹاگرام یا فائیور پر پیغام کر دیں — یا مجھے کہہ دیں کہ باس سے بات کرنی ہے، میں فارم پیغام بنا کر نیچے واٹس ایپ بٹن دے دوں گی۔ قیمت باس خود بتاتا ہے۔\n\nاس کے علاوہ جو بھی ذہن میں آئے، دوست سمجھ کر بے جھجھک پوچھ لیں — میں یہیں جواب دوں گی۔ 😊");
    }
    /* haal chaal / small talk */
    topic = "chat";
    if (has("kaise ho ","kaise ho?","kaisi ho ","kaisi ho?","how are you","kya haal","haal chaal","کیسی ہو","کیا حال")){
      return reply(
        "Aww, I'm doing great — thank you for asking, that's so sweet! 😊 And you, how's your day going? Tell me about your business — I'd love to show you what your website could look like. We make a demo first, so you can see it before any deal.",
        "Main bilkul theek hoon, aap ne poocha to dil khush ho gaya! 😊 Aap sunayein, kaise hain? Din kaisa ja raha hai? Apne business ke baare mein bataein — main dikhati hoon ke aap ki website kaisi lag sakti hai. Pehle demo banta hai, deal baad mein.",
        "میں بالکل ٹھیک ہوں، آپ نے پوچھا تو دل خوش ہو گیا! 😊 آپ سنائیں، کیسے ہیں؟ دن کیسا جا رہا ہے؟ اپنے بزنس کے بارے میں بتائیں — میں دکھاتی ہوں کہ آپ کی ویب سائٹ کیسی لگ سکتی ہے۔ پہلے ڈیمو بنتا ہے، ڈیل بعد میں۔");
    }
    topic = "chat";
    if (has("umar kya","age kya","how old","kahan rehti","kahan rehte","where do you live","shadi","married","عمر","کہاں رہتی","شادی")){
      return reply(
        "Haha, good one! I'm a digital assistant, so no age and no home — I live right here on the website, ready to help you any time 😊 Now tell me, what kind of business do you have? I'll explain exactly what kind of website would suit it.",
        "Haha, acha sawal hai! Main ek digital assistant hoon, to na umar hai na ghar — main yahin website par rehti hoon, har waqt aap ki madad ke liye tayyar 😊 Ab ye bataein, aap ka business kis type ka hai? Main samjhati hoon ke us ke liye kaisi website best rahegi.",
        "ہاہا، اچھا سوال ہے! میں ایک ڈیجیٹل اسسٹنٹ ہوں، تو نہ عمر ہے نہ گھر — میں یہیں ویب سائٹ پر رہتی ہوں، ہر وقت آپ کی مدد کے لیے تیار 😊 اب یہ بتائیں، آپ کا بزنس کس قسم کا ہے؟ میں سمجھاتی ہوں کہ اس کے لیے کیسی ویب سائٹ بہترین رہے گی۔");
    }
    /* studio kya hai */
    topic = "about";
    if (has("studio kya","studio ke baare","studio k bare","about the studio","about your studio","about ruffy","ruffy kaun","company kya","company ke baare","اسٹوڈیو کیا","اسٹوڈیو کے بارے")){
      return reply(
        BUSINESS + " — we're a friendly little studio that builds websites for every kind of business: clinics, restaurants, shops, salons, schools and brands. 🌐\n\nThe idea is simple: your business shows up online, customers find you easily, and can contact you directly on WhatsApp.\n\nWe first make a demo website for your business — you see the demo, decide, and then we deal. That way you know exactly what your website will look like before anything is final.",
        BUSINESS + " ek friendly si studio hai jo har tarah ke business ke liye websites banati hai — clinic, restaurant, shop, salon, school, brand, sab ke liye. 🌐\n\nMaqsad simple hai: aap ka business online nazar aaye, customers aap ko asaani se dhoondh sakein, aur seedha WhatsApp par aap se rabta kar sakein.\n\nHum pehle aap ke business ke liye ek demo website banate hain — aap demo dekh kar decide karte hain, phir deal hoti hai. Is tarah aap ko pehle hi pata chal jata hai ke website kaisi lagegi.",
        BUSINESS + " ایک دوستانہ سی اسٹوڈیو ہے جو ہر طرح کے بزنس کے لیے ویب سائٹس بناتی ہے — کلینک، ریسٹورنٹ، دکان، سیلون، اسکول، برانڈ، سب کے لیے۔ 🌐\n\nمقصد سادہ ہے: آپ کا بزنس آن لائن نظر آئے، کسٹمرز آپ کو آسانی سے ڈھونڈ سکیں، اور سیدھا واٹس ایپ پر آپ سے رابطہ کر سکیں۔\n\nہم پہلے آپ کے بزنس کے لیے ایک ڈیمو ویب سائٹ بناتے ہیں — آپ ڈیمو دیکھ کر فیصلہ کرتے ہیں، پھر ڈیل ہوتی ہے۔ اس طرح آپ کو پہلے ہی پتا چل جاتا ہے کہ ویب سائٹ کیسی لگے گی۔");
    }
    /* services */
    topic = "services";
    if (has("services","kya kaam karte","kya kaam krte","kya banate","kya kya banate","what do you do","what services","kaam kya hai","offer kya","خدمات","کیا کام کرتے","کیا بناتے")){
      return reply(
        "Oh, we do quite a bit — have a look, friend: 🛠\n\n• Business websites — for clinics, restaurants, shops, salons, schools, brands, every kind of business\n• Shopify websites\n• WordPress websites\n• Figma to WordPress — turning a design into a real website\n• Fast websites — ready in as little as 10 hours ⚡\n• Website chatbot — like me, answering your visitors' questions, and when a visitor wants to talk to you, making a form message with a WhatsApp button so it reaches you from the visitor's own number\n\nAnd honestly, the best part? We make a demo website for you first, you decide after seeing it, and then we deal. No pressure, ever 😊",
        "Arre, hum to bohat kuch banate hain — dekhein dost: 🛠\n\n• Business websites — clinic, restaurant, shop, salon, school, brand, har business ke liye\n• Shopify websites\n• WordPress websites\n• Figma to WordPress — design ko asal website mein badalna\n• Fast websites — sirf 10 hours mein bhi tayyar ho sakti hai ⚡\n• Website chatbot — mere jaisa, visitors ke sawalon ke jawab deta hai, aur jab visitor aap se baat karna chahe to uski details ka form message bana kar WhatsApp button de deta hai, taake message visitor ke apne number se aap ko aa jaye\n\nAur sach bataoon to sab se achi baat ye hai: pehle hum aap ke liye demo website banate hain, aap dekh kar decide karte hain, phir deal hoti hai. Bilkul koi pressure nahi 😊",
        "ارے، ہم تو بہت کچھ بناتے ہیں — دیکھیں دوست: 🛠\n\n• بزنس ویب سائٹس — کلینک، ریسٹورنٹ، دکان، سیلون، اسکول، برانڈ، ہر بزنس کے لیے\n• شاپیفائی ویب سائٹس\n• ورڈپریس ویب سائٹس\n• فگما ٹو ورڈپریس — ڈیزائن کو اصل ویب سائٹ میں بدلنا\n• تیز ویب سائٹس — صرف 10 گھنٹوں میں بھی تیار ہو سکتی ہے ⚡\n• ویب سائٹ چیٹ بوٹ — میرے جیسا، وزٹرز کے سوالوں کے جواب دیتا ہے، اور جب وزٹر آپ سے بات کرنا چاہے تو اس کی تفصیلات کا فارم پیغام بنا کر واٹس ایپ بٹن دے دیتا ہے تاکہ پیغام وزٹر کے اپنے نمبر سے آپ کو آ جائے\n\nاور سچ بتاؤں تو سب سے اچھی بات یہ ہے: پہلے ہم آپ کے لیے ڈیمو ویب سائٹ بناتے ہیں، آپ دیکھ کر فیصلہ کرتے ہیں، پھر ڈیل ہوتی ہے۔ بالکل کوئی دباؤ نہیں 😊");
    }
    /* website kaise hogi — kya kya hoga us mein */
    topic = "look";
    if (has("website kaise hogi","kaisi hogi","kaisi lagegi","kaisa hoga","website mein kya hoga","website me kya hoga","kya kya hoga","features kya","what will my website look like","what will it look like","what will be on my website","ویب سائٹ کیسی ہوگی","کیسی لگے گی")){
      return reply(
        "Ooh, I love this question! Your website will be made just for your business, so it will look like your business — your name, your photos and your style. 🌐\n\nUsually it has:\n• A home page that introduces your business\n• Your services or menu, clearly listed\n• Photos / gallery of your work or place\n• About you, timings and location\n• A WhatsApp button, so customers can contact you in one tap\n\nIt will be fast and mobile-friendly — most people will open it on their phone. And the best part: first we make a demo of your website, so you see exactly how it will look before any deal. If you want changes, we change them in the demo.",
        "Ye sawal mujhe bohat pasand hai! Aapki website aapke business ke hisaab se banegi, to woh bilkul aapke business jaisi lagegi — aapka naam, aapki photos, aapka style. 🌐\n\nAam tor par us mein ye hota hai:\n• Home page, jahan aapke business ka taaruf hota hai\n• Aapki services ya menu, saaf tareeqay se likha hua\n• Aapke kaam ya jagah ki photos / gallery\n• Aapke baare mein maloomat, timing aur location\n• WhatsApp button, taake customer ek tap mein aap se rabta kar sake\n\nWebsite fast aur mobile-friendly hogi — zyada tar log phone par hi kholte hain. Aur sab se achi baat: pehle hum aapki website ka demo banate hain, taake deal se pehle aap khud dekh lein ke website kaisi lagegi. Kuch change chahiye ho to demo mein hi change ho jata hai.",
        "یہ سوال مجھے بہت پسند ہے! آپ کی ویب سائٹ آپ کے بزنس کے حساب سے بنے گی، تو وہ بالکل آپ کے بزنس جیسی لگے گی — آپ کا نام، آپ کی تصاویر، آپ کا اسٹائل۔ 🌐\n\nعام طور پر اس میں یہ ہوتا ہے:\n• ہوم پیج، جہاں آپ کے بزنس کا تعارف ہوتا ہے\n• آپ کی سروسز یا مینو، صاف طریقے سے لکھا ہوا\n• آپ کے کام یا جگہ کی تصاویر / گیلری\n• آپ کے بارے میں معلومات، اوقات اور مقام\n• واٹس ایپ بٹن، تاکہ کسٹمر ایک ٹیپ میں آپ سے رابطہ کر سکے\n\nویب سائٹ تیز اور موبائل فرینڈلی ہوگی — زیادہ تر لوگ فون پر ہی کھولتے ہیں۔ اور سب سے اچھی بات: پہلے ہم آپ کی ویب سائٹ کا ڈیمو بناتے ہیں تاکہ ڈیل سے پہلے آپ خود دیکھ لیں کہ ویب سائٹ کیسی لگے گی۔ کچھ تبدیلی چاہیے ہو تو ڈیمو میں ہی ہو جاتی ہے۔");
    }
    /* process */
    topic = "process";
    if (has("kaise kaam","kaam kaise","kaise website","website kaise ban","website banane","banati hai","banati ha","banate ho","banate hain","process","tareeqa","tariqa","how does it work","how do you work","how do you make","how do you build","steps","shuru kaise","demo pehle","pehle demo","طریقہ","کام کیسے","ویب سائٹ کیسے بنتی","کیسے ویب سائٹ بناتے")){
      return reply(
        "Let me walk you through it, step by step — here's how we make a website: 🔄\n\n1️⃣ First we understand your business — what it is, what you offer, and what your customers need. You can tell me right here in chat.\n2️⃣ Then we make a demo website for your business.\n3️⃣ You see the demo, approve it, or tell us what to change — we change it until you like it.\n4️⃣ Then we finalise the deal, build the complete website and launch it live. The owner shares pricing on WhatsApp.\n\nSo it's demo first, deal after — you know exactly what you're getting before anything is final. Fair and simple, right? 👍",
        "Chalein, main aap ko step by step samjhati hoon — hum website is tareeqay se banate hain: 🔄\n\n1️⃣ Pehle hum aapka business samajhte hain — business kya hai, aap kya offer karte hain, aur aapke customers ko kya chahiye. Ye aap mujhe yahin chat mein bata sakte hain.\n2️⃣ Phir hum aapke business ke liye ek demo website banate hain.\n3️⃣ Aap demo dekhte hain — pasand aaye to approve kar dete hain, kuch change chahiye ho to bata dete hain, hum change kar dete hain.\n4️⃣ Phir deal final hoti hai, hum poori website bana kar live kar dete hain. Price owner WhatsApp par batata hai.\n\nMatlab pehle demo, phir deal — deal se pehle aap ko pata hota hai ke aapki website kaisi lagegi. Bilkul fair hai na? 👍",
        "چلیے، میں آپ کو مرحلہ وار سمجھاتی ہوں — ہم ویب سائٹ اس طریقے سے بناتے ہیں: 🔄\n\n1️⃣ پہلے ہم آپ کا بزنس سمجھتے ہیں — بزنس کیا ہے، آپ کیا پیش کرتے ہیں، اور آپ کے کسٹمرز کو کیا چاہیے۔ یہ آپ مجھے یہیں چیٹ میں بتا سکتے ہیں۔\n2️⃣ پھر ہم آپ کے بزنس کے لیے ایک ڈیمو ویب سائٹ بناتے ہیں۔\n3️⃣ آپ ڈیمو دیکھتے ہیں — پسند آئے تو منظور کر دیتے ہیں، کچھ تبدیلی چاہیے ہو تو بتا دیتے ہیں، ہم تبدیلی کر دیتے ہیں۔\n4️⃣ پھر ڈیل فائنل ہوتی ہے، ہم پوری ویب سائٹ بنا کر لائیو کر دیتے ہیں۔ قیمت اونر واٹس ایپ پر بتاتا ہے۔\n\nیعنی پہلے ڈیمو، پھر ڈیل — ڈیل سے پہلے آپ کو پتا ہوتا ہے کہ آپ کی ویب سائٹ کیسی لگے گی۔ بالکل منصفانہ ہے نا؟ 👍");
    }
    /* humein kyun choose karein — customer ka faida */
    topic = "why";
    if (has("why choose","kyun choose","aapko hi kyun","aap ko hi kyun","tumhein kyun","humein kyun","dusron se behtar","doosron se behtar","kya faida milega","mera faida","what do i get","ہمیں کیوں","کیوں منتخب")){
      return reply(
        "I love that you asked — here's honestly why businesses choose " + BUSINESS + ": ⭐\n\n• Demo first, deal after — you see your website before you commit to anything. No blind decision.\n• Made for your business — your name, photos, services and style, not a copy-paste template.\n• Fast and mobile-friendly — your customers open it on their phone and everything just works.\n• Customers reach you in one tap — WhatsApp button, timings and location, all in one place.\n• Every kind of business — clinic, restaurant, shop, salon, school, brand, and more, with 21 demo websites to see our work.\n\nYour benefit is simple: people find you online, trust you more, and contact you easily. Ask me anything else — I'll clear every doubt. And when you're ready, message Boss directly on WhatsApp, Email, Instagram or Fiverr.",
        "Bohat acha sawal poocha aap ne — sach bataoon to businesses " + BUSINESS + " ko is liye choose karte hain: ⭐\n\n• Pehle demo, phir deal — koi commitment se pehle aap apni website dekh lete hain. Andhere mein faisla nahi hota.\n• Aapke business ke hisaab se bani hui — aapka naam, photos, services aur style, copy-paste template nahi.\n• Fast aur mobile-friendly — customer phone par kholta hai aur sab kuch asaani se chalta hai.\n• Customer ek tap mein aap tak — WhatsApp button, timing aur location, sab ek jagah.\n• Har tarah ka business — clinic, restaurant, shop, salon, school, brand aur bhi, hamara kaam dekhne ke liye 21 demo websites mojood hain.\n\nAapka faida simple hai: log aap ko online dhoondh lete hain, aap par trust barhta hai, aur rabta asaan ho jata hai. Aur kuch poochna hai to pooch lein — main har doubt clear kar dungi. Aur jab tayyar hon, Boss ko seedha WhatsApp, Email, Instagram ya Fiverr par message kar dein.",
        "بہت اچھا سوال پوچھا آپ نے — سچ بتاؤں تو بزنسز " + BUSINESS + " کو اس لیے منتخب کرتے ہیں: ⭐\n\n• پہلے ڈیمو، پھر ڈیل — کسی عہد سے پہلے آپ اپنی ویب سائٹ دیکھ لیتے ہیں۔ اندھیرے میں فیصلہ نہیں ہوتا۔\n• آپ کے بزنس کے حساب سے بنی ہوئی — آپ کا نام، تصاویر، سروسز اور اسٹائل، کاپی پیسٹ ٹیمپلیٹ نہیں۔\n• تیز اور موبائل فرینڈلی — کسٹمر فون پر کھولتا ہے اور سب کچھ آسانی سے چلتا ہے۔\n• کسٹمر ایک ٹیپ میں آپ تک — واٹس ایپ بٹن، اوقات اور مقام، سب ایک جگہ۔\n• ہر طرح کا بزنس — کلینک، ریسٹورنٹ، دکان، سیلون، اسکول، برانڈ اور بھی، ہمارا کام دیکھنے کے لیے 21 ڈیمو ویب سائٹس موجود ہیں۔\n\nآپ کا فائدہ سادہ ہے: لوگ آپ کو آن لائن ڈھونڈ لیتے ہیں، آپ پر اعتماد بڑھتا ہے، اور رابطہ آسان ہو جاتا ہے۔ اور کچھ پوچھنا ہے تو پوچھ لیں — میں ہر شک واضح کر دوں گی۔ اور جب تیار ہوں، باس کو سیدھا واٹس ایپ، ای میل، انسٹاگرام یا فائیور پر پیغام کر دیں۔");
    }
    /* website kyun */
    topic = "whyWeb";
    if (has("website kyun","kyun zaroori","kyun chahiye","faida","benefit","why do i need","why need a website","why a website","zaroorat","ضرورت","فائدہ","ویب سائٹ کیوں")){
      return reply(
        "Honestly, friend — these days customers look online first, on Google or Instagram. If your business doesn't show up there, they go somewhere else. 📱\n\nA website is your business's online home, open 24 hours:\n• People find you easily\n• Customers can contact you on WhatsApp in one tap\n• It builds trust — a business with a website looks serious\n• Everything in one place: services, timings, location, WhatsApp\n\nThat's why we make a demo first, so you can see how your business would look online.",
        "Sach ye hai dost, aaj kal customer pehle online dekhta hai — Google ya Instagram par. Agar wahan aap ka business nazar na aaye, to customer doosri jagah chala jata hai. 📱\n\nWebsite aapke business ki online pehchan hai jo 24 ghante khuli rehti hai:\n• Log aap ko asaani se dhoondh lete hain\n• Customer ek tap mein WhatsApp par aap se rabta kar sakta hai\n• Business par trust barhta hai — website wala business serious lagta hai\n• Saari maloomat ek jagah: services, timing, location, WhatsApp\n\nIsi liye hum pehle demo banate hain, taake aap khud dekh lein ke aap ka business online kaisa lagega.",
        "سچ یہ ہے دوست، آج کل کسٹمر پہلے آن لائن دیکھتا ہے — گوگل یا انسٹاگرام پر۔ اگر وہاں آپ کا بزنس نظر نہ آئے تو کسٹمر دوسری جگہ چلا جاتا ہے۔ 📱\n\nویب سائٹ آپ کے بزنس کی آن لائن پہچان ہے جو 24 گھنٹے کھلی رہتی ہے:\n• لوگ آپ کو آسانی سے ڈھونڈ لیتے ہیں\n• کسٹمر ایک ٹیپ میں واٹس ایپ پر آپ سے رابطہ کر سکتا ہے\n• بزنس پر اعتماد بڑھتا ہے — ویب سائٹ والا بزنس سنجیدہ لگتا ہے\n• ساری معلومات ایک جگہ: سروسز، اوقات، مقام، واٹس ایپ\n\nاسی لیے ہم پہلے ڈیمو بناتے ہیں تاکہ آپ خود دیکھ لیں کہ آپ کا بزنس آن لائن کیسا لگے گا۔");
    }
    /* kin businesses ke liye */
    topic = "bizTypes";
    if (has("kis kis ke liye","kin business","kis type ke business","for which business","which businesses","clinic ke liye banate","restaurant ke liye banate","کس کس کے لیے")){
      return reply(
        "Pretty much everyone, honestly! We build websites for every kind of business: 🦷 clinics, 🍽 restaurants, 🛍 shops, 💇 salons, 🎓 schools, ✨ brands — and anything else too.\n\nEach website is made for that business — doctors, services and timings for a clinic, menu and photos for a restaurant, collections and gallery for a shop, admissions and classes for a school. Want to see demos? Just ask and I'll show you.",
        "Sach bataoon to taqreeban har business ke liye! Har tarah ke business ke liye website ban sakti hai: 🦷 clinic, 🍽 restaurant, 🛍 shop, 💇 salon, 🎓 school, ✨ brand — aur is ke ilawa jo bhi business ho.\n\nHar business ki website usi ke hisaab se banti hai — clinic ke liye doctors, services aur timings, restaurant ke liye menu aur photos, shop ke liye collections aur gallery, school ke liye admissions aur classes. Demo dekhna hai to bata dein, main demo websites dikha deti hoon.",
        "سچ بتاؤں تو تقریباً ہر بزنس کے لیے! ہر طرح کے بزنس کے لیے ویب سائٹ بن سکتی ہے: 🦷 کلینک، 🍽 ریسٹورنٹ، 🛍 دکان، 💇 سیلون، 🎓 اسکول، ✨ برانڈ — اور اس کے علاوہ جو بھی بزنس ہو۔\n\nہر بزنس کی ویب سائٹ اسی کے حساب سے بنتی ہے — کلینک کے لیے ڈاکٹرز، سروسز اور اوقات، ریسٹورنٹ کے لیے مینو اور تصاویر، دکان کے لیے کلیکشنز اور گیلری، اسکول کے لیے داخلے اور کلاسز۔ ڈیمو دیکھنا ہے تو بتا دیں، میں ڈیمو ویب سائٹس دکھا دیتی ہوں۔");
    }
    /* domain / hosting */
    topic = "domain";
    if (has("domain","hosting","ڈومین","ہوسٹنگ")){
      return reply(
        "Great question, I'm glad you asked! A domain is your website's address — like yourshop.com — and hosting is the place where your website lives online. 🌐\n\nWhen we make your demo, you don't need to worry about either. At deal time, the owner will confirm on WhatsApp exactly what's included for your website, so everything is clear before you decide.",
        "Bohat acha sawal hai, khushi hui aap ne poocha! Domain aap ki website ka address hota hai — maslan yourshop.com — aur hosting woh jagah hai jahan aap ki website online rehti hai. 🌐\n\nDemo banate waqt aap ko in ki fikar nahi karni. Deal ke waqt owner WhatsApp par saaf bata dega ke aap ki website mein kya kya included hai, taake decide karne se pehle sab clear ho.",
        "بہت اچھا سوال ہے، خوشی ہوئی آپ نے پوچھا! ڈومین آپ کی ویب سائٹ کا پتہ ہوتا ہے — مثلاً yourshop.com — اور ہوسٹنگ وہ جگہ ہے جہاں آپ کی ویب سائٹ آن لائن رہتی ہے۔ 🌐\n\nڈیمو بناتے وقت آپ کو ان کی فکر نہیں کرنی۔ ڈیل کے وقت اونر واٹس ایپ پر صاف بتا دے گا کہ آپ کی ویب سائٹ میں کیا کیا شامل ہے، تاکہ فیصلہ کرنے سے پہلے سب واضح ہو۔");
    }
    /* payment / deal */
    topic = "payment";
    if (has("payment","advance","pay kaise","paisay kaise","deal kaise","ادائیگی","ایڈوانس")){
      return reply(
        "Don't worry at all — the best part is you don't decide blindly: first we make a demo website for your business, you see it, and only then we deal. 🤝\n\nPayment and price are finalised with the owner on WhatsApp at deal time — when you're ready, tell me you want to talk to Boss and I'll make a form message with a WhatsApp button below it, so you can discuss everything directly.",
        "Bilkul fikar na karein — sab se achi baat ye hai ke aap andhere mein decide nahi karte: pehle hum aap ke business ke liye demo website banate hain, aap dekhte hain, phir deal hoti hai. 🤝\n\nPayment aur price deal ke waqt owner ke saath WhatsApp par final hoti hai — jab tayyar hon to mujhe keh dein ke Boss se baat karni hai, main form message bana kar neeche WhatsApp button de dungi, taake aap seedha baat kar sakein.",
        "بالکل فکر نہ کریں — سب سے اچھی بات یہ ہے کہ آپ اندھیرے میں فیصلہ نہیں کرتے: پہلے ہم آپ کے بزنس کے لیے ڈیمو ویب سائٹ بناتے ہیں، آپ دیکھتے ہیں، پھر ڈیل ہوتی ہے۔ 🤝\n\nادائیگی اور قیمت ڈیل کے وقت اونر کے ساتھ واٹس ایپ پر فائنل ہوتی ہے — جب تیار ہوں تو مجھے کہہ دیں کہ باس سے بات کرنی ہے، میں فارم پیغام بنا کر نیچے واٹس ایپ بٹن دے دوں گی تاکہ آپ سیدھا بات کر سکیں۔");
    }
    /* google / seo / customers */
    topic = "google";
    if (has("google par","seo","customers kaise","customer kaise","online kaise aaye","rank","گوگل پر","کسٹمر کیسے")){
      return reply(
        "Think of it like this, friend: when someone searches on Google for a clinic, restaurant or shop near them, businesses with a proper website show up — and that's where new customers come from. 🔍\n\nYour website puts your services, timings, location and WhatsApp in one place, so a visitor can contact you on WhatsApp in one tap. First we make your demo, so you can see exactly how your business will appear online.",
        "Aise samjhein dost: jab koi Google par apne qareeb clinic, restaurant ya shop search karta hai, to jin businesses ki proper website hoti hai wohi nazar aate hain — aur wahin se naye customers aate hain. 🔍\n\nAap ki website par services, timing, location aur WhatsApp ek jagah hota hai, to visitor ek tap mein WhatsApp par aap se rabta kar sakta hai. Pehle hum aap ka demo banate hain, taake aap khud dekh lein ke aap ka business online kaisa nazar aayega.",
        "ایسے سمجھیں دوست: جب کوئی گوگل پر اپنے قریب کلینک، ریسٹورنٹ یا دکان تلاش کرتا ہے تو جن بزنسز کی باقاعدہ ویب سائٹ ہوتی ہے وہی نظر آتے ہیں — اور وہیں سے نئے کسٹمرز آتے ہیں۔ 🔍\n\nآپ کی ویب سائٹ پر سروسز، اوقات، مقام اور واٹس ایپ ایک جگہ ہوتا ہے، تو وزٹر ایک ٹیپ میں واٹس ایپ پر آپ سے رابطہ کر سکتا ہے۔ پہلے ہم آپ کا ڈیمو بناتے ہیں تاکہ آپ خود دیکھ لیں کہ آپ کا بزنس آن لائن کیسا نظر آئے گا۔");
    }
    /* changes / updates / support */
    topic = "changes";
    if (has("change","changes","update","support","maintenance","badalna","تبدیلی","اپڈیٹ")){
      return reply(
        "Of course, of course — that's exactly why we make a demo first, friend. You see the website, tell us what you like and what you'd change, and it gets shaped around your business before the deal is final. 🎨\n\nAnything specific you have in mind? Tell me here, and when you talk to Boss it can go in your form message.",
        "Bilkul, bilkul — isi liye to pehle demo banta hai dost. Aap website dekhte hain, batate hain kya pasand hai aur kya change chahiye, aur deal final hone se pehle website aap ke business ke hisaab se ban jati hai. 🎨\n\nKuch khaas zehen mein hai to bata dein, Boss se baat ke waqt form message mein likh dein ge.",
        "بالکل، بالکل — اسی لیے تو پہلے ڈیمو بنتا ہے دوست۔ آپ ویب سائٹ دیکھتے ہیں، بتاتے ہیں کیا پسند ہے اور کیا تبدیلی چاہیے، اور ڈیل فائنل ہونے سے پہلے ویب سائٹ آپ کے بزنس کے حساب سے بن جاتی ہے۔ 🎨\n\nکچھ خاص ذہن میں ہے تو بتا دیں، باس سے بات کے وقت فارم پیغام میں لکھ دیں گے۔");
    }
    /* shopify / wordpress / figma / chatbot samjhao */
    topic = "shopify";
    if (has("shopify kya","shopify matlab","what is shopify","شاپیفائی کیا")){
      return reply(
        "Sure, let me explain! Shopify is a platform for online store websites 🛍 — we build the complete Shopify website for your business, with your collections, photos and contact details, so customers can see everything in one place.",
        "Bilkul, main samjhati hoon! Shopify online store website banane ka platform hai 🛍 — hum aapke business ke liye poori Shopify website bana kar dete hain, aapki collections, photos aur contact details ke saath, taake customer sab kuch ek jagah dekh sake.",
        "بالکل، میں سمجھاتی ہوں! شاپیفائی آن لائن اسٹور ویب سائٹ بنانے کا پلیٹ فارم ہے 🛍 — ہم آپ کے بزنس کے لیے پوری شاپیفائی ویب سائٹ بنا کر دیتے ہیں، آپ کی کلیکشنز، تصاویر اور رابطے کی تفصیلات کے ساتھ، تاکہ کسٹمر سب کچھ ایک جگہ دیکھ سکے۔");
    }
    topic = "wordpress";
    if (has("wordpress kya","wordpress matlab","what is wordpress","ورڈپریس کیا")){
      return reply(
        "Happy to explain! WordPress is the world's most popular website system 📝 — a WordPress site is easy to update later, and you can add new pages and content yourself. We build WordPress websites, and if you have a Figma design, we can turn that into a WordPress website too.",
        "Bilkul, main samjhati hoon! WordPress duniya ka sab se mashhoor website system hai 📝 — is par bani website ko baad mein asaani se update bhi kiya ja sakta hai, naye pages aur content khud bhi add ho sakte hain. Hum WordPress websites banate hain, aur agar aap ke paas Figma design hai to use bhi WordPress website mein badal dete hain.",
        "بالکل، میں سمجھاتی ہوں! ورڈپریس دنیا کا سب سے مشہور ویب سائٹ سسٹم ہے 📝 — اس پر بنی ویب سائٹ کو بعد میں آسانی سے اپڈیٹ بھی کیا جا سکتا ہے، نئے پیجز اور مواد خود بھی شامل ہو سکتے ہیں۔ ہم ورڈپریس ویب سائٹس بناتے ہیں، اور اگر آپ کے پاس فگما ڈیزائن ہے تو اسے بھی ورڈپریس ویب سائٹ میں بدل دیتے ہیں۔");
    }
    topic = "figma";
    if (has("figma") && !has("banwa","chahiye","convert kar","karwana","kar do","بنوانا","چاہیے")){
      return reply(
        "Happy to explain! Figma to WordPress means: if you already have your website design in Figma, we turn that exact design into a real, working WordPress website — just like it looks in the design. 🎨",
        "Bilkul, main samjhati hoon! Figma to WordPress ka matlab hai: agar aap ke paas website ka design Figma mein bana hua hai, to hum usi design ko asal, chalne wali WordPress website mein badal dete hain — bilkul waisa hi jaisa design mein dikhta hai. 🎨",
        "بالکل، میں سمجھاتی ہوں! فگما ٹو ورڈپریس کا مطلب ہے: اگر آپ کے پاس ویب سائٹ کا ڈیزائن فگما میں بنا ہوا ہے تو ہم اسی ڈیزائن کو اصل، چلنے والی ورڈپریس ویب سائٹ میں بدل دیتے ہیں — بالکل ویسا ہی جیسا ڈیزائن میں دکھتا ہے۔ 🎨");
    }
    topic = "chatbot";
    if (has("chatbot kya","what is a chatbot","chatbot kaise kaam","چیٹ بوٹ کیا")){
      return reply(
        "A website chatbot is just like me, your friend here 🤖 — a visitor comes to your website, the bot talks to them, answers their questions, answers questions, and when a visitor wants to talk to you, makes one form message with their details and a WhatsApp button below it — one tap and it reaches you from the visitor's own number.",
        "Website chatbot bilkul mere jaisa hota hai, aapki dost jaisa 🤖 — visitor aap ki website par aata hai, bot us se baat karta hai, sawalon ke jawab deta hai, sawalon ke jawab deta hai, aur jab visitor aap se baat karna chahe to uski details ka ek form message bana kar neeche WhatsApp button de deta hai — ek tap par woh visitor ke apne number se aap ko aa jata hai.",
        "ویب سائٹ چیٹ بوٹ بالکل میرے جیسا ہوتا ہے، آپ کی دوست جیسا 🤖 — وزٹر آپ کی ویب سائٹ پر آتا ہے، بوٹ اس سے بات کرتا ہے، سوالوں کے جواب دیتا ہے، پروجیکٹ کی تفصیلات اور لیڈز لیتا ہے، اور سب کچھ سیدھا آپ کے واٹس ایپ پر بھیج دیتا ہے۔");
    }
    /* dost / friendly baat cheet — Sehar dost ki tarha baat karti hai */
    topic = "chat";
    if (has("dost ban","meri dost","be my friend","mujh se baat karo","tum se baat","gup shup","دوست بن","میری دوست")){
      return reply(
        "Aww, of course — I'd love to be your friend! 😊 I'm here whenever you want to chat, ask something, or just talk about your business dreams. Tell me, what's your business? I'd love to hear about it.",
        "Arre, bilkul — mujhe aapki dost ban kar bohat khushi hogi! 😊 Main yahin hoon, jab chahein baat karein, sawal poochein, ya apne business ke sapnon ki baat karein. Bataein to sahi, aapka business kya hai? Mujhe sunna hai.",
        "ارے، بالکل — مجھے آپ کی دوست بن کر بہت خوشی ہوگی! 😊 میں یہیں ہوں، جب چاہیں بات کریں، سوال پوچھیں، یا اپنے بزنس کے خوابوں کی بات کریں۔ بتائیں تو سہی، آپ کا بزنس کیا ہے؟ مجھے سننا ہے۔");
    }
    topic = "chat";
    if (has("bohat achi ho","bohat achay ho","tum achi ho","you are nice","you're nice","great job","well done","shabash","زبردست","بہت اچھی ہو")){
      return reply(
        "Aww, that just made my day — thank you, friend! 😊 You're pretty wonderful yourself. Now tell me, how can I help you today?",
        "Arre wah, aap ne to dil khush kar diya — bohat shukriya dost! 😊 Aap bhi bohat achay hain. Ab bataein, aaj main aapki kya madad karoon?",
        "ارے واہ، آپ نے تو دل خوش کر دیا — بہت شکریہ دوست! 😊 آپ بھی بہت اچھے ہیں۔ اب بتائیں، آج میں آپ کی کیا مدد کروں؟");
    }
    topic = "chat";
    if (has("allah hafiz","khuda hafiz","goodbye"," bye","اللہ حافظ")){
      return reply(
        "Allah Hafiz, friend! 👋 It was so lovely chatting with you. Come back any time — I'll be right here, and whenever you're ready for your website, we'll make your demo first. Take care!",
        "Allah Hafiz, dost! 👋 Aap se baat karke bohat acha laga. Jab chahein wapas aa jayein — main yahin milungi, aur jab website ke liye tayyar hon, pehle aapka demo banayenge. Apna khayal rakhiye ga!",
        "اللہ حافظ، دوست! 👋 آپ سے بات کر کے بہت اچھا لگا۔ جب چاہیں واپس آ جائیں — میں یہیں ملوں گی، اور جب ویب سائٹ کے لیے تیار ہوں، پہلے آپ کا ڈیمو بنائیں گے۔ اپنا خیال رکھیے گا!");
    }
    return false;
  }

  function handle(text){
    text = text.replace(/[۰-۹]/g, function (c) { return "۰۱۲۳۴۵۶۷۸۹".indexOf(c); });
    var dl = detectLang(text);
    if (dl) state.lang = dl;
    var t = text.toLowerCase();
    function has(){ for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true; return false; }
    if (state.step === "done" && has("whatsapp bhejo","bhejo","send","بھیجو")){ sendWhatsApp(); return; }
    if (wantsBossTalk(text)){
      if (inFlow()){ state.d.intent = "Boss Talk"; bot(T("flowAck")).then(resumeStep); return; }
      if (state.step === "done"){ state.d = fresh().d; state.skipped = {}; state.askedDetails = false; }
      startIntent("Boss Talk"); return;
    }
    if (inFlow() && wantsExitFlow(text)){
      bot(T("whatToDo")).then(showMenu); return;
    }
    if (inFlow() && wantsSkip(text)){
      if (state.step === "details"){ showSummary(); return; }
      skipStep(state.step); return;
    }
    if (inFlow()){
      var small = smallTalkReply(text);
      if (small){ bot(small).then(resumeStep); return; }
    }
    /* sawal hai to pehle jawab — naam/business/details mein kabhi na ghusao,
       aur jawab ke baad narmi se wapas usi step par (resumeStep) */
    if ((isQuestion(text) || (inFlow() && isTopicRequest(text))) && !(inFlow() && isStepAnswer(text))){
      handleQuestion(text); return;
    }
    if (state.step === "name"){
      var nm = parseName(text);
      /* naam generously accept karo — reject karke loop kabhi nahi.
         Naam samajh na aaye to skip karke aage barho, visitor atakay nahi. */
      if (nm && /[a-z\u0600-\u06FF]/i.test(nm) && nm.split(/\s+/).length <= 4 && nm.length <= 40){
        state.d.name = nm;
        askNextMissing();
      } else {
        state.skipped.name = true;
        bot(T("skipAck")).then(askNextMissing);
      }
      return;
    }
    if (state.step === "businessType"){ state.d.businessType = text.slice(0,60); askNextMissing(); return; }
    if (state.step === "service"){ state.d.service = text.slice(0,60); askNextMissing(); return; }
    if (state.step === "pages"){ state.d.pages = text.slice(0,40); askNextMissing(); return; }
    if (state.step === "details"){
      if (!has("skip","rehne do","چھوڑیں"))
        state.d.details = state.d.details ? state.d.details + " | " + text : text;
      showSummary(); return;
    }
    if (state.step === "freeQuestion"){
      state.step = "menu";
      if (handleIntentText(text)) return;
      fallbackReply(text); return;
    }
    if (!handleIntentText(text)) fallbackReply(text);
  }
  function handleIntentText(text){
    var t = text.toLowerCase();
    function has(){ for (var i = 0; i < arguments.length; i++) if (t.indexOf(arguments[i]) > -1) return true; return false; }
    function startButtons(topic){ setQuick(relatedOptions(topic)); }
    if (answerKnowledge(text)) return true;
    if (has("booking","appointment","online ordering","بکنگ","اپائنٹمنٹ")){
      bot(T("onlyWebsites")).then(function () { startButtons("services"); });
    } else if (has("demo","sample","portfolio","ڈیمو")){
      showDemos(text, false);
    } else if (has("banwani","banwana","banwao","website chahiye","i want a website","want a website","need a website","make my website","meri website banao","website bana do","project shuru","start my website","بنوانی","بنوانا","ویب سائٹ چاہیے")){
      if (has("chatbot","چیٹ بوٹ")) state.d.service = "Website Chatbot";
      startIntent("Website / Lead");
    } else if (has("price","qeemat","cost","charges","quote","قیمت")){
      bot(T("priceIntro")).then(function () { startButtons("price"); });
    } else if (has("chatbot","bot lag","چیٹ بوٹ")){
      state.d.service = "Website Chatbot";
      bot(T("chatbotReply")).then(function () { startButtons("chatbot"); });
    } else if (has("kitne din","time lagega","how long","کتنے دن")){
      bot(T("timeReply")).then(function () { startButtons("time"); });
    } else if (has("whatsapp","contact","rabta","email","instagram","fiverr","واٹس ایپ","رابطہ")){
      showContact(false);
    } else if (t.trim() === "acha" || t.trim() === "achha" || t.trim() === "ok" || t.trim() === "okay" || t.trim() === "theek hai" || t.trim() === "hmm"){
      bot(O("ack")).then(function () { setQuick(relatedOptions("general")); });
    } else if (has("salam","hello","hey","assalam","السلام","سلام","ہیلو") || t.trim() === "hi"){
      bot(T("greeting")).then(showMenu);
    } else if (has("shukriya","thanks","thank you","meharbani","شکریہ")){
      bot(T("thanks")).then(showMenu);
    } else return false;
    return true;
  }
  function fallbackReply(text){
    bot(T("fbText")).then(function () {
      setQuick(relatedOptions("fallback", text));
    });
  }

  box.querySelector("#rwc-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = ""; add(text, "user"); setQuick([]); handle(text);
  });
  fab.addEventListener("click", function () {
    box.classList.add("rwc-open"); fab.style.display = "none";
    if (!started){ started = true; state = fresh(); bot(WELCOME).then(showMenu); }
    setTimeout(function () { input.focus(); }, 300);
  });
  box.querySelector("#rwc-close").addEventListener("click", function () {
    box.classList.remove("rwc-open"); fab.style.display = "";
  });
  box.querySelector("#rwc-wa-head").addEventListener("click", function () {
    window.open("https://wa.me/" + WHATSAPP + "?text=" +
      encodeURIComponent("Assalam-o-Alaikum " + BUSINESS + "! Main aapki website se aa raha hoon, mujhe kuch maloomat chahiye."),
      "_blank", "noopener");
  });
})();
