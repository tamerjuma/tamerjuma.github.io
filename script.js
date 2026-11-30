
/* ==========================================
   PRISOFT PORTFOLIO - INTERACTIVE ENGINE
   ========================================== */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const translations = {
  en: {
    navHome:"Home",navAbout:"About",navServices:"Services",
    navProjects:"Projects",navSkills:"Skills",navJourney:"Journey",
    navContact:"Let's Talk",

    availability:"Available for new projects",
    heroEyebrow:"SOFTWARE ENGINEER & DIGITAL CREATOR",
    heroLine1:"Building ideas",heroLine2:"into digital",heroLine3:"experiences.",
    heroDesc:"I design, develop and transform ideas into powerful digital products, intelligent systems and meaningful experiences.",
    exploreProjects:"Explore Projects",contactMe:"Contact Me",
    scrollExplore:"SCROLL TO EXPLORE",

    aboutLabel:"ABOUT ME",aboutTitle:"Technology meets creativity.",
    aboutBadge:"Digital creator",
    aboutHeading:"I turn complex ideas into practical solutions.",
    aboutText:"I'm a software developer and IT professional passionate about building applications, digital systems and creative technology experiences. My work combines development, technical support, digital content and continuous learning.",
    aboutText2:"From web applications and desktop tools to games, automation and AI-powered ideas, I enjoy exploring how technology can solve real-world challenges.",
    yearsExperience:"Years of IT experience",learning:"Continuous learning",
    viewJourney:"Explore my journey",

    servicesLabel:"WHAT I DO",servicesTitle:"Digital solutions. Real impact.",
    servicesDesc:"A combination of engineering, creativity and technology.",
    serviceWeb:"Web Development",
    serviceWebDesc:"Modern websites, web applications, dashboards and custom digital platforms.",
    serviceMobile:"Mobile Applications",
    serviceMobileDesc:"Cross-platform mobile applications and Android development.",
    serviceERP:"POS & ERP",
    serviceERPDesc:"Business tools, inventory, billing, reporting and operational systems.",
    serviceAI:"AI & Automation",
    serviceAIDesc:"Python utilities, automation workflows, AI experiments and productivity tools.",
    serviceIT:"IT & Networking",
    serviceITDesc:"Networking, troubleshooting, technical support and infrastructure.",
    serviceCreative:"Creative & Media",
    serviceCreativeDesc:"Motion graphics, video production, visual content and social media.",
    serviceSEO:"SEO & Digital Growth",
    serviceSEODesc:"Search engine optimization, technical SEO and digital visibility.",
    serviceGames:"Game Development",
    serviceGamesDesc:"Interactive experiences, game mechanics and educational games.",

    projectsLabel:"SELECTED WORK",
    projectsTitle:"Ideas in action. Projects that matter.",
    projectsDesc:"Experiments, applications and digital products built with purpose.",
    filterAll:"All",filterApps:"Applications",filterGames:"Games",filterAI:"AI & Tech",
    rahalDesc:"An educational adventure exploring culture, history and geography through interactive gameplay.",
    hubDesc:"A desktop management system for workspace operations, sessions, billing and customer records.",
    airDesc:"An AI and machine-learning concept focused on environmental awareness and air quality.",
    starsDesc:"ERP system concept and implementation focused on organizational and business operations.",
    sudadDesc:"A cashier and point-of-sale software concept for streamlined retail operations.",
    autoDesc:"Scripts, utilities and workflow automation for repetitive tasks and productivity.",
    projectsNote:"Project images and video previews can be replaced with actual screenshots and demos.",

    skillsLabel:"TECHNOLOGY",skillsTitle:"Tools of my craft.",
    skillsDesc:"Explore the technologies and areas I work with.",
    skillsInstruction:"Drag the floating technology tokens.",

    journeyLabel:"MY JOURNEY",journeyTitle:"Experience that connects.",
    jobMada:"Technical Support & Network Technician",
    jobMadaDesc:"Network infrastructure, router configuration, ISP troubleshooting, switches, wireless access points, server support and fiber optics.",
    jobDev:"Full-Stack Developer & Digital Projects",
    jobDevDesc:"Web and desktop software, applications, business systems, digital projects, automation and creative technology.",
    jobOps:"Operations & Data Support",
    jobOpsOrg:"Humanitarian and local initiatives",
    jobOpsDate:"Project-based",
    jobOpsDesc:"Registration, reporting, data management and operations support, including work related to displaced people and operational statistics.",
    eduBsc:"BSc Computer Information Systems",
    eduBscDesc:"Bachelor's degree in Computer Information Systems.",
    eduDiploma:"Educational Qualification Diploma",
    eduSEO:"SEO Professional Course",
    ongoing:"ONGOING",
    eduMaster:"Master's Studies",
    eduMasterSub:"Advanced Technology Studies",
    eduMasterDesc:"Currently pursuing master's studies and continuing academic development.",

    showreelLabel:"CREATIVE SHOWCASE",
    showreelTitle:"Code. Create. Visualize.",
    showreelDesc:"A visual collection of development, creative content, digital experiments and ideas.",
    showreelBtn:"Explore the portfolio",

    contactLabel:"LET'S CONNECT",
    contactTitle:"Let's build something meaningful.",
    contactDesc:"Have an idea, project or collaboration in mind? Let's talk about turning it into something real.",
    contactCardLabel:"LET'S MAKE IT HAPPEN",
    footerText:"Engineering digital experiences, one idea at a time.",
    rights:"All rights reserved.",
    aiOnline:"Digital assistant",
    aiWelcome:"Hello! I'm PRISOFT's digital assistant. Ask me about Tamer's projects, skills or collaboration.",
    aiQuickProjects:"Projects",aiQuickSkills:"Skills",aiQuickContact:"Contact",
    commandLanguage:"Change Language",

    aiProjects:"Tamer has worked on Rahal, PRISOFT Hub, AirAware, Stars of Hope ERP, Sudad Cashier and various automation and software projects.",
    aiSkills:"Areas include web development, Python, desktop software, mobile applications, POS and ERP, AI/ML exploration, networking, SEO and creative media.",
    aiContact:"You can contact Tamer at prisoft@live.com, through LinkedIn or GitHub.",
    aiAbout:"Tamer Jomaa is a software developer and IT professional based in Gaza, Palestine, working on software, digital solutions, IT support and creative technology.",
    aiFallback:"I can tell you about Tamer's projects, technical skills, experience or ways to contact him. Try asking about projects, skills or contact."
  },

  ar: {
    navHome:"الرئيسية",navAbout:"من أنا",navServices:"الخدمات",
    navProjects:"المشاريع",navSkills:"المهارات",navJourney:"المسيرة",
    navContact:"تواصل معي",

    availability:"متاح للعمل على مشاريع جديدة",
    heroEyebrow:"مهندس برمجيات وصانع تجارب رقمية",
    heroLine1:"أحوّل الأفكار",heroLine2:"إلى تجارب",heroLine3:"رقمية مميزة.",
    heroDesc:"أصمم وأطور وأحوّل الأفكار إلى منتجات رقمية قوية، وأنظمة ذكية، وتجارب تقنية ذات معنى.",
    exploreProjects:"استكشف المشاريع",contactMe:"تواصل معي",
    scrollExplore:"اكتشف المزيد",

    aboutLabel:"من أنا",aboutTitle:"حيث تلتقي التقنية بالإبداع.",
    aboutBadge:"صانع حلول رقمية",
    aboutHeading:"أحوّل الأفكار المعقدة إلى حلول عملية.",
    aboutText:"أنا مطور برمجيات ومتخصص في تقنية المعلومات، شغوف ببناء التطبيقات والأنظمة الرقمية والتجارب التقنية الإبداعية. يجمع عملي بين التطوير والدعم الفني والمحتوى الرقمي والتعلم المستمر.",
    aboutText2:"من تطبيقات الويب وبرامج سطح المكتب إلى الألعاب والأتمتة وأفكار الذكاء الاصطناعي، أستمتع باستكشاف كيف يمكن للتكنولوجيا حل تحديات واقعية.",
    yearsExperience:"سنوات خبرة تقنية",learning:"تعلم مستمر",
    viewJourney:"اكتشف مسيرتي",

    servicesLabel:"ماذا أقدم",servicesTitle:"حلول رقمية. أثر حقيقي.",
    servicesDesc:"مزيج من الهندسة والإبداع والتكنولوجيا.",
    serviceWeb:"تطوير مواقع الويب",
    serviceWebDesc:"مواقع حديثة، تطبيقات ويب، لوحات تحكم ومنصات رقمية مخصصة.",
    serviceMobile:"تطبيقات الهاتف",
    serviceMobileDesc:"تطبيقات متعددة المنصات وتطوير تطبيقات أندرويد.",
    serviceERP:"أنظمة POS و ERP",
    serviceERPDesc:"أنظمة أعمال ومخزون وفوترة وتقارير وإدارة العمليات.",
    serviceAI:"الذكاء الاصطناعي والأتمتة",
    serviceAIDesc:"أدوات Python وأتمتة سير العمل وتجارب الذكاء الاصطناعي وأدوات الإنتاجية.",
    serviceIT:"تقنية المعلومات والشبكات",
    serviceITDesc:"الشبكات واستكشاف الأخطاء والدعم الفني والبنية التحتية.",
    serviceCreative:"الإبداع والإعلام",
    serviceCreativeDesc:"موشن جرافيك وإنتاج فيديو ومحتوى بصري ووسائل التواصل.",
    serviceSEO:"SEO والنمو الرقمي",
    serviceSEODesc:"تحسين محركات البحث والتحسين التقني ورفع الظهور الرقمي.",
    serviceGames:"تطوير الألعاب",
    serviceGamesDesc:"تجارب تفاعلية وآليات ألعاب وألعاب تعليمية.",

    projectsLabel:"أعمال مختارة",
    projectsTitle:"أفكار تتحول إلى مشاريع.",
    projectsDesc:"تجارب وتطبيقات ومنتجات رقمية يتم تطويرها بهدف.",
    filterAll:"الكل",filterApps:"تطبيقات",filterGames:"ألعاب",filterAI:"AI وتقنية",
    rahalDesc:"لعبة مغامرات تعليمية تستكشف الثقافة والتاريخ والجغرافيا عبر تجربة تفاعلية.",
    hubDesc:"برنامج إدارة مكتبي لعمليات مساحة العمل والجلسات والفواتير وسجلات العملاء.",
    airDesc:"مفهوم يعتمد على الذكاء الاصطناعي والتعلم الآلي لتعزيز الوعي البيئي وجودة الهواء.",
    starsDesc:"نظام ERP يهتم بالعمليات التنظيمية وإدارة الأعمال.",
    sudadDesc:"مفهوم برنامج كاشير ونقاط بيع لتسهيل عمليات البيع بالتجزئة.",
    autoDesc:"سكريبتات وأدوات وأتمتة للمهام المتكررة وتحسين الإنتاجية.",
    projectsNote:"يمكن استبدال صور المشاريع ومعايناتها بصور الشاشة والفيديوهات الفعلية.",

    skillsLabel:"التقنيات",skillsTitle:"الأدوات التي أصنع بها.",
    skillsDesc:"استكشف التقنيات والمجالات التي أعمل بها.",
    skillsInstruction:"اسحب رموز التقنيات المتحركة.",

    journeyLabel:"مسيرتي",journeyTitle:"خبرات تجمع بين التقنية والواقع.",
    jobMada:"الدعم الفني وفني شبكات",
    jobMadaDesc:"البنية التحتية للشبكات وإعداد أجهزة الراوتر ومعالجة مشكلات مزودي الإنترنت والسويتشات ونقاط الوصول اللاسلكية والخوادم والألياف الضوئية.",
    jobDev:"مطور Full Stack ومشاريع رقمية",
    jobDevDesc:"برمجيات الويب وسطح المكتب والتطبيقات وأنظمة الأعمال والمشاريع الرقمية والأتمتة والتقنيات الإبداعية.",
    jobOps:"الدعم التشغيلي وإدارة البيانات",
    jobOpsOrg:"مبادرات إنسانية ومحلية",
    jobOpsDate:"حسب المشروع",
    jobOpsDesc:"التسجيل والتقارير وإدارة البيانات والدعم التشغيلي، بما في ذلك أعمال مرتبطة بالنازحين والإحصاءات التشغيلية.",
    eduBsc:"بكالوريوس نظم المعلومات الحاسوبية",
    eduBscDesc:"درجة البكالوريوس في نظم المعلومات الحاسوبية.",
    eduDiploma:"دبلوم التأهيل التربوي",
    eduSEO:"دورة احترافية في SEO",
    ongoing:"مستمر",
    eduMaster:"دراسات الماجستير",
    eduMasterSub:"دراسات تقنية متقدمة",
    eduMasterDesc:"أتابع حالياً دراسات الماجستير والتطوير الأكاديمي.",

    showreelLabel:"عرض إبداعي",
    showreelTitle:"برمج. ابتكر. أبدع.",
    showreelDesc:"مجموعة مرئية من التطوير والمحتوى الإبداعي والتجارب الرقمية والأفكار.",
    showreelBtn:"استكشف الأعمال",

    contactLabel:"لنتواصل",
    contactTitle:"لنصنع شيئاً يستحق.",
    contactDesc:"لديك فكرة أو مشروع أو فرصة تعاون؟ لنتحدث عن تحويلها إلى واقع.",
    contactCardLabel:"لنبدأ التنفيذ",
    footerText:"هندسة تجارب رقمية، فكرة تلو الأخرى.",
    rights:"جميع الحقوق محفوظة.",
    aiOnline:"المساعد الرقمي",
    aiWelcome:"مرحباً! أنا المساعد الرقمي لـ PRISOFT. اسألني عن مشاريع تامر أو مهاراته أو طرق التعاون.",
    aiQuickProjects:"المشاريع",aiQuickSkills:"المهارات",aiQuickContact:"التواصل",
    commandLanguage:"تغيير اللغة",

    aiProjects:"عمل تامر على مشاريع رحال وPRISOFT Hub وAirAware وStars of Hope ERP وSudad Cashier ومشاريع برمجية وأتمتة متنوعة.",
    aiSkills:"تشمل المجالات تطوير الويب وPython وبرامج سطح المكتب وتطبيقات الهاتف وأنظمة POS وERP وتجارب AI/ML والشبكات وSEO والإعلام الإبداعي.",
    aiContact:"يمكن التواصل مع تامر عبر prisoft@live.com أو LinkedIn أو GitHub.",
    aiAbout:"تامر جمعة مطور برمجيات ومتخصص في تقنية المعلومات من غزة، فلسطين، يعمل في البرمجيات والحلول الرقمية والدعم التقني والتقنيات الإبداعية.",
    aiFallback:"يمكنني الحديث عن مشاريع تامر ومهاراته وخبراته أو طرق التواصل معه. اسألني عن المشاريع أو المهارات أو التواصل."
  }
};

