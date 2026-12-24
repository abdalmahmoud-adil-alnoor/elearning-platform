/* E Learning Platform web client connected to the Python REST API.
   Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان */
"use strict";
const CREDIT = "Abdalmahmoud Adil Alnoor Suliman";
const T = {
  ar:{brand:"منصة التعلم الإلكتروني",home:"الرئيسية",catalog:"الدورات",dashboard:"لوحتي",admin:"الإدارة",
    signIn:"تسجيل الدخول",hero:"تعلم بذكاء وتقدم كل يوم",heroSub:"واجهة متصلة بواجهة برمجة بايثون وقاعدة بيانات حقيقية، مع دورات تجريبية موضحة واختبارات وشهادات.",
    browse:"تصفح الدورات",demo:"دخول تجريبي بنقرة واحدة",search:"ابحث عن دورة",demoCourse:"دورة تجريبية",
    lessons:"درسا",hours:"ساعة",sar:"ر.س",enroll:"سجل الآن",details:"التفاصيل",progress:"تقدمك",
    complete:"أكمل الدرس",quiz:"الاختبار",submitQuiz:"إرسال الإجابات",points:"نقطة",streak:"يوم متتال",
    footer:"منصة تعلم ثنائية اللغة. البيانات التجريبية موضحة بوضوح.",builtBy:"من تطوير",
    loading:"جار التحميل",error:"حدث خطأ، حاول مجددا",welcome:"مرحبا بك",enrolled:"تم تسجيلك",
    analytics:"تحليلات الإدارة",users:"المستخدمون",courses:"الدورات",enrollments:"التسجيلات",revenue:"إيراد تجريبي",
    completion:"نسبة الإكمال",cert:"الشهادة",claim:"اطلب الشهادة",close:"إغلاق",student:"طالب تجريبي",
    instructor:"مدرب تجريبي",adminUser:"مدير تجريبي",myCourses:"دوراتي المسجلة",noData:"لا بيانات بعد"},
  en:{brand:"E Learning Platform",home:"Home",catalog:"Courses",dashboard:"Dashboard",admin:"Admin",
    signIn:"Sign in",hero:"Learn smarter and progress daily",heroSub:"A client connected to the Python REST API and a real database, with labelled demo courses, quizzes and certificates.",
    browse:"Browse courses",demo:"One click demo entry",search:"Search for a course",demoCourse:"Demo course",
    lessons:"lessons",hours:"hours",sar:"SAR",enroll:"Enrol now",details:"Details",progress:"Your progress",
    complete:"Complete lesson",quiz:"Quiz",submitQuiz:"Submit answers",points:"Points",streak:"Day streak",
    footer:"A bilingual learning platform. Demo data is clearly labelled.",builtBy:"Built by",
    loading:"Loading",error:"Something went wrong, please retry",welcome:"Welcome",enrolled:"You are enrolled",
    analytics:"Admin analytics",users:"Users",courses:"Courses",enrollments:"Enrollments",revenue:"Demo revenue",
    completion:"Completion rate",cert:"Certificate",claim:"Claim certificate",close:"Close",student:"Demo student",
    instructor:"Demo instructor",adminUser:"Demo admin",myCourses:"My enrolled courses",noData:"No data yet"}
};
let lang = localStorage.getItem("elearningWebLang") || "ar";
let theme = localStorage.getItem("elearningWebTheme") || "dark";
let token = localStorage.getItem("elearningWebToken") || "";
let user = null;
let view = {name:"home"};
let courses = [];
function t(){ return T[lang]; }
function esc(v){ return String(v==null?"":v).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function title(c){ return lang==="ar" && c.title_ar ? c.title_ar : c.title; }
async function api(path, options){
  const opts = options || {};
  opts.headers = Object.assign({"Content-Type":"application/json"},
    token ? {Authorization:"Bearer "+token} : {}, opts.headers||{});
  const res = await fetch(path, opts);
  const data = await res.json().catch(function(){ return {}; });
  if(!res.ok) throw new Error(data.error || t().error);
  return data;
}
function toast(msg){
  const el=document.createElement("div"); el.className="toast"; el.textContent=msg;
  document.getElementById("toastRoot").appendChild(el);
  setTimeout(function(){ el.remove(); },3200);
}
function chrome(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.documentElement.setAttribute("data-theme",theme);
  document.getElementById("brandName").textContent=t().brand;
  document.getElementById("footerTitle").textContent=t().brand;
  document.getElementById("footerText").textContent=t().footer;
  document.getElementById("langBtn").textContent=lang==="ar"?"English":"العربية";
  document.getElementById("themeBtn").textContent=theme==="dark"?"☀":"☾";
  document.getElementById("userBtn").textContent=user?user.name:t().signIn;
  document.getElementById("mainNav").innerHTML=
    [["home",t().home],["catalog",t().catalog],["dashboard",t().dashboard],["admin",t().admin]]
    .map(function(i){ return '<button data-nav="'+i[0]+'" class="'+(view.name===i[0]?"active":"")+'">'+esc(i[1])+"</button>"; }).join("");
  document.querySelectorAll("[data-nav]").forEach(function(b){
    b.onclick=function(e){ e.preventDefault(); view={name:b.getAttribute("data-nav")}; render(); };
  });
}
function card(c){
  const prog=c.progress?c.progress.percent:0;
  return '<article class="card course-card"><div class="cover" style="background:'+esc(c.cover_gradient)+'">'+
    '<div class="cover-tags"><span class="tag demo">'+esc(t().demoCourse)+'</span><span class="tag">'+
    esc(lang==="ar"?c.category_ar:c.category)+'</span><span class="tag">'+esc(c.level)+'</span></div>'+
    '<div class="big-icon">'+esc(c.category_icon||"◈")+'</div></div><div class="course-body"><h3>'+esc(title(c))+"</h3>"+
    '<p class="muted" style="margin:0">'+esc(c.subtitle)+'</p>'+
    '<div class="course-meta"><span class="stars">★★★★★</span><span>'+Number(c.rating||0).toFixed(1)+
    " ("+(c.review_count||0)+')</span><span>▸ '+c.lesson_count+" "+esc(t().lessons)+"</span><span>◷ "+
    c.duration_hours+" "+esc(t().hours)+"</span></div>"+
    (c.enrolled?'<div class="progress"><i style="width:'+prog+'%"></i></div>':"")+
    '<div class="price-row"><div class="price">'+c.price+" <small>"+esc(t().sar)+'</small></div>'+
    '<div class="row"><button class="btn btn-ghost btn-small" data-course="'+c.id+'">'+esc(t().details)+"</button>"+
    (c.enrolled?"":'<button class="btn btn-primary btn-small" data-enroll="'+c.id+'">'+esc(t().enroll)+"</button>")+
    "</div></div></div></article>";
}
async function loadCourses(q){
  const data=await api("/api/courses?sort=popular"+(q?"&q="+encodeURIComponent(q):""));
  courses=data.courses; return courses;
}
async function render(){
  chrome();
  const app=document.getElementById("app");
  app.innerHTML='<div class="card empty"><span class="ic">◈</span><p class="muted">'+esc(t().loading)+"…</p></div>";
  try{
    if(view.name==="home"||view.name==="catalog"){
      await loadCourses(view.q||"");
      const hero=view.name==="home"
        ? '<section class="hero"><div><span class="eyebrow">✦ Python REST API · SQLite</span><h1>'+
          esc(t().hero)+'</h1><p>'+esc(t().heroSub)+'</p><div class="hero-actions">'+
          '<button class="btn btn-primary" id="browseBtn">'+esc(t().browse)+'</button>'+
          '<button class="btn btn-ghost" id="demoBtn">'+esc(t().demo)+'</button></div>'+
          '<p class="muted">'+esc(t().builtBy)+" "+CREDIT+"</p></div>"+
          '<div class="hero-panel"><h3>'+esc(t().demoCourse)+'</h3><div class="mini-rows">'+
          "<div><span>"+esc(t().courses)+"</span><b>"+courses.length+"</b></div>"+
          "<div><span>"+esc(t().lessons)+"</span><b>"+
          courses.reduce(function(s,c){return s+c.lesson_count;},0)+"</b></div>"+
          "<div><span>API</span><b>/api/courses</b></div></div></div></section>"
        : "";
      app.innerHTML=hero+'<section class="section"><div class="toolbar"><div class="field search-field"><label>'+
        esc(t().search)+'</label><input id="search" value="'+esc(view.q||"")+'" placeholder="'+esc(t().search)+'"></div></div>'+
        '<div class="grid">'+courses.map(card).join("")+"</div></section>";
      const browse=document.getElementById("browseBtn");
      if(browse) browse.onclick=function(){ view={name:"catalog"}; render(); };
      const demo=document.getElementById("demoBtn");
      if(demo) demo.onclick=openLogin;
      const search=document.getElementById("search");
      search.onchange=function(){ view.q=search.value; render(); };
    } else if(view.name==="course"){
      const data=await api("/api/courses/"+view.id);
      const c=data.course;
      const modules=c.modules.map(function(m){
        return '<div class="module"><div class="module-head"><span>'+esc(m.title)+"</span></div>"+
          m.lessons.map(function(l){
            return '<div class="lesson-row '+(l.completed?"done":"")+'"><span class="state">'+
              (l.completed?"✓":"▸")+'</span><div class="grow"><b>'+esc(l.title)+"</b><small>"+
              esc(l.lesson_type)+" · "+l.duration_minutes+" min</small></div>"+
              (l.completed?"":'<button class="btn btn-teal btn-small" data-complete="'+l.id+'">'+esc(t().complete)+"</button>")+
              "</div>";
          }).join("")+"</div>";
      }).join("");
      app.innerHTML='<button class="btn btn-ghost btn-small" id="back">← '+esc(t().catalog)+"</button>"+
        '<section class="detail-hero" style="margin-top:18px"><div class="detail-cover" style="background:'+
        esc(c.cover_gradient)+'"><div class="cover-tags"><span class="tag demo">'+esc(t().demoCourse)+
        "</span></div><h1>"+esc(title(c))+"</h1><p>"+esc(c.description)+"</p></div>"+
        '<aside class="card buy-card"><div class="price">'+c.price+" <small>"+esc(t().sar)+"</small></div>"+
        (c.enrolled
          ? '<div class="progress"><i style="width:'+c.progress.percent+'%"></i></div><p class="muted">'+
            esc(t().progress)+": "+c.progress.percent+"%</p>"+
            (c.progress.percent===100?'<button class="btn btn-teal" id="claim">🎓 '+esc(t().claim)+"</button>":"")
          : '<button class="btn btn-primary" data-enroll="'+c.id+'">'+esc(t().enroll)+"</button>")+
        '<button class="btn btn-ghost" id="quizBtn">◎ '+esc(t().quiz)+"</button></aside></section>"+
        '<section class="section">'+modules+"</section>";
      document.getElementById("back").onclick=function(){ view={name:"catalog"}; render(); };
      document.getElementById("quizBtn").onclick=function(){ openQuiz(c.id); };
      const claim=document.getElementById("claim");
      if(claim) claim.onclick=async function(){
        try{
          const r=await api("/api/courses/"+c.id+"/certificate",{method:"POST",body:"{}"});
          openCert(r.certificate);
        }catch(e){ toast(e.message); }
      };
      document.querySelectorAll("[data-complete]").forEach(function(b){
        b.onclick=async function(){
          if(!user){ openLogin(); return; }
          try{
            await api("/api/lessons/"+b.getAttribute("data-complete")+"/complete",{method:"POST",body:"{}"});
            toast("✓ +20 "+t().points); render();
          }catch(e){ toast(e.message); }
        };
      });
    } else if(view.name==="dashboard"){
      if(!user){ openLogin(); view={name:"home"}; return render(); }
      const d=await api("/api/student/dashboard");
      app.innerHTML='<div class="section-head"><div><h2>'+esc(t().dashboard)+"</h2><p>"+esc(user.name)+
        '</p></div></div><div class="stats-grid">'+
        '<div class="card stat"><span class="ic">★</span><b>'+d.points+"</b><span>"+esc(t().points)+"</span></div>"+
        '<div class="card stat"><span class="ic">🔥</span><b>'+d.streak+"</b><span>"+esc(t().streak)+"</span></div>"+
        '<div class="card stat"><span class="ic">🎓</span><b>'+d.enrolled_count+"</b><span>"+esc(t().myCourses)+"</span></div>"+
        '<div class="card stat"><span class="ic">◎</span><b>'+d.average_progress+"%</b><span>"+esc(t().progress)+"</span></div></div>"+
        '<div class="grid">'+(d.learning.length?d.learning.map(card).join(""):'<p class="muted">'+esc(t().noData)+"</p>")+"</div>";
    } else if(view.name==="admin"){
      if(!user||user.role!=="admin"){ openLogin(); view={name:"home"}; return render(); }
      const a=await api("/api/admin/analytics");
      const rows=a.by_category.map(function(r){
        const max=Math.max.apply(null,a.by_category.map(function(x){return x.enrollments;}).concat([1]));
        return '<div class="bar-row"><span>'+esc(lang==="ar"?r.category_ar:r.category)+
          '</span><div class="bar"><i style="width:'+Math.round(r.enrollments*100/max)+'%"></i></div><b>'+
          r.enrollments+"</b></div>";
      }).join("");
      app.innerHTML='<div class="section-head"><div><h2>'+esc(t().analytics)+"</h2><p>"+esc(a.note)+
        '</p></div></div><div class="stats-grid">'+
        '<div class="card stat"><b>'+a.totals.users+"</b><span>"+esc(t().users)+"</span></div>"+
        '<div class="card stat"><b>'+a.totals.courses+"</b><span>"+esc(t().courses)+"</span></div>"+
        '<div class="card stat"><b>'+a.totals.enrollments+"</b><span>"+esc(t().enrollments)+"</span></div>"+
        '<div class="card stat"><b>'+a.totals.revenue+"</b><span>"+esc(t().revenue)+" ("+esc(t().sar)+")</span></div>"+
        '<div class="card stat"><b>'+a.totals.completion_rate+"%</b><span>"+esc(t().completion)+"</span></div></div>"+
        '<div class="card"><div class="chart">'+rows+"</div></div>";
    }
    document.querySelectorAll("[data-course]").forEach(function(b){
      b.onclick=function(){ view={name:"course",id:Number(b.getAttribute("data-course"))}; render(); };
    });
    document.querySelectorAll("[data-enroll]").forEach(function(b){
      b.onclick=async function(){
        if(!user){ openLogin(); return; }
        try{
          await api("/api/enrollments",{method:"POST",
            body:JSON.stringify({course_id:Number(b.getAttribute("data-enroll"))})});
          toast(t().enrolled);
          view={name:"course",id:Number(b.getAttribute("data-enroll"))}; render();
        }catch(e){ toast(e.message); }
      };
    });
  }catch(e){
    app.innerHTML='<div class="card empty"><span class="ic">!</span><p class="muted">'+esc(e.message)+"</p></div>";
  }
  chrome();
}
function openModal(html){
  document.getElementById("modalRoot").innerHTML=
    '<div class="modal-back" id="modalBack"><div class="modal">'+html+"</div></div>";
  document.getElementById("modalBack").onclick=function(e){
    if(e.target.id==="modalBack") closeModal();
  };
  const c=document.getElementById("closeModal");
  if(c) c.onclick=closeModal;
}
function closeModal(){ document.getElementById("modalRoot").innerHTML=""; }
function head(title){
  return '<div class="modal-head"><h2>'+esc(title)+'</h2><button class="close" id="closeModal">✕</button></div>';
}
function openLogin(){
  if(user){
    openModal(head(user.name)+'<p class="muted">'+esc(user.email)+" · "+esc(user.role)+
      '</p><button class="btn btn-primary" id="out" style="width:100%">'+esc(t().signIn)+"</button>");
    document.getElementById("out").onclick=async function(){
      await api("/api/auth/logout",{method:"POST",body:"{}"}).catch(function(){});
      token=""; user=null; localStorage.removeItem("elearningWebToken");
      closeModal(); render();
    };
    return;
  }
  const demos=[["student@demo.local","student123","🎓",t().student],
    ["instructor@demo.local","instructor123","✦",t().instructor],
    ["admin@demo.local","admin123","♛",t().adminUser]];
  openModal(head(t().signIn)+'<div class="demo-accounts">'+demos.map(function(d,i){
    return '<button class="demo-account" data-demo="'+i+'"><span class="avatar">'+d[2]+
      "</span><span style=\"flex:1\"><b>"+esc(d[3])+"</b><small>"+d[0]+" / "+d[1]+"</small></span></button>";
  }).join("")+"</div>");
  document.querySelectorAll("[data-demo]").forEach(function(b){
    b.onclick=async function(){
      const d=demos[Number(b.getAttribute("data-demo"))];
      try{
        const r=await api("/api/auth/login",{method:"POST",
          body:JSON.stringify({email:d[0],password:d[1]})});
        token=r.token; user=r.user;
        localStorage.setItem("elearningWebToken",token);
        closeModal(); toast(t().welcome+"، "+user.name); render();
      }catch(e){ toast(e.message); }
    };
  });
}
async function openQuiz(courseId){
  if(!user){ openLogin(); return; }
  try{
    const data=await api("/api/courses/"+courseId+"/quiz");
    const quiz=data.quiz;
    const answers={};
    openModal(head("◎ "+t().quiz)+quiz.questions.map(function(q,qi){
      return "<h3>"+(qi+1)+". "+esc(q.prompt)+"</h3>"+q.options.map(function(o,oi){
        return '<button class="quiz-option" data-q="'+qi+'" data-o="'+oi+'"><span class="rank">'+
          "ABCD".charAt(oi)+"</span><span>"+esc(o)+"</span></button>";
      }).join("");
    }).join("")+'<button class="btn btn-primary" id="sendQuiz" style="width:100%">'+esc(t().submitQuiz)+"</button>");
    document.querySelectorAll("[data-q]").forEach(function(b){
      b.onclick=function(){
        answers[b.getAttribute("data-q")]=Number(b.getAttribute("data-o"));
        document.querySelectorAll('[data-q="'+b.getAttribute("data-q")+'"]').forEach(function(x){
          x.classList.remove("selected");
        });
        b.classList.add("selected");
      };
    });
    document.getElementById("sendQuiz").onclick=async function(){
      const list=quiz.questions.map(function(q,i){ return answers[i]; });
      if(list.some(function(a){ return a==null; })){ toast(t().error); return; }
      try{
        const r=await api("/api/quizzes/"+quiz.id+"/attempt",{method:"POST",
          body:JSON.stringify({answers:list})});
        toast(r.score+"% "+(r.passed?"🎉":"💪"));
        closeModal(); render();
      }catch(e){ toast(e.message); }
    };
  }catch(e){ toast(e.message); }
}
function openCert(cert){
  openModal(head("🎓 "+t().cert)+'<div class="cert"><div class="seal">★</div><h2>'+
    esc(t().cert)+'</h2><div class="name">'+esc(cert.student_name)+'</div><div class="course-name">'+
    esc(cert.course_title)+'</div><p class="meta">'+esc(cert.code)+" · "+esc(cert.issued_at)+
    "<br><b>"+esc(t().builtBy)+" "+CREDIT+"</b></p></div>");
}
document.getElementById("langBtn").onclick=function(){
  lang=lang==="ar"?"en":"ar"; localStorage.setItem("elearningWebLang",lang); render();
};
document.getElementById("themeBtn").onclick=function(){
  theme=theme==="dark"?"light":"dark"; localStorage.setItem("elearningWebTheme",theme); chrome();
};
document.getElementById("userBtn").onclick=openLogin;
document.getElementById("notifyBtn").onclick=function(){ toast(t().noData); };
(async function boot(){
  if(token){
    try{ user=(await api("/api/auth/me")).user; }
    catch(e){ token=""; localStorage.removeItem("elearningWebToken"); }
  }
  render();
})();
