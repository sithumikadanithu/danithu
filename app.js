const $ = (s, e = document) => e.querySelector(s),
  $$ = (s, e = document) => [...e.querySelectorAll(s)];
const T = {
  en: {
    home: "Home",
    about: "About",
    projects: "Projects",
    contact: "Contact",
    hi: "Hi, I'm",
    roles: "AI Enthusiast|Web Designer|Entrepreneur|Tech Explorer",
    cta1: "View projects",
    cta2: "Contact me",
    aT: "About me",
    bio: "I'm an aspiring entrepreneur and technology enthusiast from Sri Lanka, passionate about artificial intelligence, programming, networking, and building innovative digital solutions. I turn ideas into reality and keep learning every day.",
    qT: "Qualifications",
    plT: "Plans",
    pl: "Build impactful projects, grow my skills, and start my own business.",
    prT: "My projects",
    prS: "A few things I've built. Click a card to explore.",
    cT: "Let's talk",
    cS: "Want to work together or just say hi? Reach out anytime.",
    back: "← Back to projects",
    ft: "Built by Danithu",
  },
  si: {
    home: "මුල් පිටුව",
    about: "මා ගැන",
    projects: "ව්‍යාපෘති",
    contact: "සම්බන්ධ වන්න",
    hi: "හායි, මම",
    roles: "AI ලෝලියෙක්|වෙබ් නිර්මාණකරුවෙක්|ව්‍යවසායකයෙක්|තාක්ෂණ ගවේෂකයෙක්",
    cta1: "ව්‍යාපෘති බලන්න",
    cta2: "මට කතා කරන්න",
    aT: "මා ගැන",
    bio: "මම ශ්‍රී ලංකාවේ සිටින, කෘත්‍රිම බුද්ධිය, ක්‍රමලේඛනය, ජාලකරණය සහ නව්‍ය ඩිජිටල් විසඳුම් ගොඩනැගීමට ආසා කරන අභිලාෂී ව්‍යවසායකයෙක් සහ තාක්ෂණ ලෝලියෙක්. අදහස් යථාර්ථයක් කරමින් සෑම දිනකම ඉගෙනගන්නවා.",
    qT: "සුදුසුකම්",
    plT: "සැලසුම්",
    pl: "බලපෑම් සහිත ව්‍යාපෘති ගොඩනගා, කුසලතා වර්ධනය කර, මගේම ව්‍යාපාරයක් ආරම්භ කිරීම.",
    prT: "මගේ ව්‍යාපෘති",
    prS: "මා නිර්මාණය කළ දේවල් කිහිපයක්. බැලීමට කාඩ්පතක් ක්ලික් කරන්න.",
    cT: "කතා කරමු",
    cS: "එකට වැඩ කිරීමට හෝ සුබ පැතීමට අවශ්‍යද? ඕනෑම වේලාවක සම්බන්ධ වන්න.",
    back: "← ව්‍යාපෘති වෙත",
    ft: "Danithu විසින් නිර්මාණය කරන ලදී",
  },
  ta: {
    home: "முகப்பு",
    about: "என்னைப் பற்றி",
    projects: "திட்டப்பணிகள்",
    contact: "தொடர்பு",
    hi: "வணக்கம், நான்",
    roles: "AI ஆர்வலர்|வலை வடிவமைப்பாளர்|தொழில்முனைவோர்|தொழில்நுட்ப ஆய்வாளர்",
    cta1: "திட்டப்பணிகளைப் பார்",
    cta2: "தொடர்பு கொள்",
    aT: "என்னைப் பற்றி",
    bio: "நான் இலங்கையைச் சேர்ந்த, செயற்கை நுண்ணறிவு, நிரலாக்கம், வலையமைப்பு மற்றும் புதுமையான டிஜிட்டல் தீர்வுகளை உருவாக்குவதில் ஆர்வமுள்ள தொழில்முனைவோர் மற்றும் தொழில்நுட்ப ஆர்வலர். யோசனைகளை நிஜமாக்கி ஒவ்வொரு நாளும் கற்றுக்கொள்கிறேன்.",
    qT: "தகுதிகள்",
    plT: "எதிர்காலத் திட்டங்கள்",
    pl: "தாக்கம் ஏற்படுத்தும் திட்டப்பணிகளை உருவாக்கி, திறன்களை வளர்த்து, சொந்தத் தொழிலைத் தொடங்குவது.",
    prT: "எனது திட்டப்பணிகள்",
    prS: "நான் உருவாக்கிய சில படைப்புகள். பார்க்க ஒரு அட்டையைக் கிளிக் செய்யவும்.",
    cT: "பேசலாம்",
    cS: "இணைந்து பணியாற்ற அல்லது வணக்கம் சொல்ல விரும்புகிறீர்களா? எப்போது வேண்டுமானாலும் தொடர்பு கொள்ளுங்கள்.",
    back: "← திட்டப்பணிகளுக்குத் திரும்பு",
    ft: "Danithu உருவாக்கியது",
  },
  hi: {
    home: "होम",
    about: "मेरे बारे में",
    projects: "प्रोजेक्ट",
    contact: "संपर्क",
    hi: "नमस्ते, मैं",
    roles: "AI प्रेमी|वेब डिज़ाइनर|उद्यमी|टेक एक्सप्लोरर",
    cta1: "प्रोजेक्ट देखें",
    cta2: "मुझसे संपर्क करें",
    aT: "मेरे बारे में",
    bio: "मैं श्रीलंका का एक महत्वाकांक्षी उद्यमी और तकनीक प्रेमी हूँ, जिसे AI, प्रोग्रामिंग, नेटवर्किंग और नए डिजिटल समाधान बनाने का जुनून है। मैं विचारों को हकीकत बनाता हूँ और हर दिन सीखता हूँ।",
    qT: "योग्यताएँ",
    plT: "योजनाएँ",
    pl: "प्रभावशाली प्रोजेक्ट बनाना, कौशल बढ़ाना और अपना खुद का व्यवसाय शुरू करना।",
    prT: "मेरे प्रोजेक्ट",
    prS: "मेरे बनाए कुछ काम। देखने के लिए कार्ड पर क्लिक करें।",
    cT: "बात करते हैं",
    cS: "साथ काम करना चाहते हैं या बस हेलो कहना चाहते हैं? कभी भी संपर्क करें।",
    back: "← प्रोजेक्ट पर वापस",
    ft: "Danithu द्वारा निर्मित",
  },
  zh: {
    home: "首页",
    about: "关于我",
    projects: "项目",
    contact: "联系",
    hi: "你好，我是",
    roles: "AI 爱好者|网页设计师|创业者|科技探索者",
    cta1: "查看项目",
    cta2: "联系我",
    aT: "关于我",
    bio: "我来自斯里兰卡，是一名有抱负的创业者和科技爱好者，热衷于人工智能、编程、网络以及打造创新的数字解决方案。我把想法变成现实，并每天持续学习。",
    qT: "资历",
    plT: "计划",
    pl: "打造有影响力的项目，提升技能，创办自己的事业。",
    prT: "我的项目",
    prS: "我做过的一些作品，点击卡片了解更多。",
    cT: "聊一聊",
    cS: "想合作或只是打个招呼？欢迎随时联系。",
    back: "← 返回项目",
    ft: "由 Danithu 制作",
  },
};
const X = {
  en: {
    askT: "Ask Danithu",
    askS: "Tap a question and get an instant answer.",
    q1: "Who are you?",
    q2: "What are you working on?",
    q3: "What are your plans?",
    q4: "How can I contact you?",
    a1: "I'm Danithu, an aspiring entrepreneur and tech enthusiast from Sri Lanka who loves AI, web design and building ideas.",
    a2: "I'm building this website, learning more about AI, and designing new web projects. See the Projects page for the latest.",
    a4: "Email me at sithumikadanithu@gmail.com or message me on WhatsApp. All my links are on the Contact page.",
  },
  si: {
    askT: "Danithu ගෙන් අහන්න",
    askS: "ප්‍රශ්නයක් තෝරා ක්ෂණික පිළිතුරක් ලබාගන්න.",
    q1: "ඔබ කවුද?",
    q2: "ඔබ දැන් මොකක්ද කරන්නේ?",
    q3: "ඔබේ සැලසුම් මොනවාද?",
    q4: "ඔබව සම්බන්ධ කරගන්නේ කොහොමද?",
    a1: "මම Danithu, ශ්‍රී ලංකාවේ සිටින අභිලාෂී ව්‍යවසායකයෙක් සහ තාක්ෂණ ලෝලියෙක්. AI, වෙබ් නිර්මාණය සහ අදහස් ගොඩනැගීම මට ආසයි.",
    a2: "මම මේ වෙබ් අඩවිය ගොඩනගමින්, AI ගැන තව ඉගෙනගනිමින්, නව වෙබ් ව්‍යාපෘති නිර්මාණය කරමින් සිටිනවා. අලුත්ම දේවල් ව්‍යාපෘති පිටුවේ බලන්න.",
    a4: "sithumikadanithu@gmail.com වෙත ඊමේල් කරන්න, නැතහොත් WhatsApp මගින් පණිවිඩයක් එවන්න. සියලු සබැඳි සම්බන්ධ වන්න පිටුවේ තිබේ.",
  },
  ta: {
    askT: "Danithu-விடம் கேளுங்கள்",
    askS: "ஒரு கேள்வியைத் தொட்டால் உடனடிப் பதில் கிடைக்கும்.",
    q1: "நீங்கள் யார்?",
    q2: "இப்போது என்ன செய்கிறீர்கள்?",
    q3: "உங்கள் எதிர்காலத் திட்டங்கள் என்ன?",
    q4: "உங்களை எப்படித் தொடர்பு கொள்வது?",
    a1: "நான் Danithu, இலங்கையைச் சேர்ந்த தொழில்முனைவோர் மற்றும் தொழில்நுட்ப ஆர்வலர். AI, வலை வடிவமைப்பு மற்றும் புதிய யோசனைகளை உருவாக்குவது எனக்குப் பிடிக்கும்.",
    a2: "இந்த இணையதளத்தை உருவாக்கி, AI பற்றி மேலும் கற்று, புதிய வலைத் திட்டப்பணிகளை வடிவமைத்து வருகிறேன். புதியவற்றைத் திட்டப்பணிகள் பக்கத்தில் பாருங்கள்.",
    a4: "sithumikadanithu@gmail.com-க்கு மின்னஞ்சல் அனுப்புங்கள் அல்லது WhatsApp-இல் செய்தி அனுப்புங்கள். எல்லா இணைப்புகளும் தொடர்பு பக்கத்தில் உள்ளன.",
  },
  hi: {
    askT: "Danithu से पूछें",
    askS: "कोई सवाल चुनें और तुरंत जवाब पाएँ।",
    q1: "आप कौन हैं?",
    q2: "आप अभी क्या बना रहे हैं?",
    q3: "आपकी योजनाएँ क्या हैं?",
    q4: "आपसे संपर्क कैसे करें?",
    a1: "मैं Danithu हूँ, श्रीलंका का एक महत्वाकांक्षी उद्यमी और तकनीक प्रेमी, जिसे AI, वेब डिज़ाइन और नए विचारों को बनाना पसंद है।",
    a2: "मैं यह वेबसाइट बना रहा हूँ, AI के बारे में और सीख रहा हूँ और नए वेब प्रोजेक्ट डिज़ाइन कर रहा हूँ। ताज़ा काम प्रोजेक्ट पेज पर देखें।",
    a4: "sithumikadanithu@gmail.com पर ईमेल करें या WhatsApp पर संदेश भेजें। मेरे सभी लिंक संपर्क पेज पर हैं।",
  },
  zh: {
    askT: "问问 Danithu",
    askS: "点一个问题，立刻得到回答。",
    q1: "你是谁？",
    q2: "你在做什么？",
    q3: "你有什么计划？",
    q4: "怎么联系你？",
    a1: "我是 Danithu，来自斯里兰卡的创业者和科技爱好者，热爱 AI、网页设计和把想法变成作品。",
    a2: "我正在搭建这个网站，继续学习 AI，并设计新的网页项目。最新作品请看项目页面。",
    a4: "请发邮件到 sithumikadanithu@gmail.com，或通过 WhatsApp 联系我。所有链接都在联系页面。",
  },
};
for (const l in X) Object.assign(T[l], X[l]);
const X2 = {
  en: {
    all: "All",
    qrT: "Scan to save my contact",
    qrS: "Point your phone camera at the code, or tap the button below.",
    vcf: "Download contact (.vcf)",
  },
  si: {
    all: "සියල්ල",
    qrT: "මගේ සම්බන්ධතා විස්තර සුරැකීමට ස්කෑන් කරන්න",
    qrS: "ඔබේ ෆෝන් කැමරාව කේතය දෙසට යොමු කරන්න, නැතහොත් පහත බොත්තම ඔබන්න.",
    vcf: "සම්බන්ධතාව බාගන්න (.vcf)",
  },
  ta: {
    all: "அனைத்தும்",
    qrT: "என் தொடர்பைச் சேமிக்க ஸ்கேன் செய்யுங்கள்",
    qrS: "உங்கள் தொலைபேசிக் கேமராவைக் குறியீட்டின் மீது காட்டுங்கள், அல்லது கீழுள்ள பொத்தானைத் தட்டுங்கள்.",
    vcf: "தொடர்பைப் பதிவிறக்கு (.vcf)",
  },
  hi: {
    all: "सभी",
    qrT: "मेरा संपर्क सेव करने के लिए स्कैन करें",
    qrS: "अपने फ़ोन का कैमरा कोड पर रखें, या नीचे दिया बटन दबाएँ।",
    vcf: "संपर्क डाउनलोड करें (.vcf)",
  },
  zh: {
    all: "全部",
    qrT: "扫码保存我的联系方式",
    qrS: "用手机相机对准二维码，或点击下方按钮。",
    vcf: "下载联系人 (.vcf)",
  },
};
for (const l in X2) Object.assign(T[l], X2[l]);
const X3 = {
  en: {
    egT: "You found the secret!",
    egS: "Curious minds build great things. Let's make something together.",
    egB: "Say hello",
  },
  si: {
    egT: "ඔබ රහස සොයා ගත්තා!",
    egS: "කුතුහලයෙන් පිරි මනස් විශිෂ්ට දේවල් ගොඩනගයි. එකට යමක් නිර්මාණය කරමු.",
    egB: "හායි කියන්න",
  },
  ta: {
    egT: "நீங்கள் ரகசியத்தைக் கண்டுபிடித்துவிட்டீர்கள்!",
    egS: "ஆர்வமுள்ள மனங்கள் சிறந்தவற்றை உருவாக்கும். சேர்ந்து ஏதாவது உருவாக்குவோம்.",
    egB: "வணக்கம் சொல்லுங்கள்",
  },
  hi: {
    egT: "आपने राज़ ढूँढ लिया!",
    egS: "जिज्ञासु दिमाग़ बड़ी चीज़ें बनाते हैं। चलिए साथ कुछ बनाते हैं।",
    egB: "नमस्ते कहें",
  },
  zh: {
    egT: "你发现了彩蛋！",
    egS: "好奇的头脑能创造伟大的事物。一起做点什么吧。",
    egB: "打个招呼",
  },
};
for (const l in X3) Object.assign(T[l], X3[l]);
let cur = -1,
  tm;