let currentLanguage = localStorage.getItem("prisoft-language") || "en";

function applyLanguage(lang) {
  currentLanguage = lang;
  localStorage.setItem("prisoft-language",lang);

  const isArabic = lang === "ar";
  document.documentElement.lang = lang;
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  document.body.classList.toggle("ar",isArabic);

  $$("[data-i18n]").forEach(el=>{
    const key = el.dataset.i18n;
    if(translations[lang][key]) el.textContent = translations[lang][key];
  });

  $("#languageBtn span").textContent = isArabic ? "EN" : "AR";

  $("#aiInput").placeholder = isArabic ? "اكتب سؤالك..." : "Ask me anything...";
  $("#commandInput").placeholder = isArabic ? "ابحث أو انتقل..." : "Search or navigate...";

  lucide.createIcons();
}

$("#languageBtn").addEventListener("click",()=>{
  applyLanguage(currentLanguage === "en" ? "ar" : "en");
});

/* LOADER */
window.addEventListener("load",()=>{
  setTimeout(()=>$("#loader").classList.add("hide"),650);
});
setTimeout(()=>$("#loader").classList.add("hide"),3000);

/* SCROLL NAV */
const navbar = $("#navbar");
const backTop = $("#backTop");

window.addEventListener("scroll",()=>{
  navbar.classList.toggle("scrolled",window.scrollY>40);
  backTop.classList.toggle("show",window.scrollY>600);
},{passive:true});

backTop.addEventListener("click",()=>{
  window.scrollTo({top:0,behavior:"smooth"});
});

/* REVEAL */
const revealObserver = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
},{threshold:.12});

$$(".reveal").forEach(el=>revealObserver.observe(el));

/* MOBILE MENU */
$("#menuBtn").addEventListener("click",()=>{
  $("#menuBtn").classList.toggle("active");
  $(".nav-links").classList.toggle("open");
});

$$(".nav-links a").forEach(a=>{
  a.addEventListener("click",()=>{
    $(".nav-links").classList.remove("open");
  });
});

/* WORKSPACE TILT */
const workspace = $("#workspace");
const workspaceWrap = $(".workspace-wrap");

if(workspaceWrap && window.matchMedia("(pointer:fine)").matches){
  workspaceWrap.addEventListener("mousemove",e=>{
    const rect = workspaceWrap.getBoundingClientRect();
    const x = (e.clientX-rect.left)/rect.width-.5;
    const y = (e.clientY-rect.top)/rect.height-.5;

    workspace.style.transform =
      `rotateY(${x*8}deg) rotateX(${-y*8}deg)`;
  });

  workspaceWrap.addEventListener("mouseleave",()=>{
    workspace.style.transform="rotateY(0) rotateX(0)";
  });
}