const K = ["a1", "a2", "pl", "a4"];
function qs() {
  const q = $("#qs");
  if (!q) return;
  q.innerHTML = K.map(
    (k, i) =>
      `<button class="${i == cur ? "on" : ""}" data-i=${i}>${T[L]["q" + (i + 1)]}</button>`,
  ).join("");
  $$("button", q).forEach((b) => (b.onclick = () => say(+b.dataset.i)));
  if (cur >= 0) $("#ans").textContent = T[L][K[cur]];
}
function say(i) {
  cur = i;
  clearTimeout(tm);
  qs();
  const a = $("#ans"),
    s = T[L][K[i]];
  let n = 0;
  a.textContent = "";
  (function t() {
    a.textContent = s.slice(0, ++n);
    if (n < s.length) tm = setTimeout(t, 18);
  })();
}
const P = document.body.dataset.p,
  H = document.documentElement;
document.body.insertAdjacentHTML(
  "afterbegin",
  `<canvas id=bg></canvas><div id=glow></div><header><a class=logo href=index.html>Danithu<span>.</span></a><nav>${[
    ["index", "home"],
    ["about", "about"],
    ["projects", "projects"],
    ["contact", "contact"],
  ]
    .map(
      (n) =>
        `<a href=${n[0]}.html data-t=${n[1]} class="${n[0] == P ? "on" : ""}"></a>`,
    )
    .join(
      "",
    )}</nav><div class=ctl><select id=lg aria-label=Language><option value=en>EN<option value=si>සිං<option value=ta>தமி<option value=hi>हिं<option value=zh>中文</select><button id=sd aria-label=Sound>♪</button><button id=th aria-label="Dark / light">◐</button></div></header>`,
);
document.body.insertAdjacentHTML("beforeend", "<footer data-t=ft></footer>");
let L = localStorage.lang || "en";
function setL(l) {
  L = l;
  localStorage.lang = l;
  H.lang = l;
  $("#lg").value = l;
  $$("[data-t]").forEach((e) => (e.textContent = T[l][e.dataset.t]));
  qs();
}
$("#lg").onchange = (e) => setL(e.target.value);
setL(L);
H.dataset.th = localStorage.th || "dark";
$("#th").onclick = () => {
  H.dataset.th = localStorage.th = H.dataset.th == "dark" ? "light" : "dark";
};
let ri = 0,
  ci = 0,
  d = 0;
(function ty() {
  const e = $("#role");
  if (!e) return;
  const w = T[L].roles.split("|")[ri];
  ci += d ? -1 : 1;
  e.textContent = w.slice(0, ci);
  let t = d ? 40 : 90;
  if (!d && ci >= w.length) {
    d = 1;
    t = 1400;
  } else if (d && ci <= 0) {
    d = 0;
    ri = (ri + 1) % 4;
    t = 300;
  }
  setTimeout(ty, t);
})();
const io = new IntersectionObserver(
  (a) => a.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.15 },
);
$$(".rv").forEach((e, i) => {
  e.style.transitionDelay = (i % 4) * 0.1 + "s";
  io.observe(e);
});
$$(".card").forEach((c) => {
  c.onmousemove = (e) => {
    const r = c.getBoundingClientRect(),
      a = (e.clientX - r.left) / r.width - 0.5,
      b = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(700px) rotateY(${a * 10}deg) rotateX(${-b * 10}deg) translateY(-4px)`;
  };
  c.onmouseleave = () => (c.style.transform = "");
});
const c = $("#bg"),
  x = c.getContext("2d"),
  g = $("#glow"),
  m = { x: -999, y: -999 };
let W,
  Hh,
  pts = [];
function rs() {
  W = c.width = innerWidth;
  Hh = c.height = innerHeight;
  pts = Array.from({ length: Math.min(90, (W / 14) | 0) }, () => ({
    x: Math.random() * W,
    y: Math.random() * Hh,
    vx: Math.random() - 0.5,
    vy: Math.random() - 0.5,
  }));
}
addEventListener("resize", rs);
rs();
addEventListener("mousemove", (e) => {
  m.x = e.clientX;
  m.y = e.clientY;
  g.style.transform = `translate(${m.x}px,${m.y}px)`;
});
(function f() {
  x.clearRect(0, 0, W, Hh);
  pts.forEach((p, i) => {
    p.x = (p.x + p.vx + W) % W;
    p.y = (p.y + p.vy + Hh) % Hh;
    x.fillStyle = "#ffb86b";
    x.fillRect(p.x, p.y, 2, 2);
    for (let j = i + 1; j < pts.length; j++) {
      const q = pts[j],
        d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < 120) {
        x.strokeStyle = `rgba(123,108,255,${0.3 - d / 450})`;
        x.beginPath();
        x.moveTo(p.x, p.y);
        x.lineTo(q.x, q.y);
        x.stroke();
      }
    }
    const d = Math.hypot(p.x - m.x, p.y - m.y);
    if (d < 170) {
      x.strokeStyle = `rgba(255,184,107,${0.6 - d / 300})`;
      x.beginPath();
      x.moveTo(p.x, p.y);
      x.lineTo(m.x, m.y);
      x.stroke();
    }
  });
  requestAnimationFrame(f);
})();

const oc = $("#orb");
if (oc) {
  const o = oc.getContext("2d"),
    S = (oc.width = oc.height = 600),
    N = 140,
    pt = [],
    ln = [],
    R = 250;
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N,
      r = Math.sqrt(1 - y * y),
      a = i * 2.4;
    pt.push([Math.cos(a) * r, y, Math.sin(a) * r]);
  }
  pt.forEach((p, i) =>
    pt.forEach(
      (q, j) =>
        j > i &&
        Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) < 0.5 &&
        ln.push([i, j]),
    ),
  );
  let tx = 0,
    ty = 0,
    rx = 0,
    ry = 0;
  const bx = oc.parentNode;
  bx.onmousemove = (e) => {
    const r = bx.getBoundingClientRect();
    tx = (e.clientY - r.top) / r.height - 0.5;
    ty = ((e.clientX - r.left) / r.width - 0.5) * 2;
  };
  bx.onmouseleave = () => (tx = ty = 0);
  (function d(t) {
    o.clearRect(0, 0, S, S);
    rx += (tx - rx) * 0.06;
    ry += (ty - ry) * 0.06;
    const A = t / 2500 + ry,
      cA = Math.cos(A),
      sA = Math.sin(A),
      cB = Math.cos(rx),
      sB = Math.sin(rx),
      pu = 1 + 0.04 * Math.sin(t / 500);
    const g = o.createRadialGradient(300, 300, 40, 300, 300, 300 * pu);
    g.addColorStop(0, "rgba(123,108,255,.3)");
    g.addColorStop(1, "rgba(123,108,255,0)");
    o.fillStyle = g;
    o.fillRect(0, 0, S, S);
    const q = pt.map((p) => {
      const x = p[0] * cA + p[2] * sA,
        z = -p[0] * sA + p[2] * cA;
      return [300 + x * R, 300 + (p[1] * cB - z * sB) * R, p[1] * sB + z * cB];
    });
    ln.forEach((l) => {
      const a = q[l[0]],
        b = q[l[1]],
        z = (a[2] + b[2]) / 2;
      o.strokeStyle = `rgba(${z > 0 ? "255,184,107" : "123,108,255"},${0.12 + (0.3 * (z + 1)) / 2})`;
      o.beginPath();
      o.moveTo(a[0], a[1]);
      o.lineTo(b[0], b[1]);
      o.stroke();
    });
    q.forEach((p) => {
      o.fillStyle = p[2] > 0 ? "#ffb86b" : "#9a8dff";
      o.globalAlpha = 0.4 + (0.6 * (p[2] + 1)) / 2;
      o.beginPath();
      o.arc(p[0], p[1], 1.5 + (2.5 * (p[2] + 1)) / 2, 0, 7);
      o.fill();
    });
    o.globalAlpha = 1;
    requestAnimationFrame(d);
  })(0);
}
$$("#fl button").forEach(
  (b) =>
    (b.onclick = () => {
      $$("#fl button").forEach((x) => x.classList.toggle("on", x == b));
      $$(".grid .card").forEach((c) =>
        c.classList.toggle(
          "off",
          b.dataset.f != "all" && c.dataset.c != b.dataset.f,
        ),
      );
    }),
);
$$(".soc").forEach((s) => {
  s.onmousemove = (e) => {
    const r = s.getBoundingClientRect();
    s.style.transform = `translate(${(e.clientX - r.left - r.width / 2) / 6}px,${(e.clientY - r.top - r.height / 2) / 6}px) scale(1.05)`;
  };
  s.onmouseleave = () => (s.style.transform = "");
});

let snd = localStorage.snd == "1",
  AC,
  lh;
function tone(f, d = 0.08, v = 0.04, ty = "sine", at = 0, f2) {
  if (!snd) return;
  AC = AC || new (window.AudioContext || webkitAudioContext)();
  AC.resume();
  const t = AC.currentTime + at,
    o = AC.createOscillator(),
    g = AC.createGain();
  o.type = ty;
  o.frequency.setValueAtTime(f, t);
  f2 && o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(v, t);
  g.gain.exponentialRampToValueAtTime(1e-4, t + d);
  o.connect(g);
  g.connect(AC.destination);
  o.start(t);
  o.stop(t + d);
}
const sd = $("#sd");
function sdu() {
  sd.classList.toggle("off", !snd);
  sd.title = snd ? "Sound on" : "Sound off";
  sd.setAttribute("aria-pressed", snd);
}
sd.onclick = () => {
  snd = !snd;
  localStorage.snd = snd ? 1 : 0;
  sdu();
  tone(880, 0.12, 0.05, "triangle");
};
sdu();
document.addEventListener("mouseover", (e) => {
  const t = e.target.closest("a,button,.card,.soc");
  if (t && t != lh) tone(700, 0.04, 0.012);
  lh = t;
});
document.addEventListener("click", (e) => {
  if (e.target.closest("a,button")) {
    tone(440, 0.09, 0.04, "triangle");
    tone(880, 0.09, 0.03, "triangle", 0.05);
  }
});
const wp = document.createElement("div");
wp.id = "wipe";
wp.textContent = "Danithu.";
document.body.appendChild(wp);
const rm = matchMedia("(prefers-reduced-motion:reduce)").matches,
  EZ = "transform .6s cubic-bezier(.77,0,.18,1)";
if (!rm) wp.style.transform = "translateY(0)";
H.classList.add("rdy");
if (!rm)
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      wp.style.transition = EZ;
      wp.style.transform = "translateY(-100%)";
    }),
  );
document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (
    rm ||
    !a ||
    e.defaultPrevented ||
    e.button ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    a.target ||
    a.hasAttribute("download") ||
    a.host != location.host ||
    a.protocol != location.protocol
  )
    return;
  const nm = (p) => p.replace(/index\.html$/, "");
  if (
    !/(\.html|\/)$/.test(a.pathname) ||
    nm(a.pathname) == nm(location.pathname)
  )
    return;
  e.preventDefault();
  tone(180, 0.5, 0.04, "sine", 0, 800);
  wp.style.transition = "none";
  wp.style.transform = "translateY(100%)";
  wp.offsetWidth;
  wp.style.transition = EZ;
  wp.style.transform = "translateY(0)";
  setTimeout(() => (location.href = a.href), 600);
});
addEventListener("pageshow", (e) => {
  if (e.persisted) {
    wp.style.transition = "none";
    wp.style.transform = "translateY(100%)";
  }
});
function egg() {
  if ($("#eg")) return;
  [523, 659, 784, 1047, 1319].forEach((f, i) =>
    tone(f, 0.25, 0.05, "triangle", i * 0.12),
  );
  const el = document.createElement("div");
  el.id = "eg";
  el.innerHTML =
    '<canvas></canvas><div class=egc><h2 data-t=egT></h2><p data-t=egS></p><a class="btn p" href=contact.html data-t=egB></a><button aria-label=Close>×</button></div>';
  document.body.appendChild(el);
  $$("[data-t]", el).forEach((e) => (e.textContent = T[L][e.dataset.t]));
  $("button", el).onclick = closeEgg;
  const cv = $("canvas", el),
    k = cv.getContext("2d"),
    dr = Array.from(
      { length: Math.ceil(innerWidth / 16) },
      () => -Math.random() * 50,
    );
  cv.width = innerWidth;
  cv.height = innerHeight;
  el.ri = setInterval(() => {
    k.fillStyle = "rgba(6,7,13,.12)";
    k.fillRect(0, 0, cv.width, cv.height);
    k.fillStyle = "#5dff9b";
    k.font = "15px monospace";
    dr.forEach((y, i) => {
      k.fillText(
        String.fromCharCode(12448 + Math.random() * 96),
        i * 16,
        y * 16,
      );
      dr[i] = y * 16 > cv.height && Math.random() > 0.97 ? 0 : y + 1;
    });
  }, 45);
}
function closeEgg() {
  const el = $("#eg");
  if (!el) return;
  clearInterval(el.ri);
  el.remove();
  H.classList.add("hk");
}
const KS =
  "ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a".split(
    ",",
  );
let ki = 0;
addEventListener("keydown", (e) => {
  if (e.key == "Escape") return closeEgg();
  const k = e.key.length > 1 ? e.key : e.key.toLowerCase();
  ki = k == KS[ki] ? ki + 1 : k == KS[0] ? 1 : 0;
  if (ki == KS.length) {
    ki = 0;
    egg();
  }
});
let lc = 0,
  lt;
$(".logo").addEventListener("click", (e) => {
  if (P != "index") return;
  e.preventDefault();
  lc++;
  clearTimeout(lt);
  lt = setTimeout(() => (lc = 0), 900);
  if (lc >= 5) {
    lc = 0;
    egg();
  }
});
console.log(
  "%cPsst... try the Konami code, or tap the logo 5 times on the home page.",
  "color:#ffb86b",
);