/* MAGNETIC */
$$(".magnetic").forEach(el=>{
  if(!window.matchMedia("(pointer:fine)").matches)return;

  el.addEventListener("mousemove",e=>{
    const rect=el.getBoundingClientRect();
    const x=e.clientX-rect.left-rect.width/2;
    const y=e.clientY-rect.top-rect.height/2;
    el.style.transform=`translate(${x*.08}px,${y*.08}px)`;
  });

  el.addEventListener("mouseleave",()=>{
    el.style.transform="";
  });
});

/* CURSOR GLOW */
const glow=$("#cursorGlow");

if(window.matchMedia("(pointer:fine)").matches){
  window.addEventListener("mousemove",e=>{
    glow.style.left=e.clientX+"px";
    glow.style.top=e.clientY+"px";
  });
}else{
  glow.style.display="none";
}

/* PROJECT FILTERS */
$$(".filter-btn").forEach(btn=>{
  btn.addEventListener("click",()=>{
    $$(".filter-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");

    const filter=btn.dataset.filter;

    $$(".project-card").forEach(card=>{
      const show=filter==="all"||card.dataset.category===filter;
      card.classList.toggle("hidden",!show);
    });
  });
});

/* PROJECT MODAL */
const projectData={
  rahal:{
    title:"Rahal | رحال",
    meta:"GAME DEVELOPMENT · EDUCATIONAL",
    description:{
      en:"Rahal is an educational adventure game exploring cultural identity, history and geography through interactive experiences and gameplay. This project combines game development, visual storytelling and learning.",
      ar:"رحال لعبة مغامرات تعليمية تهدف إلى استكشاف الهوية الثقافية والتاريخ والجغرافيا عبر تجربة تفاعلية. يجمع المشروع بين تطوير الألعاب والسرد البصري والتعلم."
    },
    tech:["Godot","GDScript","Game Design","Mobile"],
    image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85"
  },
  hub:{
    title:"PRISOFT Hub",
    meta:"DESKTOP SOFTWARE · POS",
    description:{
      en:"PRISOFT Hub is a desktop management application designed to organize workspace operations, customer records, billing, sessions and business workflows.",
      ar:"PRISOFT Hub برنامج إدارة مكتبي لتنظيم عمليات مساحة العمل والعملاء والفوترة والجلسات وسير العمليات اليومية."
    },
    tech:["Python","PySide6","SQLite","Desktop"],
    image:"https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85"
  },
  airaware:{
    title:"AirAware",
    meta:"AI · MACHINE LEARNING",
    description:{
      en:"An environmental awareness initiative exploring the use of artificial intelligence and machine learning in environmental information and air quality awareness.",
      ar:"مبادرة بيئية تستكشف استخدام الذكاء الاصطناعي والتعلم الآلي في المعلومات البيئية والتوعية بجودة الهواء."
    },
    tech:["AI","Machine Learning","Data"],
    image:"https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=85"
  },
  stars:{
    title:"Stars of Hope ERP",
    meta:"ERP · BUSINESS SYSTEM",
    description:{
      en:"An ERP project focused on business operations, organizational workflows, management and structured data.",
      ar:"مشروع ERP يهتم بالعمليات التنظيمية وسير الأعمال والإدارة والبيانات."
    },
    tech:["ERP","Web","Database"],
    image:"https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85"
  },
  sudad:{
    title:"Sudad Cashier",
    meta:"POS · RETAIL",
    description:{
      en:"A point-of-sale software concept focused on retail transactions and simplifying cashier workflows.",
      ar:"برنامج نقاط بيع يركز على عمليات البيع بالتجزئة وتسهيل إجراءات الكاشير."
    },
    tech:["POS","Software","Database"],
    image:"https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85"
  },
  automation:{
    title:"Digital Automation",
    meta:"PYTHON · PRODUCTIVITY",
    description:{
      en:"A collection of Python scripts, utilities and automation workflows designed to reduce repetitive work and simplify digital tasks.",
      ar:"مجموعة من سكريبتات Python وأدوات الأتمتة التي تهدف إلى تقليل المهام المتكررة وتبسيط العمليات الرقمية."
    },
    tech:["Python","Automation","Utilities"],
    image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85"
  }
};

const modal=$("#projectModal");

function openProject(id){
  const project=projectData[id];
  if(!project)return;

  $("#modalTitle").textContent=project.title;
  $("#modalMeta").textContent=project.meta;
  $("#modalDescription").textContent=project.description[currentLanguage];

  $("#modalMedia").innerHTML=
    `<img src="${project.image}" alt="${project.title}">`;

  $("#modalTech").innerHTML=project.tech
    .map(t=>`<span>${t}</span>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
}

function closeProject(){
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  document.body.style.overflow="";
}

$$(".project-card").forEach(card=>{
  card.addEventListener("click",()=>openProject(card.dataset.project));
});

$("#modalClose").addEventListener("click",closeProject);
$(".modal-backdrop").addEventListener("click",closeProject);

document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){
    closeProject();
    closeCommand();
    closeAI();
  }
});

/* DRAG SKILLS */
$$(".skill-token").forEach(token=>{
  let dragging=false;
  let startX=0,startY=0;
  let originalX=0,originalY=0;

  token.addEventListener("pointerdown",e=>{
    dragging=true;
    token.classList.add("dragging");
    token.style.animation="none";
    token.setPointerCapture(e.pointerId);

    startX=e.clientX;
    startY=e.clientY;

    const rect=token.getBoundingClientRect();
    originalX=rect.left;
    originalY=rect.top;
  });

  token.addEventListener("pointermove",e=>{
    if(!dragging)return;

    const area=$("#skillsFloating").getBoundingClientRect();
    const x=e.clientX-startX+originalX-area.left;
    const y=e.clientY-startY+originalY-area.top;

    token.style.left=x+"px";
    token.style.top=y+"px";
  });

  const finish=()=>{
    dragging=false;
    token.classList.remove("dragging");
  };

  token.addEventListener("pointerup",finish);
  token.addEventListener("pointercancel",finish);
});

/* AI ASSISTANT */
const aiChat=$("#aiChat");
const aiMessages=$("#aiMessages");

function openAI(){
  aiChat.classList.add("open");
  $("#aiInput").focus();
}
function closeAI(){
  aiChat.classList.remove("open");
}

$("#aiFab").addEventListener("click",()=>{
  aiChat.classList.contains("open")?closeAI():openAI();
});
$("#aiClose").addEventListener("click",closeAI);

function addMessage(text,type){
  const div=document.createElement("div");
  div.className="ai-message "+type;
  div.textContent=text;
  aiMessages.appendChild(div);
  aiMessages.scrollTop=aiMessages.scrollHeight;
}

function getAIResponse(question){
  const q=question.toLowerCase();

  if(/project|مشروع|المشاريع|رحال|rahal|hub|airaware|stars|sudad/.test(q)){
    return translations[currentLanguage].aiProjects;
  }

  if(/skill|technolog|مهار|تقني|لغة|برمج/.test(q)){
    return translations[currentLanguage].aiSkills;
  }

  if(/contact|email|linkedin|github|تواصل|اتصل|بريد/.test(q)){
    return translations[currentLanguage].aiContact;
  }

  if(/who|about|experience|من هو|تامر|خبرة|نبذة/.test(q)){
    return translations[currentLanguage].aiAbout;
  }

  return translations[currentLanguage].aiFallback;
}

$("#aiForm").addEventListener("submit",e=>{
  e.preventDefault();

  const input=$("#aiInput");
  const question=input.value.trim();
  if(!question)return;

  addMessage(question,"user");
  input.value="";

  setTimeout(()=>{
    addMessage(getAIResponse(question),"bot");
  },400);
});

$$(".ai-quick button").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const q=btn.dataset.question;
    const response=translations[currentLanguage];

    if(q==="projects")addMessage(response.aiProjects,"bot");
    if(q==="skills")addMessage(response.aiSkills,"bot");
    if(q==="contact")addMessage(response.aiContact,"bot");
  });
});

/* COMMAND PALETTE */
const commandOverlay=$("#commandOverlay");

function openCommand(){
  commandOverlay.classList.add("open");
  $("#commandInput").focus();
}

function closeCommand(){
  commandOverlay.classList.remove("open");
  $("#commandInput").value="";
  $$("#commandList button").forEach(b=>b.style.display="flex");
}

document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){
    e.preventDefault();
    openCommand();
  }
});

commandOverlay.addEventListener("click",e=>{
  if(e.target===commandOverlay)closeCommand();
});

$("#commandInput").addEventListener("input",e=>{
  const query=e.target.value.toLowerCase();

  $$("#commandList button").forEach(btn=>{
    const text=btn.textContent.toLowerCase();
    btn.style.display=text.includes(query)?"flex":"none";
  });
});

$$("[data-command]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    const command=btn.dataset.command;

    if(command==="language"){
      applyLanguage(currentLanguage==="en"?"ar":"en");
      closeCommand();
      return;
    }

    const target=$("#"+command);
    if(target){
      closeCommand();
      target.scrollIntoView({behavior:"smooth"});
    }
  });
});

/* YEAR */
$("#year").textContent=new Date().getFullYear();
$("#footerYear").textContent=new Date().getFullYear();

/* INITIALIZATION */
applyLanguage(currentLanguage);
lucide.createIcons();
