/* E Learning Platform premium live demo.
   Built by Abdalmahmoud Adil Alnoor Suliman / عبدالمحمود عادل النور سليمان
   Self contained, no CDN. State persists in localStorage. Demo data is labelled. */
"use strict";

const STORE_KEY = "elearningPremiumDemoV1";
const CREDIT = "Abdalmahmoud Adil Alnoor Suliman";
const CREDIT_AR = "عبدالمحمود عادل النور سليمان";

const I18N = {
  ar: {
    brand:"منصة التعلم الإلكتروني", home:"الرئيسية", catalog:"الدورات", myLearning:"تعلمي",
    dashboard:"لوحتي", instructor:"المدرب", admin:"الإدارة", leaderboard:"المتصدرون",
    signIn:"تسجيل الدخول", signOut:"تسجيل الخروج", guest:"زائر",
    eyebrow:"منصة تعلم حديثة بالعربية والإنجليزية",
    heroTitleA:"تعلم بذكاء،", heroTitleB:"وتقدم كل يوم", heroTitleC:"بثقة",
    heroText:"دورات منظمة بدروس قصيرة واختبارات تفاعلية وواجبات عملية وشهادات إتمام، مع نقاط وشارات وسلسلة أيام تحافظ على حماسك من أول درس حتى التخرج.",
    browse:"تصفح الدورات", startDemo:"ابدأ بحساب تجريبي", demoNote:"كل الدورات هنا بيانات تجريبية موضحة بوضوح لعرض المنصة.",
    statCourses:"دورة تجريبية", statLessons:"درسا", statCats:"تصنيفات", statCerts:"شهادات قابلة للإصدار",
    yourWeek:"تقدمك هذا الأسبوع", overall:"إنجاز عام", points:"نقطة", streak:"يوم متتال", badges:"شارات",
    categories:"تصنيفات تفتح لك أبوابا جديدة", categoriesSub:"اختر مجالا وابدأ مسارا عمليا واضح الخطوات.",
    coursesCount:"دورة", featured:"دورات مختارة لك", featuredSub:"دروس قصيرة ومشاريع عملية واختبار في نهاية كل دورة.",
    viewAll:"عرض كل الدورات", catalogTitle:"كتالوج الدورات", catalogSub:"ابحث ورشح حسب التصنيف والمستوى والسعر، ثم رتب النتائج كما يناسبك.",
    search:"ابحث عن دورة أو مهارة", searchLabel:"البحث", category:"التصنيف", allCats:"كل التصنيفات",
    level:"المستوى", allLevels:"كل المستويات", sort:"الترتيب", maxPrice:"أقصى سعر",
    anyPrice:"أي سعر", popular:"الأكثر إقبالا", newest:"الأحدث", priceLow:"السعر من الأقل",
    priceHigh:"السعر من الأعلى", ratingSort:"الأعلى تقييما", titleSort:"العنوان",
    levels:{Beginner:"مبتدئ",Intermediate:"متوسط",Advanced:"متقدم","All levels":"كل المستويات"},
    demoCourse:"دورة تجريبية", lessons:"درسا", hours:"ساعة", students:"متعلم تجريبي", reviews:"تقييم",
    sar:"ر.س", free:"مجاني", enroll:"سجل الآن", enrolled:"مسجل", continueLearning:"تابع التعلم",
    details:"التفاصيل", wishlist:"المفضلة", addedWish:"أضيفت إلى المفضلة", removedWish:"أزيلت من المفضلة",
    noResults:"لا توجد دورات مطابقة", noResultsSub:"جرب كلمة بحث أخرى أو خفف عوامل التصفية.",
    resetFilters:"إعادة تعيين التصفية", outcomes:"ماذا ستتعلم؟", curriculum:"منهج الدورة",
    modules:"وحدات", preview:"معاينة", instructorLabel:"المدرب", language:"اللغة", duration:"المدة",
    includes:"تشمل هذه الدورة", includesList:["دروس قصيرة منظمة","اختبار تفاعلي مع شرح","واجب عملي","شهادة إتمام","نقاط وشارات تحفيزية"],
    startCourse:"ابدأ الدورة", claimCert:"اطلب الشهادة", certReady:"شهادتك جاهزة", viewCert:"عرض الشهادة",
    completeAll:"أكمل كل الدروس لفتح الشهادة", yourProgress:"تقدمك", completedOf:"أكملت",
    takeQuiz:"اختبر فهمك", quizSub:"أجب عن كل الأسئلة ثم اعرف نتيجتك مع الشرح فورا.",
    assignments:"الواجبات", submitWork:"سلم عملك", reviewsTitle:"آراء المتعلمين", writeReview:"اكتب تقييمك",
    yourRating:"تقييمك", comment:"تعليقك", publishReview:"نشر التقييم", reviewSaved:"حفظ تقييمك، شكرا لك",
    learn:"صف التعلم", lesson:"درس", markComplete:"أكملت هذا الدرس", completed:"مكتمل",
    nextLesson:"الدرس التالي", prevLesson:"الدرس السابق", backToCourse:"عودة إلى الدورة",
    lessonDoneToast:"أحسنت، أكملت الدرس وكسبت نقاطا", alreadyDone:"هذا الدرس مكتمل من قبل",
    watchNote:"درس تجريبي تفاعلي. اقرأ الفكرة، طبق المثال، ثم أكمل الدرس لكسب النقاط.",
    keyIdea:"الفكرة الأساسية", practice:"تطبيق سريع",
    quiz:"اختبار الدورة", question:"سؤال", of:"من", submitQuiz:"إرسال الإجابات", answerAll:"أجب عن كل الأسئلة أولا",
    yourScore:"نتيجتك", passed:"نجحت، عمل رائع", notPassed:"قريب جدا، راجع الشرح وحاول مجددا",
    correctAnswer:"الإجابة الصحيحة", retake:"إعادة الاختبار", backCourse:"عودة إلى الدورة",
    assignmentTitle:"عنوان التسليم", assignmentNotes:"ملخص عملك", fileName:"اسم الملف",
    fileSize:"حجم الملف بالكيلوبايت", submit:"تسليم", submitted:"تم استلام تسليمك بنجاح",
    metadataNote:"التسليم التجريبي يحفظ بيانات وصفية فقط ولا يرفع ملفات حقيقية.",
    dueIn:"يستحق خلال", days:"أيام", maxScore:"الدرجة القصوى",
    myLearningTitle:"رحلة تعلمي", myLearningSub:"تابع دوراتك من حيث توقفت، وراقب تقدمك نحو الشهادة.",
    noEnroll:"لم تسجل في أي دورة بعد", noEnrollSub:"اختر دورة من الكتالوج وابدأ أول درس اليوم.",
    wishlistTitle:"قائمة المفضلة", certsTitle:"شهاداتي", submissionsTitle:"تسليماتي",
    dashboardTitle:"لوحة المتعلم", dashboardSub:"نقاطك وسلسلة أيامك وشاراتك ونشاطك الأخير في مكان واحد.",
    levelLabel:"المستوى", toNext:"نقطة للمستوى التالي", enrolledCourses:"دورات مسجلة",
    completedCourses:"دورات مكتملة", avgProgress:"متوسط التقدم", myBadges:"شاراتي",
    earned:"مكتسبة", locked:"مقفلة", recentActivity:"النشاط الأخير", noActivity:"لا نشاط بعد. أكمل درسا لتبدأ.",
    quizHistory:"نتائج الاختبارات", noQuiz:"لم تأخذ اختبارا بعد",
    instructorTitle:"استوديو المدرب", instructorSub:"أنشئ دورة جديدة، وتابع طلابك وتسليماتهم وتقييماتك.",
    createCourse:"إنشاء دورة جديدة", courseTitle:"عنوان الدورة", courseTitleAr:"العنوان بالعربية",
    subtitle:"وصف قصير", description:"الوصف الكامل", price:"السعر بالريال", hoursLabel:"عدد الساعات",
    firstModule:"الوحدة الأولى", firstLesson:"الدرس الأول", publish:"نشر الدورة",
    courseCreated:"نشرت دورتك بنجاح", myCourses:"دوراتي", totalStudents:"إجمالي المتعلمين",
    demoRevenue:"إيراد تجريبي", avgRating:"متوسط التقييم", recentSubs:"أحدث التسليمات",
    noSubs:"لا تسليمات بعد", student:"المتعلم", course:"الدورة", status:"الحالة",
    instructorOnly:"هذه المنطقة للمدربين. ادخل بحساب المدرب التجريبي بنقرة واحدة.",
    adminTitle:"تحليلات الإدارة", adminSub:"أرقام تجريبية موضحة للعرض، تشمل التسجيلات والإكمال والإيراد.",
    totalUsers:"المستخدمون", totalCourses:"الدورات", totalEnroll:"التسجيلات",
    completionRate:"نسبة الإكمال", certificatesIssued:"الشهادات", totalReviews:"التقييمات",
    byCategory:"التسجيلات حسب التصنيف", monthly:"التسجيلات عبر الأشهر", topCourses:"أقوى الدورات",
    levelMix:"توزيع المستويات", adminOnly:"هذه المنطقة للإدارة. ادخل بحساب الإدارة التجريبي بنقرة واحدة.",
    demoFigures:"أرقام تجريبية للعرض وليست مبيعات حقيقية.",
    leaderboardTitle:"لوحة المتصدرين", leaderboardSub:"متعلمون تجريبيون يتنافسون بالنقاط وسلسلة الأيام.",
    rank:"الترتيب", learner:"المتعلم",
    notifications:"الإشعارات", markRead:"تعليم الكل كمقروء", noNotifications:"لا إشعارات جديدة",
    loginTitle:"مرحبا بعودتك", loginSub:"ادخل بنقرة واحدة بحساب تجريبي، أو أنشئ حسابا محليا جديدا.",
    demoStudent:"طالب تجريبي", demoInstructor:"مدرب تجريبي", demoAdmin:"مدير تجريبي",
    oneClick:"دخول بنقرة واحدة", orRegister:"أو أنشئ حسابا", fullName:"الاسم الكامل",
    email:"البريد الإلكتروني", password:"كلمة المرور", role:"الدور", register:"إنشاء الحساب",
    welcomeBack:"مرحبا بعودتك", accountCreated:"أنشئ حسابك، أهلا بك", signedOut:"سجل خروجك، إلى اللقاء",
    fillAll:"املأ كل الحقول المطلوبة", emailTaken:"هذا البريد مسجل من قبل",
    certTitle:"شهادة إتمام", certifies:"تشهد المنصة بأن", completedCourse:"قد أكمل بنجاح دورة",
    certCode:"رمز الشهادة", issued:"تاريخ الإصدار", printCert:"طباعة الشهادة", close:"إغلاق",
    enrolledToast:"تم تسجيلك في الدورة، بالتوفيق", signInFirst:"سجل دخولك أولا للمتابعة",
    footerText:"منصة تعلم ثنائية اللغة بدورات واختبارات وشهادات وتحفيز ذكي. البيانات المعروضة تجريبية وموضحة.",
    builtBy:"من تطوير", resetDemo:"إعادة تعيين البيانات التجريبية", resetDone:"أعيد تعيين البيانات التجريبية",
    howTitle:"كيف تعمل المنصة؟", howSub:"ثلاث خطوات بسيطة من التسجيل حتى الشهادة.",
    howSteps:[["اختر وسجل","تصفح الكتالوج ورشح حسب هدفك ثم سجل بنقرة واحدة."],
              ["تعلم واختبر","أكمل دروسا قصيرة واجتز الاختبار وسلم واجبا عمليا."],
              ["احتفل وشارك","اكسب النقاط والشارات واحصل على شهادة باسمك."]],
    roleNames:{student:"طالب",instructor:"مدرب",admin:"مدير"},
    lessonTypes:{video:"فيديو",reading:"قراءة",lab:"تطبيق",live:"مباشر"},
    minutes:"دقيقة",
    badgeInfo:{
      "first-steps":["الخطوة الأولى","سجل في أول دورة"],
      scholar:["العالم الصغير","أكمل ثلاثة دروس"],
      "quiz-master":["بطل الاختبارات","اجتز اختبارا"],
      graduate:["الخريج","احصل على شهادة"],
      "rising-star":["النجم الصاعد","اجمع ٢٠٠ نقطة"],
      legend:["الأسطورة","اجمع ٥٠٠ نقطة"]
    }
  },
  en: {
    brand:"E Learning Platform", home:"Home", catalog:"Courses", myLearning:"My learning",
    dashboard:"Dashboard", instructor:"Instructor", admin:"Admin", leaderboard:"Leaderboard",
    signIn:"Sign in", signOut:"Sign out", guest:"Guest",
    eyebrow:"A modern learning platform in Arabic and English",
    heroTitleA:"Learn smarter,", heroTitleB:"progress daily,", heroTitleC:"graduate with pride",
    heroText:"Structured courses with short lessons, interactive quizzes, practical assignments and completion certificates, plus points, badges and streaks that keep motivation alive from the first lesson to graduation.",
    browse:"Browse courses", startDemo:"Start with a demo account", demoNote:"Every course here is clearly labelled demo data created to show the platform.",
    statCourses:"Demo courses", statLessons:"Lessons", statCats:"Categories", statCerts:"Certificates to earn",
    yourWeek:"Your progress this week", overall:"Overall completion", points:"Points", streak:"Day streak", badges:"Badges",
    categories:"Categories that open new doors", categoriesSub:"Pick a field and start a practical path with clear steps.",
    coursesCount:"courses", featured:"Courses picked for you", featuredSub:"Short lessons, practical projects and a quiz at the end of every course.",
    viewAll:"View all courses", catalogTitle:"Course catalog", catalogSub:"Search and filter by category, level and price, then sort the results your way.",
    search:"Search for a course or skill", searchLabel:"Search", category:"Category", allCats:"All categories",
    level:"Level", allLevels:"All levels", sort:"Sort by", maxPrice:"Maximum price",
    anyPrice:"Any price", popular:"Most popular", newest:"Newest", priceLow:"Price low to high",
    priceHigh:"Price high to low", ratingSort:"Highest rated", titleSort:"Title",
    levels:{Beginner:"Beginner",Intermediate:"Intermediate",Advanced:"Advanced","All levels":"All levels"},
    demoCourse:"Demo course", lessons:"lessons", hours:"hours", students:"demo learners", reviews:"reviews",
    sar:"SAR", free:"Free", enroll:"Enrol now", enrolled:"Enrolled", continueLearning:"Continue learning",
    details:"Details", wishlist:"Wishlist", addedWish:"Added to your wishlist", removedWish:"Removed from your wishlist",
    noResults:"No matching courses", noResultsSub:"Try another search term or loosen the filters.",
    resetFilters:"Reset filters", outcomes:"What you will learn", curriculum:"Course curriculum",
    modules:"modules", preview:"Preview", instructorLabel:"Instructor", language:"Language", duration:"Duration",
    includes:"This course includes", includesList:["Structured short lessons","Interactive quiz with explanations","Practical assignment","Completion certificate","Motivating points and badges"],
    startCourse:"Start the course", claimCert:"Claim certificate", certReady:"Your certificate is ready", viewCert:"View certificate",
    completeAll:"Complete every lesson to unlock the certificate", yourProgress:"Your progress", completedOf:"Completed",
    takeQuiz:"Check your understanding", quizSub:"Answer every question and see your score with explanations at once.",
    assignments:"Assignments", submitWork:"Submit your work", reviewsTitle:"Learner reviews", writeReview:"Write your review",
    yourRating:"Your rating", comment:"Your comment", publishReview:"Publish review", reviewSaved:"Your review was saved, thank you",
    learn:"Learning classroom", lesson:"Lesson", markComplete:"I completed this lesson", completed:"Completed",
    nextLesson:"Next lesson", prevLesson:"Previous lesson", backToCourse:"Back to course",
    lessonDoneToast:"Well done, lesson complete and points earned", alreadyDone:"This lesson was already completed",
    watchNote:"Interactive demo lesson. Read the idea, try the example, then complete the lesson to earn points.",
    keyIdea:"Key idea", practice:"Quick practice",
    quiz:"Course quiz", question:"Question", of:"of", submitQuiz:"Submit answers", answerAll:"Please answer every question first",
    yourScore:"Your score", passed:"You passed, great work", notPassed:"Very close, review the explanations and try again",
    correctAnswer:"Correct answer", retake:"Retake quiz", backCourse:"Back to course",
    assignmentTitle:"Submission title", assignmentNotes:"Summary of your work", fileName:"File name",
    fileSize:"File size in KB", submit:"Submit", submitted:"Your submission was received successfully",
    metadataNote:"Demo submissions store metadata only and never upload real files.",
    dueIn:"Due within", days:"days", maxScore:"Maximum score",
    myLearningTitle:"My learning journey", myLearningSub:"Continue your courses where you stopped and watch progress toward the certificate.",
    noEnroll:"You have not enrolled in any course yet", noEnrollSub:"Pick a course from the catalog and start the first lesson today.",
    wishlistTitle:"Wishlist", certsTitle:"My certificates", submissionsTitle:"My submissions",
    dashboardTitle:"Student dashboard", dashboardSub:"Your points, streak, badges and recent activity in one place.",
    levelLabel:"Level", toNext:"points to the next level", enrolledCourses:"Enrolled courses",
    completedCourses:"Completed courses", avgProgress:"Average progress", myBadges:"My badges",
    earned:"Earned", locked:"Locked", recentActivity:"Recent activity", noActivity:"No activity yet. Complete a lesson to begin.",
    quizHistory:"Quiz results", noQuiz:"You have not taken a quiz yet",
    instructorTitle:"Instructor studio", instructorSub:"Create a new course and follow your students, submissions and ratings.",
    createCourse:"Create a new course", courseTitle:"Course title", courseTitleAr:"Title in Arabic",
    subtitle:"Short subtitle", description:"Full description", price:"Price in SAR", hoursLabel:"Hours",
    firstModule:"First module", firstLesson:"First lesson", publish:"Publish course",
    courseCreated:"Your course was published successfully", myCourses:"My courses", totalStudents:"Total learners",
    demoRevenue:"Demo revenue", avgRating:"Average rating", recentSubs:"Recent submissions",
    noSubs:"No submissions yet", student:"Student", course:"Course", status:"Status",
    instructorOnly:"This area is for instructors. Enter with the demo instructor account in one click.",
    adminTitle:"Admin analytics", adminSub:"Clearly labelled demo figures covering enrollments, completion and revenue.",
    totalUsers:"Users", totalCourses:"Courses", totalEnroll:"Enrollments",
    completionRate:"Completion rate", certificatesIssued:"Certificates", totalReviews:"Reviews",
    byCategory:"Enrollments by category", monthly:"Enrollments over months", topCourses:"Top courses",
    levelMix:"Level mix", adminOnly:"This area is for admins. Enter with the demo admin account in one click.",
    demoFigures:"Demo figures for display, not real sales.",
    leaderboardTitle:"Leaderboard", leaderboardSub:"Demo learners competing on points and day streaks.",
    rank:"Rank", learner:"Learner",
    notifications:"Notifications", markRead:"Mark all as read", noNotifications:"No new notifications",
    loginTitle:"Welcome back", loginSub:"Enter in one click with a demo account, or create a new local account.",
    demoStudent:"Demo student", demoInstructor:"Demo instructor", demoAdmin:"Demo admin",
    oneClick:"One click entry", orRegister:"Or create an account", fullName:"Full name",
    email:"Email", password:"Password", role:"Role", register:"Create account",
    welcomeBack:"Welcome back", accountCreated:"Your account is ready, welcome", signedOut:"You signed out, see you soon",
    fillAll:"Please fill every required field", emailTaken:"This email is already registered",
    certTitle:"Certificate of Completion", certifies:"This certifies that", completedCourse:"has successfully completed",
    certCode:"Certificate code", issued:"Issued", printCert:"Print certificate", close:"Close",
    enrolledToast:"You are enrolled, good luck", signInFirst:"Please sign in first to continue",
    footerText:"A bilingual learning platform with courses, quizzes, certificates and smart motivation. Displayed data is demo data and labelled as such.",
    builtBy:"Built by", resetDemo:"Reset demo data", resetDone:"Demo data was reset",
    howTitle:"How the platform works", howSub:"Three simple steps from enrollment to certificate.",
    howSteps:[["Choose and enrol","Browse the catalog, filter by your goal and enrol in one click."],
              ["Learn and test","Complete short lessons, pass the quiz and submit a practical assignment."],
              ["Celebrate and share","Earn points and badges and receive a certificate in your name."]],
    roleNames:{student:"Student",instructor:"Instructor",admin:"Admin"},
    lessonTypes:{video:"Video",reading:"Reading",lab:"Lab",live:"Live"},
    minutes:"min",
    badgeInfo:{
      "first-steps":["First Steps","Enrol in your first course"],
      scholar:["Scholar","Complete three lessons"],
      "quiz-master":["Quiz Master","Pass a quiz"],
      graduate:["Graduate","Earn a certificate"],
      "rising-star":["Rising Star","Collect 200 points"],
      legend:["Legend","Collect 500 points"]
    }
  }
};

const CATEGORIES = [
  {name:"Data Science", ar:"علم البيانات", icon:"◈", color:"#6d5df6"},
  {name:"Programming", ar:"البرمجة", icon:"⌘", color:"#0ea5e9"},
  {name:"Business", ar:"الأعمال", icon:"◆", color:"#f59e0b"},
  {name:"Design", ar:"التصميم", icon:"✦", color:"#ec4899"},
  {name:"Marketing", ar:"التسويق", icon:"◎", color:"#00c2a8"},
  {name:"Languages", ar:"اللغات", icon:"Aa", color:"#f97316"}
];

function L(en, ar, type, minutes){ return {title:en, titleAr:ar, type:type||"video", minutes:minutes||12}; }
function M(en, ar, lessons){ return {title:en, titleAr:ar, lessons:lessons}; }

const SEED_COURSES = [
  {id:1,title:"Python for Data Analysis",titleAr:"بايثون لتحليل البيانات",category:"Data Science",level:"Beginner",
   price:149,hours:12,language:"Arabic and English",instructor:"Demo Instructor",icon:"◈",
   gradient:"linear-gradient(135deg,#6d5df6,#00c2a8)",enrollments:128,rating:4.8,reviewCount:2,
   subtitle:"Clean, explore and explain real datasets with Python and clear charts.",
   subtitleAr:"نظف البيانات الحقيقية واستكشفها واشرحها ببايثون ورسوم واضحة.",
   outcomes:["Build a practical portfolio project","Explain the core ideas in plain language","Apply a repeatable workflow at work","Avoid the common beginner mistakes"],
   outcomesAr:["ابن مشروعا عمليا لملف أعمالك","اشرح الأفكار الأساسية بلغة بسيطة","طبق سير عمل قابل للتكرار في وظيفتك","تجنب أخطاء المبتدئين الشائعة"],
   modules:[
     M("Foundations","الأساسيات",[L("Python setup and first notebook","إعداد بايثون وأول دفتر"),L("Numbers, text and collections","الأرقام والنصوص والمجموعات","reading",10),L("Reading CSV and Excel files","قراءة ملفات البيانات","lab",16)]),
     M("Analysis in practice","التحليل عمليا",[L("Cleaning messy data","تنظيف البيانات غير المرتبة","lab",18),L("Grouping and pivot thinking","التجميع والتفكير المحوري"),L("Charts that tell the story","رسوم تحكي القصة","reading",14)]),
     M("Mini project","مشروع مصغر",[L("Plan an analysis question","خطط لسؤال التحليل"),L("Build the report","ابن التقرير","lab",20),L("Present findings with confidence","اعرض النتائج بثقة","live",15)])
   ]},
  {id:2,title:"SQL and Business Reporting",titleAr:"لغة الاستعلام وتقارير الأعمال",category:"Data Science",level:"Intermediate",
   price:129,hours:9,language:"English",instructor:"Sara Demo Mentor",icon:"▦",
   gradient:"linear-gradient(135deg,#0ea5e9,#6d5df6)",enrollments:96,rating:4.6,reviewCount:1,
   subtitle:"Write confident queries and turn tables into decisions managers trust.",
   subtitleAr:"اكتب استعلامات بثقة وحول الجداول إلى قرارات يثق بها المديرون.",
   outcomes:["Query with confidence","Join tables without fear","Design a weekly report","Explain results to managers"],
   outcomesAr:["استعلم بثقة","اربط الجداول دون خوف","صمم تقريرا أسبوعيا","اشرح النتائج للمديرين"],
   modules:[
     M("Query essentials","أساسيات الاستعلام",[L("Select, filter and sort","الاختيار والتصفية والفرز"),L("Joins without fear","الربط دون خوف","lab",18),L("Aggregation and grouping","التجميع والتلخيص")]),
     M("Reporting patterns","أنماط التقارير",[L("Windows and ranking","النوافذ والترتيب","lab",16),L("Cohorts and retention","المجموعات والاحتفاظ","reading",14),L("Designing a weekly report","تصميم تقرير أسبوعي","live",15)])
   ]},
  {id:3,title:"Machine Learning Foundations",titleAr:"أساسيات تعلم الآلة",category:"Data Science",level:"Advanced",
   price:249,hours:18,language:"English",instructor:"Demo Instructor",icon:"⬡",
   gradient:"linear-gradient(135deg,#4636c9,#ec4899)",enrollments:74,rating:4.9,reviewCount:0,
   subtitle:"Models, evaluation and honest validation, explained step by step.",
   subtitleAr:"النماذج والتقييم والتحقق الصادق، بشرح خطوة بخطوة.",
   outcomes:["Understand how models learn","Evaluate honestly","Avoid data leakage","Explain a model clearly"],
   outcomesAr:["افهم كيف تتعلم النماذج","قيم بصدق","تجنب تسرب البيانات","اشرح النموذج بوضوح"],
   modules:[
     M("Core ideas","الأفكار الأساسية",[L("What learning means","ماذا يعني التعلم"),L("Train and test thinking","تفكير التدريب والاختبار","reading",13),L("Features that matter","الخصائص المهمة","lab",17)]),
     M("Models","النماذج",[L("Regression in practice","الانحدار عمليا","lab",19),L("Classification in practice","التصنيف عمليا","lab",19),L("Trees and ensembles","الأشجار والتجميعات")]),
     M("Trust","الثقة",[L("Metrics and confusion","المقاييس والارتباك","reading",14),L("Avoiding leakage","تجنب التسرب"),L("Explaining a model","شرح النموذج","live",16)])
   ]},
  {id:4,title:"Modern Web Development",titleAr:"تطوير الويب الحديث",category:"Programming",level:"Beginner",
   price:179,hours:16,language:"Arabic and English",instructor:"Sara Demo Mentor",icon:"⌘",
   gradient:"linear-gradient(135deg,#0ea5e9,#00c2a8)",enrollments:142,rating:4.7,reviewCount:1,
   subtitle:"HTML, CSS and JavaScript by building responsive pages people enjoy.",
   subtitleAr:"تعلم لغات الويب ببناء صفحات متجاوبة يستمتع بها الناس.",
   outcomes:["Build responsive pages","Add friendly interaction","Validate forms safely","Deploy a portfolio page"],
   outcomesAr:["ابن صفحات متجاوبة","أضف تفاعلا ودودا","تحقق من النماذج بأمان","انشر صفحة أعمالك"],
   modules:[
     M("Page craft","حرفة الصفحة",[L("Semantic HTML","هيكل الصفحة الدلالي"),L("Responsive CSS layout","تخطيط متجاوب","lab",18),L("Colour and typography","اللون والخطوط","reading",12)]),
     M("Interaction","التفاعل",[L("JavaScript essentials","أساسيات جافا سكريبت"),L("Forms and validation","النماذج والتحقق","lab",17),L("Fetching data safely","جلب البيانات بأمان")]),
     M("Ship it","النشر",[L("Accessibility checks","فحوص إمكانية الوصول","reading",12),L("Performance basics","أساسيات الأداء"),L("Deploy a portfolio page","انشر صفحة أعمالك","lab",20)])
   ]},
  {id:5,title:"Business Analytics for Managers",titleAr:"تحليلات الأعمال للمديرين",category:"Business",level:"All levels",
   price:199,hours:8,language:"English",instructor:"Demo Instructor",icon:"◆",
   gradient:"linear-gradient(135deg,#f59e0b,#f97316)",enrollments:88,rating:5.0,reviewCount:1,
   subtitle:"KPIs, funnels and forecasts translated into plain business language.",
   subtitleAr:"مؤشرات الأداء والقمع والتوقعات بلغة أعمال بسيطة.",
   outcomes:["Choose KPIs that matter","Read any dashboard","Forecast with care","Present to leaders"],
   outcomesAr:["اختر مؤشرات مهمة","اقرأ أي لوحة متابعة","توقع بعناية","اعرض على القادة"],
   modules:[
     M("Measure what matters","قس ما يهم",[L("Choosing KPIs","اختيار مؤشرات الأداء"),L("Funnels and conversion","القمع والتحويل","reading",13),L("Reading a dashboard","قراءة لوحة المتابعة","lab",16)]),
     M("Decide with data","قرر بالبيانات",[L("Forecasting basics","أساسيات التوقع"),L("Experiments and lift","التجارب والأثر","lab",15),L("Presenting to leaders","العرض على القادة","live",14)])
   ]},
  {id:6,title:"UX Design Studio",titleAr:"استوديو تصميم تجربة المستخدم",category:"Design",level:"Intermediate",
   price:169,hours:11,language:"English",instructor:"Sara Demo Mentor",icon:"✦",
   gradient:"linear-gradient(135deg,#ec4899,#6d5df6)",enrollments:67,rating:5.0,reviewCount:1,
   subtitle:"Research, wireframes and prototypes with a portfolio ready process.",
   subtitleAr:"بحث ونماذج أولية وتفاعلية بعملية جاهزة لملف أعمالك.",
   outcomes:["Interview users well","Map journeys","Prototype fast","Test usability"],
   outcomesAr:["قابل المستخدمين جيدا","ارسم رحلاتهم","ابن نموذجا بسرعة","اختبر سهولة الاستخدام"],
   modules:[
     M("Understand people","افهم الناس",[L("Interviews that help","مقابلات مفيدة","live",15),L("Journey mapping","رسم الرحلة","lab",16),L("Problem framing","صياغة المشكلة","reading",12)]),
     M("Design and test","صمم واختبر",[L("Wireframes fast","نماذج سريعة","lab",18),L("Prototype interactions","تفاعلات النموذج"),L("Usability testing","اختبار سهولة الاستخدام","live",16)])
   ]},
  {id:7,title:"Digital Marketing Essentials",titleAr:"أساسيات التسويق الرقمي",category:"Marketing",level:"Beginner",
   price:99,hours:7,language:"Arabic and English",instructor:"Demo Instructor",icon:"◎",
   gradient:"linear-gradient(135deg,#00c2a8,#84cc16)",enrollments:111,rating:4.5,reviewCount:0,
   subtitle:"Audiences, content and campaigns measured from click to customer.",
   subtitleAr:"الجمهور والمحتوى والحملات مقاسة من النقرة حتى العميل.",
   outcomes:["Define your audience","Create trusted content","Measure campaigns","Improve every week"],
   outcomesAr:["حدد جمهورك","اصنع محتوى موثوقا","قس الحملات","حسن كل أسبوع"],
   modules:[
     M("Strategy","الاستراتيجية",[L("Audience and offer","الجمهور والعرض"),L("Content that earns trust","محتوى يكسب الثقة","reading",13),L("Channels that fit","قنوات مناسبة")]),
     M("Measure","القياس",[L("Campaign metrics","مقاييس الحملات","lab",15),L("Landing page basics","أساسيات صفحة الهبوط"),L("Improving every week","التحسين كل أسبوع","live",13)])
   ]},
  {id:8,title:"English for the Workplace",titleAr:"الإنجليزية في بيئة العمل",category:"Languages",level:"All levels",
   price:79,hours:10,language:"Arabic and English",instructor:"Sara Demo Mentor",icon:"Aa",
   gradient:"linear-gradient(135deg,#f97316,#ec4899)",enrollments:93,rating:4.8,reviewCount:0,
   subtitle:"Meetings, emails and presentations with calm, clear English.",
   subtitleAr:"اجتماعات ورسائل وعروض بإنجليزية هادئة وواضحة.",
   outcomes:["Introduce your work","Write clear email","Present results","Practise interviews"],
   outcomesAr:["قدم عملك","اكتب رسائل واضحة","اعرض النتائج","تدرب على المقابلات"],
   modules:[
     M("Everyday work","العمل اليومي",[L("Introducing your work","تقديم عملك","live",14),L("Email with clarity","رسائل بوضوح","reading",12),L("Meetings and updates","الاجتماعات والتحديثات","live",15)]),
     M("Grow","النمو",[L("Presenting results","عرض النتائج"),L("Interview practice","تدريب المقابلات","live",18),L("Vocabulary for data roles","مفردات أدوار البيانات","reading",12)])
   ]}
];

const QUIZ = [
  {prompt:"What is the best first step before analysing or building?",
   promptAr:"ما أفضل خطوة أولى قبل التحليل أو البناء؟",
   options:["Start coding at once","Understand the goal and the data","Buy a new tool","Skip planning"],
   optionsAr:["ابدأ البرمجة فورا","افهم الهدف والبيانات","اشتر أداة جديدة","تخط التخطيط"], correct:1,
   explanation:"A clear goal prevents elegant work on the wrong problem.",
   explanationAr:"الهدف الواضح يمنع عملا أنيقا على المشكلة الخطأ."},
  {prompt:"Which habit most improves quality over time?",
   promptAr:"أي عادة تحسن الجودة أكثر مع الوقت؟",
   options:["Working without feedback","Copying without checking","Small checks after each step","Waiting until the end"],
   optionsAr:["العمل دون ملاحظات","النسخ دون تحقق","فحوص صغيرة بعد كل خطوة","الانتظار حتى النهاية"], correct:2,
   explanation:"Frequent small checks catch errors while they are cheap to fix.",
   explanationAr:"الفحوص الصغيرة المتكررة تلتقط الأخطاء وهي رخيصة الإصلاح."},
  {prompt:"How should results be shared with a busy audience?",
   promptAr:"كيف تعرض النتائج على جمهور مشغول؟",
   options:["Every raw detail first","Lead with the main finding","Hide the method completely","Use only jargon"],
   optionsAr:["كل التفاصيل الخام أولا","ابدأ بالنتيجة الرئيسية","أخف الطريقة تماما","استخدم المصطلحات فقط"], correct:1,
   explanation:"Lead with the finding, then support it with evidence.",
   explanationAr:"ابدأ بالنتيجة ثم ادعمها بالأدلة."},
  {prompt:"What does a good practice exercise do?",
   promptAr:"ماذا يفعل تمرين التطبيق الجيد؟",
   options:["Tests memory only","Mirrors a real task","Has no feedback","Is always very long"],
   optionsAr:["يختبر الذاكرة فقط","يشبه مهمة حقيقية","بلا أي ملاحظات","طويل دائما"], correct:1,
   explanation:"Realistic practice transfers to real work.",
   explanationAr:"التطبيق الواقعي ينتقل إلى العمل الحقيقي."}
];

const DEMO_USERS = [
  {name:"Demo Student", nameAr:"طالب تجريبي", email:"student@demo.local", password:"student123", role:"student", points:260, streak:5},
  {name:"Demo Instructor", nameAr:"مدرب تجريبي", email:"instructor@demo.local", password:"instructor123", role:"instructor", points:0, streak:0},
  {name:"Platform Admin", nameAr:"مدير المنصة", email:"admin@demo.local", password:"admin123", role:"admin", points:0, streak:0},
  {name:"Layla Demo Learner", nameAr:"ليلى متعلمة تجريبية", email:"layla@demo.local", password:"student123", role:"student", points:180, streak:3},
  {name:"Omar Demo Learner", nameAr:"عمر متعلم تجريبي", email:"omar@demo.local", password:"student123", role:"student", points:120, streak:2}
];

const SEED_REVIEWS = [
  {courseId:1,name:"Layla Demo Learner",rating:5,comment:"Clear demo lessons and the project made the ideas stick."},
  {courseId:1,name:"Omar Demo Learner",rating:4,comment:"Good pace. I liked the short practice after each lesson."},
  {courseId:5,name:"Demo Student",rating:5,comment:"The KPI examples are practical and easy to reuse at work."},
  {courseId:6,name:"Layla Demo Learner",rating:5,comment:"A friendly studio flow from research to testing."},
  {courseId:4,name:"Omar Demo Learner",rating:4,comment:"Responsive layout finally makes sense."},
  {courseId:2,name:"Demo Student",rating:4,comment:"Joins explained calmly with useful reporting patterns."}
];

const BADGES = [
  {code:"first-steps",icon:"➤"},{code:"scholar",icon:"✦"},{code:"quiz-master",icon:"◎"},
  {code:"graduate",icon:"🎓"},{code:"rising-star",icon:"★"},{code:"legend",icon:"♛"}
];

function seedState(){
  return {
    lang:"ar", theme:"dark", userEmail:null, customUsers:[], createdCourses:[],
    enrollments:{"student@demo.local":[1,2,5,4]},
    progress:{"student@demo.local":{1:[0,1,2,3],2:[0,1],5:[0,1,2,3,4,5],4:[0]}},
    points:{"student@demo.local":260,"layla@demo.local":180,"omar@demo.local":120},
    streak:{"student@demo.local":5,"layla@demo.local":3,"omar@demo.local":2},
    badges:{"student@demo.local":["first-steps","scholar","rising-star"]},
    wishlist:{"student@demo.local":[3,6]},
    reviews:[], submissions:[], certificates:[], quizAttempts:[],
    activity:{"student@demo.local":[
      {text:"Completed a lesson in Python for Data Analysis",textAr:"أكملت درسا في بايثون لتحليل البيانات",points:20},
      {text:"Enrolled in Modern Web Development",textAr:"سجلت في تطوير الويب الحديث",points:10},
      {text:"Earned the Rising Star badge",textAr:"حصلت على شارة النجم الصاعد",points:0}
    ]},
    notifications:{
      "student@demo.local":[
        {title:"Welcome to your demo classroom",titleAr:"مرحبا بك في صفك التجريبي",body:"Pick up Python for Data Analysis where you left off.",bodyAr:"تابع بايثون لتحليل البيانات من حيث توقفت.",read:false},
        {title:"Streak reminder",titleAr:"تذكير السلسلة",body:"One lesson today keeps your five day streak alive.",bodyAr:"درس واحد اليوم يحافظ على سلسلة أيامك الخمسة.",read:false}
      ],
      "instructor@demo.local":[
        {title:"New demo enrollment",titleAr:"تسجيل تجريبي جديد",body:"A demo learner enrolled in one of your courses.",bodyAr:"سجل متعلم تجريبي في إحدى دوراتك.",read:false}
      ],
      "admin@demo.local":[
        {title:"Weekly demo summary ready",titleAr:"ملخص الأسبوع التجريبي جاهز",body:"Open analytics to see enrollments, completion and demo revenue.",bodyAr:"افتح التحليلات لرؤية التسجيلات والإكمال والإيراد التجريبي.",read:false}
      ]
    }
  };
}

let state;
try { state = JSON.parse(localStorage.getItem(STORE_KEY)) || seedState(); }
catch(e){ state = seedState(); }
if(!state || !state.enrollments) state = seedState();

let view = {name:"home"};
let filters = {q:"", category:"", level:"", sort:"popular", maxPrice:""};
let quizState = null;
let reviewRating = 5;

function save(){ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function t(){ return I18N[state.lang]; }
function isAr(){ return state.lang === "ar"; }
function esc(value){
  return String(value == null ? "" : value).replace(/[&<>"']/g, function(c){
    return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];
  });
}
function allUsers(){ return DEMO_USERS.concat(state.customUsers || []); }
function currentUser(){
  if(!state.userEmail) return null;
  return allUsers().find(function(u){ return u.email === state.userEmail; }) || null;
}
function displayName(user){
  if(!user) return t().guest;
  return isAr() && user.nameAr ? user.nameAr : user.name;
}
function allCourses(){ return SEED_COURSES.concat(state.createdCourses || []); }
function courseById(id){ return allCourses().find(function(c){ return c.id === Number(id); }); }
function courseTitle(course){ return isAr() && course.titleAr ? course.titleAr : course.title; }
function courseSubtitle(course){ return isAr() && course.subtitleAr ? course.subtitleAr : course.subtitle; }
function categoryOf(course){ return CATEGORIES.find(function(c){ return c.name === course.category; }) || CATEGORIES[0]; }
function categoryName(cat){ return isAr() ? cat.ar : cat.name; }
function flatLessons(course){
  const out = [];
  course.modules.forEach(function(mod, mi){
    mod.lessons.forEach(function(lesson, li){
      out.push(Object.assign({}, lesson, {index:out.length, moduleIndex:mi, lessonIndex:li,
        moduleTitle:isAr() && mod.titleAr ? mod.titleAr : mod.title}));
    });
  });
  return out;
}
function lessonTitle(lesson){ return isAr() && lesson.titleAr ? lesson.titleAr : lesson.title; }
function myEnrollments(){
  const user = currentUser(); if(!user) return [];
  return (state.enrollments[user.email] || []).map(courseById).filter(Boolean);
}
function isEnrolled(courseId){
  const user = currentUser(); if(!user) return false;
  return (state.enrollments[user.email] || []).includes(Number(courseId));
}
function isWishlisted(courseId){
  const user = currentUser(); if(!user) return false;
  return (state.wishlist[user.email] || []).includes(Number(courseId));
}
function progressOf(course){
  const user = currentUser();
  const total = flatLessons(course).length;
  if(!user) return {done:0,total:total,percent:0,doneSet:new Set()};
  const doneList = ((state.progress[user.email] || {})[course.id]) || [];
  const doneSet = new Set(doneList);
  return {done:doneSet.size,total:total,percent:total ? Math.round(doneSet.size*100/total) : 0,doneSet:doneSet};
}
function myPoints(){
  const user = currentUser(); if(!user) return 0;
  return state.points[user.email] != null ? state.points[user.email] : (user.points || 0);
}
function myStreak(){
  const user = currentUser(); if(!user) return 0;
  return state.streak[user.email] != null ? state.streak[user.email] : (user.streak || 0);
}
function myBadges(){
  const user = currentUser(); if(!user) return [];
  return state.badges[user.email] || [];
}
function stars(rating){
  const full = Math.round(rating || 0);
  return "★".repeat(full) + "☆".repeat(Math.max(0,5-full));
}
function priceText(course){
  return course.price > 0 ? esc(course.price) + " <small>" + t().sar + "</small>" : t().free;
}
function toast(message){
  const root = document.getElementById("toastRoot");
  const el = document.createElement("div");
  el.className = "toast"; el.textContent = message;
  root.appendChild(el);
  setTimeout(function(){ el.remove(); }, 3400);
}
function notifyUser(email, title, titleAr, body, bodyAr){
  if(!state.notifications[email]) state.notifications[email] = [];
  state.notifications[email].unshift({title:title,titleAr:titleAr,body:body,bodyAr:bodyAr,read:false});
}
function logActivity(text, textAr, points){
  const user = currentUser(); if(!user) return;
  if(!state.activity[user.email]) state.activity[user.email] = [];
  state.activity[user.email].unshift({text:text,textAr:textAr,points:points||0});
}
function grantBadge(code){
  const user = currentUser(); if(!user) return;
  if(!state.badges[user.email]) state.badges[user.email] = [];
  if(!state.badges[user.email].includes(code)){
    state.badges[user.email].push(code);
    const info = t().badgeInfo[code];
    notifyUser(user.email, "Badge earned: " + I18N.en.badgeInfo[code][0],
      "شارة جديدة: " + I18N.ar.badgeInfo[code][0],
      "Keep learning to unlock the next badge.", "واصل التعلم لفتح الشارة التالية.");
    toast("★ " + info[0]);
  }
}
function award(points, text, textAr){
  const user = currentUser(); if(!user) return;
  state.points[user.email] = myPoints() + points;
  if(!state.streak[user.email]) state.streak[user.email] = Math.max(1, myStreak());
  logActivity(text, textAr, points);
  if(myPoints() >= 200) grantBadge("rising-star");
  if(myPoints() >= 500) grantBadge("legend");
}
function requireLogin(){
  if(currentUser()) return true;
  toast(t().signInFirst);
  openLogin();
  return false;
}

/* ------------------------------------------------------------ chrome */
function renderChrome(){
  const dict = t();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.documentElement.setAttribute("data-theme", state.theme);
  document.title = dict.brand + " | " + CREDIT;
  document.getElementById("brandName").textContent = dict.brand;
  document.getElementById("footerTitle").textContent = dict.brand;
  document.getElementById("footerText").textContent = dict.footerText;
  document.getElementById("langBtn").textContent = isAr() ? "English" : "العربية";
  document.getElementById("themeBtn").textContent = state.theme === "dark" ? "☀" : "☾";
  const user = currentUser();
  document.getElementById("userBtn").textContent = user ? displayName(user) : dict.signIn;
  const notes = user ? (state.notifications[user.email] || []) : [];
  const unread = notes.filter(function(n){ return !n.read; }).length;
  const dot = document.getElementById("notifyCount");
  dot.hidden = unread === 0; dot.textContent = unread;
  const items = [
    ["home",dict.home],["catalog",dict.catalog],["myLearning",dict.myLearning],
    ["dashboard",dict.dashboard],["instructor",dict.instructor],["admin",dict.admin],
    ["leaderboard",dict.leaderboard]
  ];
  document.getElementById("mainNav").innerHTML = items.map(function(item){
    const active = view.name === item[0] || (item[0]==="catalog" && ["course","learn","quiz"].includes(view.name));
    return '<button type="button" data-nav="' + item[0] + '" class="' + (active?"active":"") + '">' + esc(item[1]) + "</button>";
  }).join("");
}

function courseCard(course){
  const dict = t();
  const cat = categoryOf(course);
  const prog = progressOf(course);
  const enrolled = isEnrolled(course.id);
  const reviews = SEED_REVIEWS.filter(function(r){ return r.courseId===course.id; })
    .concat(state.reviews.filter(function(r){ return r.courseId===course.id; }));
  const rating = reviews.length
    ? reviews.reduce(function(s,r){ return s+r.rating; },0)/reviews.length
    : (course.rating || 0);
  return '<article class="card course-card">' +
    '<div class="cover" style="background:' + esc(course.gradient) + '">' +
      '<button class="heart ' + (isWishlisted(course.id)?"on":"") + '" data-wish="' + course.id + '" aria-label="' + esc(dict.wishlist) + '">' + (isWishlisted(course.id)?"♥":"♡") + "</button>" +
      '<div class="cover-tags"><span class="tag demo">' + esc(dict.demoCourse) + '</span>' +
      '<span class="tag">' + esc(categoryName(cat)) + '</span><span class="tag">' + esc(dict.levels[course.level] || course.level) + "</span></div>" +
      '<div class="big-icon">' + esc(course.icon || cat.icon) + "</div></div>" +
    '<div class="course-body"><h3>' + esc(courseTitle(course)) + "</h3>" +
      '<p class="muted" style="margin:0">' + esc(courseSubtitle(course)) + "</p>" +
      '<div class="course-meta"><span class="stars">' + stars(rating) + "</span><span>" + rating.toFixed(1) +
      " (" + reviews.length + " " + esc(dict.reviews) + ')</span></div>' +
      '<div class="course-meta"><span>▸ ' + flatLessons(course).length + " " + esc(dict.lessons) + "</span>" +
      "<span>◷ " + esc(course.hours) + " " + esc(dict.hours) + "</span>" +
      "<span>◎ " + esc(course.enrollments || 0) + " " + esc(dict.students) + "</span></div>" +
      (enrolled ? '<div><div class="row" style="justify-content:space-between;font-size:13px;font-weight:800"><span>' +
        esc(dict.yourProgress) + "</span><span>" + prog.percent + '%</span></div><div class="progress"><i style="width:' + prog.percent + '%"></i></div></div>' : "") +
      '<div class="price-row"><div class="price">' + priceText(course) + "</div>" +
      '<div class="row"><button class="btn btn-ghost btn-small" data-course="' + course.id + '">' + esc(dict.details) + "</button>" +
      (enrolled
        ? '<button class="btn btn-teal btn-small" data-learn="' + course.id + '">' + esc(dict.continueLearning) + "</button>"
        : '<button class="btn btn-primary btn-small" data-enroll="' + course.id + '">' + esc(dict.enroll) + "</button>") +
      "</div></div></div></article>";
}

function filteredCourses(){
  let list = allCourses().slice();
  const q = filters.q.trim().toLowerCase();
  if(q) list = list.filter(function(c){
    return (c.title+" "+(c.titleAr||"")+" "+c.subtitle+" "+(c.subtitleAr||"")+" "+c.category).toLowerCase().includes(q);
  });
  if(filters.category) list = list.filter(function(c){ return c.category === filters.category; });
  if(filters.level) list = list.filter(function(c){ return c.level === filters.level; });
  if(filters.maxPrice) list = list.filter(function(c){ return c.price <= Number(filters.maxPrice); });
  const sorters = {
    popular:function(a,b){ return (b.enrollments||0)-(a.enrollments||0); },
    newest:function(a,b){ return b.id-a.id; },
    "price-low":function(a,b){ return a.price-b.price; },
    "price-high":function(a,b){ return b.price-a.price; },
    rating:function(a,b){ return (b.rating||0)-(a.rating||0); },
    title:function(a,b){ return courseTitle(a).localeCompare(courseTitle(b)); }
  };
  list.sort(sorters[filters.sort] || sorters.popular);
  return list;
}

/* ------------------------------------------------------------ views */
function viewHome(){
  const dict = t();
  const courses = allCourses();
  const totalLessons = courses.reduce(function(s,c){ return s+flatLessons(c).length; },0);
  const enrolled = myEnrollments();
  const avg = enrolled.length
    ? Math.round(enrolled.reduce(function(s,c){ return s+progressOf(c).percent; },0)/enrolled.length)
    : 68;
  const catCards = CATEGORIES.map(function(cat){
    const count = courses.filter(function(c){ return c.category===cat.name; }).length;
    return '<button class="cat-card" data-cat="' + esc(cat.name) + '"><span class="ic" style="background:' + cat.color + '">' +
      esc(cat.icon) + "</span><b>" + esc(categoryName(cat)) + "</b><span>" + count + " " + esc(dict.coursesCount) + "</span></button>";
  }).join("");
  const featured = filteredCourses().slice(0,4).map(courseCard).join("");
  const how = dict.howSteps.map(function(step,i){
    return '<div class="card"><div class="rank top" style="margin-bottom:14px">' + (i+1) + "</div><h3>" +
      esc(step[0]) + '</h3><p class="muted">' + esc(step[1]) + "</p></div>";
  }).join("");
  return '<section class="hero"><div>' +
    '<span class="eyebrow">✦ ' + esc(dict.eyebrow) + "</span>" +
    "<h1>" + esc(dict.heroTitleA) + ' <span class="grad">' + esc(dict.heroTitleB) + "</span> " + esc(dict.heroTitleC) + "</h1>" +
    "<p>" + esc(dict.heroText) + "</p>" +
    '<div class="hero-actions"><button class="btn btn-primary" data-nav="catalog">' + esc(dict.browse) + " ←</button>" +
    '<button class="btn btn-ghost" id="heroDemo">' + esc(dict.startDemo) + "</button></div>" +
    '<p class="muted" style="font-size:13px">ⓘ ' + esc(dict.demoNote) + "</p>" +
    '<div class="hero-stats">' +
      "<div><b>" + courses.length + "</b><span>" + esc(dict.statCourses) + "</span></div>" +
      "<div><b>" + totalLessons + "</b><span>" + esc(dict.statLessons) + "</span></div>" +
      "<div><b>" + CATEGORIES.length + "</b><span>" + esc(dict.statCats) + "</span></div>" +
      "<div><b>★</b><span>" + esc(dict.statCerts) + "</span></div></div></div>" +
    '<div class="hero-panel"><h3>' + esc(dict.yourWeek) + '</h3><div class="sub">' +
      esc(currentUser() ? displayName(currentUser()) : dict.guest) + " · " + esc(dict.demoCourse) + "</div>" +
      '<div class="ring-wrap"><div class="ring" style="--p:' + avg + '"><b>' + avg + '%</b></div>' +
      '<div class="mini-rows"><div><span>★ ' + esc(dict.points) + "</span><b>" + (currentUser()?myPoints():260) + "</b></div>" +
      "<div><span>🔥 " + esc(dict.streak) + "</span><b>" + (currentUser()?myStreak():5) + "</b></div>" +
      "<div><span>◎ " + esc(dict.badges) + "</span><b>" + (currentUser()?myBadges().length:3) + " / " + BADGES.length + "</b></div></div></div>" +
      '<div class="badges-row">' + BADGES.map(function(b){ return "<span>" + b.icon + "</span>"; }).join("") + "</div>" +
      '<p class="muted" style="font-size:13px;margin:16px 0 0">' + esc(dict.overall) + " · " + esc(dict.builtBy) + " " + CREDIT + "</p>" +
    "</div></section>" +

    '<section class="section"><div class="section-head"><div><h2>' + esc(dict.categories) + "</h2><p>" +
      esc(dict.categoriesSub) + '</p></div></div><div class="cat-grid">' + catCards + "</div></section>" +

    '<section class="section"><div class="section-head"><div><h2>' + esc(dict.featured) + "</h2><p>" +
      esc(dict.featuredSub) + '</p></div><button class="btn btn-ghost" data-nav="catalog">' + esc(dict.viewAll) + '</button></div>' +
      '<div class="grid">' + featured + "</div></section>" +

    '<section class="section"><div class="section-head"><div><h2>' + esc(dict.howTitle) + "</h2><p>" +
      esc(dict.howSub) + '</p></div></div><div class="grid-2">' + how + "</div></section>";
}

function viewCatalog(){
  const dict = t();
  const list = filteredCourses();
  const chips = ['<button class="chip ' + (!filters.category?"active":"") + '" data-chip="">' + esc(dict.allCats) + "</button>"]
    .concat(CATEGORIES.map(function(cat){
      return '<button class="chip ' + (filters.category===cat.name?"active":"") + '" data-chip="' + esc(cat.name) + '">' +
        esc(cat.icon) + " " + esc(categoryName(cat)) + "</button>";
    })).join("");
  const levelOptions = ["", "Beginner","Intermediate","Advanced","All levels"].map(function(level){
    const label = level ? dict.levels[level] : dict.allLevels;
    return '<option value="' + esc(level) + '"' + (filters.level===level?" selected":"") + ">" + esc(label) + "</option>";
  }).join("");
  const sortOptions = [["popular",dict.popular],["newest",dict.newest],["price-low",dict.priceLow],
    ["price-high",dict.priceHigh],["rating",dict.ratingSort],["title",dict.titleSort]].map(function(pair){
    return '<option value="' + pair[0] + '"' + (filters.sort===pair[0]?" selected":"") + ">" + esc(pair[1]) + "</option>";
  }).join("");
  return '<div class="section-head"><div><h2>' + esc(dict.catalogTitle) + "</h2><p>" + esc(dict.catalogSub) + "</p></div>" +
    '<span class="pill">' + list.length + " " + esc(dict.coursesCount) + " · " + esc(dict.demoCourse) + "</span></div>" +
    '<div class="toolbar">' +
      '<div class="field search-field"><label>' + esc(dict.searchLabel) + '</label><input id="fSearch" value="' + esc(filters.q) + '" placeholder="' + esc(dict.search) + '"></div>' +
      '<div class="field"><label>' + esc(dict.level) + '</label><select id="fLevel">' + levelOptions + "</select></div>" +
      '<div class="field"><label>' + esc(dict.maxPrice) + ' (' + esc(dict.sar) + ')</label><input id="fPrice" type="number" min="0" value="' + esc(filters.maxPrice) + '" placeholder="' + esc(dict.anyPrice) + '"></div>' +
      '<div class="field"><label>' + esc(dict.sort) + '</label><select id="fSort">' + sortOptions + "</select></div>" +
    "</div>" +
    '<div class="chips">' + chips + "</div>" +
    (list.length
      ? '<div class="grid">' + list.map(courseCard).join("") + "</div>"
      : '<div class="card empty"><span class="ic">⌕</span><h3>' + esc(dict.noResults) + '</h3><p class="muted">' +
        esc(dict.noResultsSub) + '</p><button class="btn btn-primary" id="resetFilters">' + esc(dict.resetFilters) + "</button></div>");
}

function courseReviews(course){
  return SEED_REVIEWS.filter(function(r){ return r.courseId===course.id; })
    .concat(state.reviews.filter(function(r){ return r.courseId===course.id; }));
}

function viewCourse(id){
  const dict = t();
  const course = courseById(id);
  if(!course) return viewCatalog();
  const cat = categoryOf(course);
  const prog = progressOf(course);
  const enrolled = isEnrolled(course.id);
  const reviews = courseReviews(course);
  const rating = reviews.length ? reviews.reduce(function(s,r){return s+r.rating;},0)/reviews.length : (course.rating||0);
  const outcomes = (isAr() && course.outcomesAr) ? course.outcomesAr : (course.outcomes||[]);
  let lessonIndex = 0;
  const modulesHtml = course.modules.map(function(mod){
    const rows = mod.lessons.map(function(lesson){
      const idx = lessonIndex++;
      const done = prog.doneSet.has(idx);
      return '<div class="lesson-row ' + (done?"done":"") + '"><span class="state">' + (done?"✓":(idx+1)) + "</span>" +
        '<div class="grow"><b>' + esc(lessonTitle(lesson)) + "</b><small>" +
        esc(dict.lessonTypes[lesson.type]||lesson.type) + " · " + lesson.minutes + " " + esc(dict.minutes) +
        (idx===0 ? " · " + esc(dict.preview) : "") + "</small></div>" +
        (enrolled || idx===0
          ? '<button class="btn btn-ghost btn-small" data-learn-lesson="' + course.id + ":" + idx + '">▸</button>' : "") +
        "</div>";
    }).join("");
    return '<div class="module"><div class="module-head"><span>' + esc(isAr()&&mod.titleAr?mod.titleAr:mod.title) +
      "</span><span class=\"muted\">" + mod.lessons.length + " " + esc(dict.lessons) + "</span></div>" + rows + "</div>";
  }).join("");
  const cert = state.certificates.find(function(c){
    const user = currentUser();
    return user && c.email===user.email && c.courseId===course.id;
  });
  const subs = state.submissions.filter(function(s){
    const user = currentUser();
    return user && s.email===user.email && s.courseId===course.id;
  });

  return '<button class="btn btn-ghost btn-small no-print" data-nav="catalog">← ' + esc(dict.catalog) + "</button>" +
  '<section class="detail-hero" style="margin-top:18px">' +
    '<div class="detail-cover" style="background:' + esc(course.gradient) + '">' +
      '<div class="cover-tags"><span class="tag demo">' + esc(dict.demoCourse) + '</span><span class="tag">' +
      esc(categoryName(cat)) + '</span><span class="tag">' + esc(dict.levels[course.level]||course.level) + "</span></div>" +
      "<h1>" + esc(courseTitle(course)) + "</h1><p>" + esc(courseSubtitle(course)) + "</p>" +
      '<div class="course-meta" style="color:#fff;margin-top:16px;position:relative;z-index:1"><span class="stars">' + stars(rating) +
      "</span><span>" + rating.toFixed(1) + " (" + reviews.length + " " + esc(dict.reviews) + ")</span><span>◎ " +
      (course.enrollments||0) + " " + esc(dict.students) + "</span></div></div>" +
    '<aside class="card buy-card"><div class="price">' + priceText(course) + "</div>" +
      (enrolled
        ? '<div><div class="row" style="justify-content:space-between;font-weight:850"><span>' + esc(dict.yourProgress) +
          "</span><span>" + prog.percent + '%</span></div><div class="progress" style="margin-top:8px"><i style="width:' + prog.percent + '%"></i></div>' +
          '<p class="muted" style="margin:9px 0 0">' + esc(dict.completedOf) + " " + prog.done + " " + esc(dict.of) + " " + prog.total + " " + esc(dict.lessons) + "</p></div>" +
          '<button class="btn btn-primary" data-learn="' + course.id + '">' + esc(dict.continueLearning) + "</button>" +
          (prog.percent===100
            ? (cert
              ? '<button class="btn btn-teal" data-cert="' + esc(cert.code) + '">🎓 ' + esc(dict.viewCert) + "</button>"
              : '<button class="btn btn-teal" data-claim="' + course.id + '">🎓 ' + esc(dict.claimCert) + "</button>")
            : '<p class="muted" style="margin:0">🎓 ' + esc(dict.completeAll) + "</p>")
        : '<button class="btn btn-primary" data-enroll="' + course.id + '">' + esc(dict.enroll) + "</button>") +
      '<button class="btn btn-ghost" data-wish="' + course.id + '">' + (isWishlisted(course.id)?"♥ ":"♡ ") + esc(dict.wishlist) + "</button>" +
      "<h3>" + esc(dict.includes) + '</h3><ul class="check-list">' +
      dict.includesList.map(function(item){ return "<li>" + esc(item) + "</li>"; }).join("") + "</ul>" +
      '<div class="course-meta"><span>' + esc(dict.instructorLabel) + ": <b>" + esc(course.instructor) + "</b></span></div>" +
      '<div class="course-meta"><span>' + esc(dict.language) + ": " + esc(course.language) + "</span><span>" +
      esc(dict.duration) + ": " + course.hours + " " + esc(dict.hours) + "</span></div>" +
    "</aside></section>" +

  '<section class="section"><div class="grid-2">' +
    '<div class="card"><h2>' + esc(dict.outcomes) + '</h2><ul class="check-list">' +
      outcomes.map(function(o){ return "<li>" + esc(o) + "</li>"; }).join("") + "</ul></div>" +
    '<div class="card"><h2>' + esc(dict.takeQuiz) + '</h2><p class="muted">' + esc(dict.quizSub) + "</p>" +
      '<button class="btn btn-teal" data-quiz="' + course.id + '">◎ ' + esc(dict.quiz) + " · " + QUIZ.length + " " + esc(dict.question) + "</button>" +
      "<h3 style=\"margin-top:26px\">" + esc(dict.assignments) + "</h3>" +
      '<p class="muted"><b style="color:var(--text)">' + esc(courseTitle(course)) + " · " + esc(dict.assignments) + "</b><br>" +
      esc(dict.dueIn) + " 7 " + esc(dict.days) + " · " + esc(dict.maxScore) + " 100<br>" + esc(dict.metadataNote) + "</p>" +
      (subs.length ? subs.map(function(s){
        return '<div class="notify-item"><span class="avatar">✓</span><div><b>' + esc(s.title) + '</b><div class="muted">' +
          esc(s.fileName||"") + " · " + esc(s.date) + "</div></div></div>";
      }).join("") : "") +
      '<form id="assignmentForm" data-course="' + course.id + '"><div class="form-grid">' +
        '<div class="field full"><label>' + esc(dict.assignmentTitle) + '</label><input name="title" required></div>' +
        '<div class="field full"><label>' + esc(dict.assignmentNotes) + '</label><textarea name="notes" rows="3"></textarea></div>' +
        '<div class="field"><label>' + esc(dict.fileName) + '</label><input name="fileName" placeholder="project.pdf"></div>' +
        '<div class="field"><label>' + esc(dict.fileSize) + '</label><input name="fileSize" type="number" min="0" max="51200" value="0"></div>' +
      '</div><button class="btn btn-primary btn-small" style="margin-top:14px" type="submit">' + esc(dict.submitWork) + "</button></form>" +
    "</div></div></section>" +

  '<section class="section"><div class="section-head"><div><h2>' + esc(dict.curriculum) + "</h2><p>" +
    course.modules.length + " " + esc(dict.modules) + " · " + flatLessons(course).length + " " + esc(dict.lessons) +
    '</p></div></div>' + modulesHtml + "</section>" +

  '<section class="section"><div class="grid-2"><div class="card"><h2>' + esc(dict.reviewsTitle) + "</h2>" +
    (reviews.length ? reviews.map(function(r){
      return '<div class="review"><div class="row"><span class="avatar">' + esc((r.name||"?").charAt(0)) + "</span><div><b>" +
        esc(r.name) + '</b><div class="stars">' + stars(r.rating) + '</div></div></div><p class="muted">' + esc(r.comment) + "</p></div>";
    }).join("") : '<p class="muted">' + esc(dict.noActivity) + "</p>") + "</div>" +
    '<div class="card"><h2>' + esc(dict.writeReview) + '</h2><label class="muted" style="font-weight:800">' + esc(dict.yourRating) + "</label>" +
    '<div class="star-input" id="starInput">' + [1,2,3,4,5].map(function(n){
      return '<button type="button" data-star="' + n + '" class="' + (n<=reviewRating?"on":"") + '">★</button>';
    }).join("") + "</div>" +
    '<form id="reviewForm" data-course="' + course.id + '"><div class="field"><label>' + esc(dict.comment) +
    '</label><textarea name="comment" rows="4" required></textarea></div>' +
    '<button class="btn btn-primary btn-small" style="margin-top:14px" type="submit">' + esc(dict.publishReview) + "</button></form>" +
    "</div></div></section>";
}

function viewLearn(courseId, lessonIndex){
  const dict = t();
  const course = courseById(courseId);
  if(!course) return viewCatalog();
  const lessons = flatLessons(course);
  const idx = Math.min(Math.max(0, lessonIndex||0), lessons.length-1);
  const lesson = lessons[idx];
  const prog = progressOf(course);
  const done = prog.doneSet.has(idx);
  const side = course.modules.map(function(mod, mi){
    const rows = lessons.filter(function(l){ return l.moduleIndex===mi; }).map(function(l){
      const isDone = prog.doneSet.has(l.index);
      return '<button class="lesson-btn ' + (l.index===idx?"active":"") + '" data-learn-lesson="' + course.id + ":" + l.index + '">' +
        "<span>" + (isDone?"✓":"▸") + "</span><span>" + esc(lessonTitle(l)) + "</span></button>";
    }).join("");
    return '<h4 style="margin:18px 8px 8px">' + esc(isAr()&&mod.titleAr?mod.titleAr:mod.title) + "</h4>" + rows;
  }).join("");
  const bodyAr = "في هذا الدرس التجريبي ستطبق الفكرة بمثال قصير وتمرين موجه وتأمل سريع. دون فكرة واحدة يمكنك استخدامها هذا الأسبوع، ثم أكمل الدرس لكسب النقاط والحفاظ على سلسلة أيامك.";
  const bodyEn = "In this demo lesson you will practise the idea with a short example, a guided exercise and a quick reflection. Note one idea you can use this week, then complete the lesson to earn points and keep your streak alive.";
  return '<button class="btn btn-ghost btn-small" data-course="' + course.id + '">← ' + esc(dict.backToCourse) + "</button>" +
  '<div class="section-head" style="margin-top:18px"><div><h2>' + esc(courseTitle(course)) + "</h2><p>" +
    esc(dict.learn) + " · " + esc(dict.lesson) + " " + (idx+1) + " " + esc(dict.of) + " " + lessons.length + "</p></div>" +
    '<span class="pill">' + prog.percent + "% · " + prog.done + "/" + prog.total + "</span></div>" +
  '<div class="progress" style="margin-bottom:22px"><i style="width:' + prog.percent + '%"></i></div>' +
  '<div class="learn-layout"><aside class="card learn-side">' + side + "</aside>" +
  "<div>" +
    '<div class="video-stage" style="background:' + esc(course.gradient) + '"><div><div class="play">▶</div><h2>' +
      esc(lessonTitle(lesson)) + '</h2><p style="position:relative;z-index:1">' + esc(lesson.moduleTitle) + " · " +
      esc(dict.lessonTypes[lesson.type]||lesson.type) + " · " + lesson.minutes + " " + esc(dict.minutes) + "</p></div></div>" +
    '<div class="card" style="margin-top:20px"><h3>' + esc(dict.keyIdea) + '</h3><p class="lesson-content">' +
      esc(isAr()?bodyAr:bodyEn) + '</p><h3>' + esc(dict.practice) + '</h3><p class="lesson-content">' + esc(dict.watchNote) + "</p>" +
      '<div class="row wrap" style="margin-top:20px">' +
        '<button class="btn btn-ghost" data-learn-lesson="' + course.id + ":" + Math.max(0,idx-1) + '"' + (idx===0?" disabled":"") + ">← " + esc(dict.prevLesson) + "</button>" +
        (done
          ? '<span class="pill">✓ ' + esc(dict.completed) + "</span>"
          : '<button class="btn btn-primary" data-complete="' + course.id + ":" + idx + '">✓ ' + esc(dict.markComplete) + " · +20 " + esc(dict.points) + "</button>") +
        '<span class="spacer"></span>' +
        (idx < lessons.length-1
          ? '<button class="btn btn-teal" data-learn-lesson="' + course.id + ":" + (idx+1) + '">' + esc(dict.nextLesson) + " →</button>"
          : '<button class="btn btn-teal" data-quiz="' + course.id + '">◎ ' + esc(dict.takeQuiz) + "</button>") +
      "</div></div></div></div>";
}

function viewQuiz(courseId){
  const dict = t();
  const course = courseById(courseId);
  if(!course) return viewCatalog();
  if(!quizState || quizState.courseId !== course.id){
    quizState = {courseId:course.id, answers:{}, submitted:false, score:0};
  }
  const questions = QUIZ.map(function(q, qi){
    const options = (isAr()?q.optionsAr:q.options).map(function(option, oi){
      let cls = "";
      if(quizState.submitted){
        if(oi===q.correct) cls = "correct";
        else if(quizState.answers[qi]===oi) cls = "wrong";
      } else if(quizState.answers[qi]===oi) cls = "selected";
      return '<button class="quiz-option ' + cls + '" data-answer="' + qi + ":" + oi + '"' +
        (quizState.submitted?" disabled":"") + "><span class=\"rank\">" + "ABCD".charAt(oi) + "</span><span>" + esc(option) + "</span></button>";
    }).join("");
    return '<div class="card" style="margin-bottom:16px"><div class="pill">' + esc(dict.question) + " " + (qi+1) +
      " " + esc(dict.of) + " " + QUIZ.length + "</div><h3 style=\"margin-top:14px\">" +
      esc(isAr()?q.promptAr:q.prompt) + "</h3>" + options +
      (quizState.submitted
        ? '<p class="muted"><b style="color:var(--teal)">' + esc(dict.correctAnswer) + ":</b> " +
          esc(isAr()?q.explanationAr:q.explanation) + "</p>" : "") +
      "</div>";
  }).join("");
  const passed = quizState.score >= 60;
  return '<button class="btn btn-ghost btn-small" data-course="' + course.id + '">← ' + esc(dict.backCourse) + "</button>" +
  '<div class="section-head" style="margin-top:18px"><div><h2>' + esc(dict.quiz) + " · " + esc(courseTitle(course)) +
    "</h2><p>" + esc(dict.quizSub) + "</p></div></div>" +
  (quizState.submitted
    ? '<div class="card score-hero"><div class="muted" style="font-weight:850">' + esc(dict.yourScore) +
      '</div><div class="score">' + quizState.score + '%</div><h3>' + (passed?"🎉 ":"💪 ") +
      esc(passed?dict.passed:dict.notPassed) + '</h3><div class="row wrap" style="justify-content:center">' +
      '<button class="btn btn-ghost" id="retakeQuiz">' + esc(dict.retake) + "</button>" +
      '<button class="btn btn-primary" data-course="' + course.id + '">' + esc(dict.backCourse) + "</button></div></div>"
    : "") +
  '<div style="margin-top:20px">' + questions + "</div>" +
  (quizState.submitted ? "" :
    '<button class="btn btn-primary" id="submitQuiz" style="width:100%">' + esc(dict.submitQuiz) + "</button>");
}

function emptyState(icon, title, sub, actionHtml){
  return '<div class="card empty"><span class="ic">' + icon + "</span><h3>" + esc(title) +
    '</h3><p class="muted">' + esc(sub) + "</p>" + (actionHtml||"") + "</div>";
}
function gate(message){
  const dict = t();
  return emptyState("🔐", dict.signIn, message,
    '<button class="btn btn-primary" id="gateLogin">' + esc(dict.startDemo) + "</button>");
}

function viewMyLearning(){
  const dict = t();
  if(!currentUser()) return gate(dict.signInFirst);
  const enrolled = myEnrollments();
  const wish = (state.wishlist[currentUser().email]||[]).map(courseById).filter(Boolean);
  const certs = state.certificates.filter(function(c){ return c.email===currentUser().email; });
  const subs = state.submissions.filter(function(s){ return s.email===currentUser().email; });
  return '<div class="section-head"><div><h2>' + esc(dict.myLearningTitle) + "</h2><p>" + esc(dict.myLearningSub) + "</p></div>" +
    '<button class="btn btn-primary" data-nav="catalog">' + esc(dict.browse) + "</button></div>" +
    (enrolled.length
      ? '<div class="grid">' + enrolled.map(courseCard).join("") + "</div>"
      : emptyState("🎓", dict.noEnroll, dict.noEnrollSub,
          '<button class="btn btn-primary" data-nav="catalog">' + esc(dict.browse) + "</button>")) +
    '<section class="section"><div class="section-head"><div><h2>♥ ' + esc(dict.wishlistTitle) + "</h2></div></div>" +
      (wish.length ? '<div class="grid">' + wish.map(courseCard).join("") + "</div>"
                   : '<p class="muted">' + esc(dict.noResultsSub) + "</p>") + "</section>" +
    '<section class="section"><div class="grid-2">' +
      '<div class="card"><h2>🎓 ' + esc(dict.certsTitle) + "</h2>" +
        (certs.length ? certs.map(function(c){
          const course = courseById(c.courseId);
          return '<div class="notify-item"><span class="avatar">★</span><div class="grow" style="flex:1"><b>' +
            esc(course?courseTitle(course):"") + '</b><div class="muted">' + esc(c.code) + " · " + esc(c.date) +
            '</div></div><button class="btn btn-teal btn-small" data-cert="' + esc(c.code) + '">' + esc(dict.viewCert) + "</button></div>";
        }).join("") : '<p class="muted">' + esc(dict.completeAll) + "</p>") + "</div>" +
      '<div class="card"><h2>✎ ' + esc(dict.submissionsTitle) + "</h2>" +
        (subs.length ? subs.map(function(s){
          const course = courseById(s.courseId);
          return '<div class="notify-item"><span class="avatar">✓</span><div><b>' + esc(s.title) +
            '</b><div class="muted">' + esc(course?courseTitle(course):"") + " · " + esc(s.date) + "</div></div></div>";
        }).join("") : '<p class="muted">' + esc(dict.noSubs) + "</p>") + "</div>" +
    "</div></section>";
}

function viewDashboard(){
  const dict = t();
  if(!currentUser()) return gate(dict.signInFirst);
  const user = currentUser();
  const enrolled = myEnrollments();
  const completed = enrolled.filter(function(c){ return progressOf(c).percent===100; }).length;
  const avg = enrolled.length ? Math.round(enrolled.reduce(function(s,c){return s+progressOf(c).percent;},0)/enrolled.length) : 0;
  const points = myPoints();
  const level = 1 + Math.floor(points/200);
  const toNext = 200 - (points % 200);
  const badges = BADGES.map(function(badge){
    const earned = myBadges().includes(badge.code);
    const info = dict.badgeInfo[badge.code];
    return '<div class="badge-tile ' + (earned?"":"locked") + '"><span class="ic">' + badge.icon + "</span><b>" +
      esc(info[0]) + "</b><small>" + esc(info[1]) + "</small><small>" + esc(earned?dict.earned:dict.locked) + "</small></div>";
  }).join("");
  const activity = (state.activity[user.email]||[]).slice(0,8);
  const attempts = state.quizAttempts.filter(function(a){ return a.email===user.email; }).slice(-6).reverse();
  return '<div class="section-head"><div><h2>' + esc(dict.dashboardTitle) + "</h2><p>" + esc(dict.dashboardSub) +
    "</p></div><span class=\"pill\">" + esc(displayName(user)) + " · " + esc(dict.roleNames[user.role]) + "</span></div>" +
  '<div class="stats-grid">' +
    '<div class="card stat"><span class="ic">★</span><b>' + points + "</b><span>" + esc(dict.points) + " · " + esc(dict.levelLabel) + " " + level + "</span></div>" +
    '<div class="card stat"><span class="ic">🔥</span><b>' + myStreak() + "</b><span>" + esc(dict.streak) + "</span></div>" +
    '<div class="card stat"><span class="ic">🎓</span><b>' + enrolled.length + "</b><span>" + esc(dict.enrolledCourses) + "</span></div>" +
    '<div class="card stat"><span class="ic">◎</span><b>' + avg + '%</b><span>' + esc(dict.avgProgress) + " · " + completed + " " + esc(dict.completedCourses) + "</span></div>" +
  "</div>" +
  '<div class="card" style="margin-bottom:22px"><div class="row" style="justify-content:space-between;font-weight:850"><span>' +
    esc(dict.levelLabel) + " " + level + "</span><span>" + toNext + " " + esc(dict.toNext) + '</span></div>' +
    '<div class="progress" style="margin-top:10px"><i style="width:' + ((points%200)/2) + '%"></i></div></div>' +
  '<section><div class="section-head"><div><h2>' + esc(dict.myBadges) + "</h2></div></div>" +
    '<div class="badge-grid">' + badges + "</div></section>" +
  '<section class="section"><div class="grid-2">' +
    '<div class="card"><h2>' + esc(dict.recentActivity) + "</h2>" +
      (activity.length ? activity.map(function(a){
        return '<div class="notify-item"><span class="avatar">✦</span><div style="flex:1"><b>' +
          esc(isAr()&&a.textAr?a.textAr:a.text) + '</b></div>' +
          (a.points ? '<span class="pill">+' + a.points + "</span>" : "") + "</div>";
      }).join("") : '<p class="muted">' + esc(dict.noActivity) + "</p>") + "</div>" +
    '<div class="card"><h2>' + esc(dict.quizHistory) + "</h2>" +
      (attempts.length ? attempts.map(function(a){
        const course = courseById(a.courseId);
        return '<div class="notify-item"><span class="avatar">◎</span><div style="flex:1"><b>' +
          esc(course?courseTitle(course):"") + '</b><div class="muted">' + esc(a.date) + '</div></div><span class="pill">' +
          a.score + "% · " + esc(a.passed?dict.passed:dict.notPassed) + "</span></div>";
      }).join("") : '<p class="muted">' + esc(dict.noQuiz) + "</p>") +
      '<h3 style="margin-top:24px">' + esc(dict.myLearningTitle) + "</h3>" +
      enrolled.map(function(c){
        const p = progressOf(c);
        return '<div style="margin-bottom:13px"><div class="row" style="justify-content:space-between"><b>' +
          esc(courseTitle(c)) + "</b><span>" + p.percent + '%</span></div><div class="progress" style="margin-top:6px"><i style="width:' + p.percent + '%"></i></div></div>';
      }).join("") +
    "</div></div></section>" +
  '<div class="row wrap" style="margin-top:26px"><button class="btn btn-ghost btn-small" id="resetDemo">' + esc(dict.resetDemo) + "</button></div>";
}

function viewInstructor(){
  const dict = t();
  const user = currentUser();
  if(!user || (user.role!=="instructor" && user.role!=="admin")) return gate(dict.instructorOnly);
  const mine = allCourses().filter(function(c){
    return user.role==="admin" || c.instructor===user.name || c.ownerEmail===user.email;
  });
  const students = mine.reduce(function(s,c){ return s+(c.enrollments||0); },0);
  const revenue = mine.reduce(function(s,c){ return s+(c.enrollments||0)*c.price; },0);
  const avgRating = mine.length ? (mine.reduce(function(s,c){return s+(c.rating||0);},0)/mine.length).toFixed(1) : "0";
  const subs = state.submissions.slice(-8).reverse();
  const catOptions = CATEGORIES.map(function(c){
    return '<option value="' + esc(c.name) + '">' + esc(categoryName(c)) + "</option>";
  }).join("");
  const levelOptions = ["Beginner","Intermediate","Advanced","All levels"].map(function(level){
    return '<option value="' + esc(level) + '">' + esc(dict.levels[level]) + "</option>";
  }).join("");
  return '<div class="section-head"><div><h2>' + esc(dict.instructorTitle) + "</h2><p>" + esc(dict.instructorSub) + "</p></div>" +
    '<span class="pill">' + esc(dict.demoFigures) + "</span></div>" +
  '<div class="stats-grid">' +
    '<div class="card stat"><span class="ic">▦</span><b>' + mine.length + "</b><span>" + esc(dict.myCourses) + "</span></div>" +
    '<div class="card stat"><span class="ic">◎</span><b>' + students + "</b><span>" + esc(dict.totalStudents) + "</span></div>" +
    '<div class="card stat"><span class="ic">◆</span><b>' + revenue.toLocaleString() + "</b><span>" + esc(dict.demoRevenue) + " (" + esc(dict.sar) + ")</span></div>" +
    '<div class="card stat"><span class="ic">★</span><b>' + avgRating + "</b><span>" + esc(dict.avgRating) + "</span></div></div>" +
  '<div class="grid-2"><div class="card"><h2>' + esc(dict.createCourse) + "</h2>" +
    '<form id="createCourseForm"><div class="form-grid">' +
      '<div class="field"><label>' + esc(dict.courseTitle) + '</label><input name="title" required minlength="4"></div>' +
      '<div class="field"><label>' + esc(dict.courseTitleAr) + '</label><input name="titleAr"></div>' +
      '<div class="field full"><label>' + esc(dict.subtitle) + '</label><input name="subtitle" required></div>' +
      '<div class="field full"><label>' + esc(dict.description) + '</label><textarea name="description" rows="3"></textarea></div>' +
      '<div class="field"><label>' + esc(dict.category) + '</label><select name="category">' + catOptions + "</select></div>" +
      '<div class="field"><label>' + esc(dict.level) + '</label><select name="level">' + levelOptions + "</select></div>" +
      '<div class="field"><label>' + esc(dict.price) + '</label><input name="price" type="number" min="0" value="99"></div>' +
      '<div class="field"><label>' + esc(dict.hoursLabel) + '</label><input name="hours" type="number" min="1" value="6"></div>' +
      '<div class="field"><label>' + esc(dict.firstModule) + '</label><input name="firstModule" value="Getting started"></div>' +
      '<div class="field"><label>' + esc(dict.firstLesson) + '</label><input name="firstLesson" required></div>' +
    '</div><button class="btn btn-primary" style="margin-top:16px" type="submit">✦ ' + esc(dict.publish) + "</button></form></div>" +
    '<div><div class="card"><h2>' + esc(dict.myCourses) + "</h2>" +
      mine.map(function(c){
        return '<div class="notify-item"><span class="avatar" style="background:' + esc(c.gradient) + '">' + esc(c.icon||"◈") +
          '</span><div style="flex:1"><b>' + esc(courseTitle(c)) + '</b><div class="muted">' + (c.enrollments||0) + " " +
          esc(dict.students) + " · ★ " + (c.rating||0) + '</div></div><button class="btn btn-ghost btn-small" data-course="' +
          c.id + '">' + esc(dict.details) + "</button></div>";
      }).join("") + "</div>" +
    '<div class="card" style="margin-top:20px"><h2>' + esc(dict.recentSubs) + "</h2>" +
      (subs.length ? subs.map(function(s){
        const course = courseById(s.courseId);
        return '<div class="notify-item"><span class="avatar">✎</span><div><b>' + esc(s.title) +
          '</b><div class="muted">' + esc(s.name||"") + " · " + esc(course?courseTitle(course):"") + " · " + esc(s.date) + "</div></div></div>";
      }).join("") : '<p class="muted">' + esc(dict.noSubs) + "</p>") + "</div></div></div>";
}

function barChart(rows){
  const max = Math.max.apply(null, rows.map(function(r){ return r.value; }).concat([1]));
  return '<div class="chart">' + rows.map(function(r){
    return '<div class="bar-row"><span>' + esc(r.label) + '</span><div class="bar"><i style="width:' +
      Math.round(r.value*100/max) + '%"></i></div><b>' + esc(r.display != null ? r.display : r.value) + "</b></div>";
  }).join("") + "</div>";
}

function viewAdmin(){
  const dict = t();
  const user = currentUser();
  if(!user || user.role!=="admin") return gate(dict.adminOnly);
  const courses = allCourses();
  const totalEnroll = courses.reduce(function(s,c){ return s+(c.enrollments||0); },0);
  const revenue = courses.reduce(function(s,c){ return s+(c.enrollments||0)*c.price; },0);
  const byCat = CATEGORIES.map(function(cat){
    const value = courses.filter(function(c){ return c.category===cat.name; })
      .reduce(function(s,c){ return s+(c.enrollments||0); },0);
    return {label:categoryName(cat), value:value};
  }).sort(function(a,b){ return b.value-a.value; });
  const monthsAr = ["قبل ٥ أشهر","قبل ٤ أشهر","قبل ٣ أشهر","قبل شهرين","الشهر الماضي","هذا الشهر"];
  const monthsEn = ["5 months ago","4 months ago","3 months ago","2 months ago","Last month","This month"];
  const monthlyValues = [42,58,51,76,94,118];
  const monthly = monthlyValues.map(function(value,i){
    return {label:(isAr()?monthsAr:monthsEn)[i], value:value};
  });
  const top = courses.slice().sort(function(a,b){ return (b.enrollments||0)-(a.enrollments||0); }).slice(0,5);
  const levels = ["Beginner","Intermediate","Advanced","All levels"].map(function(level){
    return {label:dict.levels[level], value:courses.filter(function(c){ return c.level===level; }).length};
  });
  return '<div class="section-head"><div><h2>' + esc(dict.adminTitle) + "</h2><p>" + esc(dict.adminSub) + "</p></div>" +
    '<span class="pill">ⓘ ' + esc(dict.demoFigures) + "</span></div>" +
  '<div class="stats-grid">' +
    '<div class="card stat"><span class="ic">◎</span><b>' + allUsers().length + "</b><span>" + esc(dict.totalUsers) + "</span></div>" +
    '<div class="card stat"><span class="ic">▦</span><b>' + courses.length + "</b><span>" + esc(dict.totalCourses) + "</span></div>" +
    '<div class="card stat"><span class="ic">➤</span><b>' + totalEnroll + "</b><span>" + esc(dict.totalEnroll) + "</span></div>" +
    '<div class="card stat"><span class="ic">◆</span><b>' + revenue.toLocaleString() + "</b><span>" + esc(dict.demoRevenue) + " (" + esc(dict.sar) + ")</span></div>" +
    '<div class="card stat"><span class="ic">✓</span><b>63%</b><span>' + esc(dict.completionRate) + "</span></div>" +
    '<div class="card stat"><span class="ic">🎓</span><b>' + (state.certificates.length+17) + "</b><span>" + esc(dict.certificatesIssued) + "</span></div>" +
    '<div class="card stat"><span class="ic">★</span><b>' + (SEED_REVIEWS.length+state.reviews.length) + "</b><span>" + esc(dict.totalReviews) + "</span></div>" +
    '<div class="card stat"><span class="ic">◈</span><b>' + courses.reduce(function(s,c){return s+flatLessons(c).length;},0) + "</b><span>" + esc(dict.statLessons) + "</span></div></div>" +
  '<div class="grid-2">' +
    '<div class="card"><h2>' + esc(dict.byCategory) + "</h2>" + barChart(byCat) + "</div>" +
    '<div class="card"><h2>' + esc(dict.monthly) + "</h2>" + barChart(monthly) + "</div>" +
    '<div class="card"><h2>' + esc(dict.topCourses) + '</h2><table class="table"><thead><tr><th>' + esc(dict.course) +
      "</th><th>" + esc(dict.totalEnroll) + "</th><th>★</th><th>" + esc(dict.price) + "</th></tr></thead><tbody>" +
      top.map(function(c){
        return "<tr><td><b>" + esc(courseTitle(c)) + "</b></td><td>" + (c.enrollments||0) + "</td><td>" +
          (c.rating||0) + "</td><td>" + c.price + " " + esc(dict.sar) + "</td></tr>";
      }).join("") + "</tbody></table></div>" +
    '<div class="card"><h2>' + esc(dict.levelMix) + "</h2>" + barChart(levels) +
      '<p class="muted" style="margin-top:18px">' + esc(dict.demoFigures) + " " + esc(dict.builtBy) + " " + CREDIT + ".</p></div>" +
  "</div>";
}

function viewLeaderboard(){
  const dict = t();
  const rows = allUsers().filter(function(u){ return u.role==="student"; }).map(function(u){
    return {user:u, points:(state.points[u.email]!=null?state.points[u.email]:(u.points||0)),
            streak:(state.streak[u.email]!=null?state.streak[u.email]:(u.streak||0))};
  }).sort(function(a,b){ return b.points-a.points; });
  return '<div class="section-head"><div><h2>♛ ' + esc(dict.leaderboardTitle) + "</h2><p>" + esc(dict.leaderboardSub) + "</p></div></div>" +
  '<div class="card">' + rows.map(function(row,i){
    return '<div class="leader-row"><span class="rank ' + (i<3?"top":"") + '">' + (i+1) + '</span>' +
      '<span class="avatar">' + esc(displayName(row.user).charAt(0)) + "</span>" +
      '<div style="flex:1"><b>' + esc(displayName(row.user)) + '</b><div class="muted">🔥 ' + row.streak + " " + esc(dict.streak) +
      '</div></div><span class="pill">★ ' + row.points + " " + esc(dict.points) + "</span></div>";
  }).join("") + "</div>";
}

/* ------------------------------------------------------------ modals */
function openModal(html, wide){
  document.getElementById("modalRoot").innerHTML =
    '<div class="modal-back" id="modalBack"><div class="modal ' + (wide?"wide":"") + '" role="dialog" aria-modal="true">' + html + "</div></div>";
  document.getElementById("modalBack").addEventListener("click", function(event){
    if(event.target.id === "modalBack") closeModal();
  });
}
function closeModal(){ document.getElementById("modalRoot").innerHTML = ""; }
function modalHead(title, sub){
  return '<div class="modal-head"><div><h2>' + esc(title) + "</h2>" +
    (sub ? '<p class="muted" style="margin:6px 0 0">' + esc(sub) + "</p>" : "") +
    '</div><button class="close" id="closeModal" aria-label="' + esc(t().close) + '">✕</button></div>';
}

function openLogin(){
  const dict = t();
  const user = currentUser();
  if(user){
    openModal(modalHead(displayName(user), dict.roleNames[user.role] + " · " + user.email) +
      '<div class="stats-grid" style="grid-template-columns:1fr 1fr">' +
      '<div class="card stat"><b>' + myPoints() + "</b><span>" + esc(dict.points) + "</span></div>" +
      '<div class="card stat"><b>' + myStreak() + "</b><span>" + esc(dict.streak) + "</span></div></div>" +
      '<button class="btn btn-primary" id="signOutBtn" style="width:100%">' + esc(dict.signOut) + "</button>" +
      '<p class="muted" style="text-align:center">' + esc(dict.builtBy) + " " + CREDIT + "</p>");
    document.getElementById("signOutBtn").onclick = function(){
      state.userEmail = null; save(); closeModal(); toast(dict.signedOut); render();
    };
  } else {
    const demos = [
      ["student@demo.local","🎓",dict.demoStudent,"student@demo.local / student123"],
      ["instructor@demo.local","✦",dict.demoInstructor,"instructor@demo.local / instructor123"],
      ["admin@demo.local","♛",dict.demoAdmin,"admin@demo.local / admin123"]
    ].map(function(row){
      return '<button class="demo-account" data-demo="' + row[0] + '"><span class="avatar">' + row[1] +
        "</span><span style=\"flex:1\"><b>" + esc(row[2]) + "</b><small>" + esc(row[3]) + "</small></span>" +
        '<span class="pill">' + esc(dict.oneClick) + "</span></button>";
    }).join("");
    openModal(modalHead(dict.loginTitle, dict.loginSub) +
      '<div class="demo-accounts">' + demos + "</div>" +
      "<h3>" + esc(dict.orRegister) + "</h3>" +
      '<form id="registerForm"><div class="form-grid">' +
        '<div class="field"><label>' + esc(dict.fullName) + '</label><input name="name" required></div>' +
        '<div class="field"><label>' + esc(dict.email) + '</label><input name="email" type="email" required></div>' +
        '<div class="field"><label>' + esc(dict.password) + '</label><input name="password" type="password" required minlength="6"></div>' +
        '<div class="field"><label>' + esc(dict.role) + '</label><select name="role">' +
          '<option value="student">' + esc(dict.roleNames.student) + '</option>' +
          '<option value="instructor">' + esc(dict.roleNames.instructor) + "</option></select></div>" +
      '</div><button class="btn btn-primary" style="width:100%;margin-top:16px" type="submit">' + esc(dict.register) + "</button></form>");
    document.querySelectorAll("[data-demo]").forEach(function(btn){
      btn.onclick = function(){ signInAs(btn.getAttribute("data-demo")); };
    });
    document.getElementById("registerForm").onsubmit = function(event){
      event.preventDefault();
      const data = new FormData(event.target);
      const email = String(data.get("email")||"").trim().toLowerCase();
      const name = String(data.get("name")||"").trim();
      if(!name || !email){ toast(dict.fillAll); return; }
      if(allUsers().some(function(u){ return u.email===email; })){ toast(dict.emailTaken); return; }
      state.customUsers.push({name:name,email:email,role:String(data.get("role")),points:0,streak:0});
      state.points[email] = 0; state.streak[email] = 1;
      state.enrollments[email] = []; state.progress[email] = {}; state.wishlist[email] = [];
      state.badges[email] = []; state.activity[email] = [];
      notifyUser(email,"Welcome to E Learning Platform","مرحبا بك في منصة التعلم الإلكتروني",
        "Explore the catalog and enrol in your first course.","تصفح الكتالوج وسجل في أول دورة.");
      save();
      signInAs(email);
      toast(dict.accountCreated);
    };
  }
  const close = document.getElementById("closeModal");
  if(close) close.onclick = closeModal;
}

function signInAs(email){
  state.userEmail = email;
  if(state.points[email] == null){
    const user = allUsers().find(function(u){ return u.email===email; });
    state.points[email] = user ? (user.points||0) : 0;
    state.streak[email] = user ? (user.streak||0) : 0;
  }
  save(); closeModal();
  toast(t().welcomeBack + "، " + displayName(currentUser()));
  render();
}

function openNotifications(){
  const dict = t();
  if(!requireLogin()) return;
  const user = currentUser();
  const notes = state.notifications[user.email] || [];
  openModal(modalHead("🔔 " + dict.notifications, displayName(user)) +
    (notes.length ? notes.map(function(n){
      return '<div class="notify-item ' + (n.read?"":"unread") + '"><span class="avatar">✦</span><div><b>' +
        esc(isAr()&&n.titleAr?n.titleAr:n.title) + '</b><div class="muted">' +
        esc(isAr()&&n.bodyAr?n.bodyAr:n.body) + "</div></div></div>";
    }).join("") : '<p class="muted">' + esc(dict.noNotifications) + "</p>") +
    '<button class="btn btn-primary" id="markRead" style="width:100%;margin-top:18px">' + esc(dict.markRead) + "</button>");
  document.getElementById("closeModal").onclick = closeModal;
  document.getElementById("markRead").onclick = function(){
    notes.forEach(function(n){ n.read = true; });
    save(); closeModal(); renderChrome();
  };
}

function openCertificate(code){
  const dict = t();
  const cert = state.certificates.find(function(c){ return c.code===code; });
  if(!cert) return;
  const course = courseById(cert.courseId);
  openModal(modalHead("🎓 " + dict.certTitle, dict.certReady) +
    '<div class="cert"><div class="seal">★</div><h2>' + esc(dict.certTitle) + "</h2>" +
    "<p>" + esc(dict.certifies) + '</p><div class="name">' + esc(cert.name) + "</div>" +
    "<p>" + esc(dict.completedCourse) + '</p><div class="course-name">' + esc(course?courseTitle(course):"") + "</div>" +
    '<p class="meta">' + esc(dict.certCode) + ": " + esc(cert.code) + "<br>" + esc(dict.issued) + ": " + esc(cert.date) + "</p>" +
    '<p class="meta"><b>' + esc(dict.brand) + "<br>" + esc(dict.builtBy) + " " + CREDIT + "<br>" + CREDIT_AR + "</b></p></div>" +
    '<div class="row wrap no-print" style="justify-content:center;margin-top:20px">' +
    '<button class="btn btn-primary" onclick="window.print()">⎙ ' + esc(dict.printCert) + "</button></div>", true);
  document.getElementById("closeModal").onclick = closeModal;
}

/* ------------------------------------------------------------ actions */
function enroll(courseId){
  if(!requireLogin()) return;
  const user = currentUser();
  const course = courseById(courseId);
  if(!state.enrollments[user.email]) state.enrollments[user.email] = [];
  if(!state.enrollments[user.email].includes(course.id)){
    state.enrollments[user.email].push(course.id);
    course.enrollments = (course.enrollments||0) + 1;
    award(10, "Enrolled in " + course.title, "سجلت في " + (course.titleAr||course.title));
    grantBadge("first-steps");
    notifyUser(user.email,"Enrollment confirmed","تم تأكيد التسجيل",
      "You are enrolled in " + course.title + ". Start with the first lesson.",
      "سجلت في " + (course.titleAr||course.title) + ". ابدأ بالدرس الأول.");
    save();
    toast(t().enrolledToast);
  }
  view = {name:"learn", courseId:course.id, lesson:0};
  render();
}

function toggleWish(courseId){
  if(!requireLogin()) return;
  const user = currentUser();
  if(!state.wishlist[user.email]) state.wishlist[user.email] = [];
  const list = state.wishlist[user.email];
  const at = list.indexOf(Number(courseId));
  if(at >= 0){ list.splice(at,1); toast(t().removedWish); }
  else { list.push(Number(courseId)); toast(t().addedWish); }
  save(); render();
}

function completeLesson(courseId, lessonIndex){
  if(!requireLogin()) return;
  const user = currentUser();
  const course = courseById(courseId);
  if(!isEnrolled(courseId) && lessonIndex !== 0){ enroll(courseId); return; }
  if(!state.progress[user.email]) state.progress[user.email] = {};
  if(!state.progress[user.email][courseId]) state.progress[user.email][courseId] = [];
  const list = state.progress[user.email][courseId];
  if(list.includes(lessonIndex)){ toast(t().alreadyDone); return; }
  list.push(lessonIndex);
  const lesson = flatLessons(course)[lessonIndex];
  award(20, "Completed lesson: " + lesson.title, "أكملت درسا: " + (lesson.titleAr||lesson.title));
  const totalDone = Object.values(state.progress[user.email])
    .reduce(function(s,arr){ return s+arr.length; },0);
  if(totalDone >= 3) grantBadge("scholar");
  if(progressOf(course).percent === 100){
    notifyUser(user.email,"Course complete","اكتملت الدورة",
      "You finished every lesson. Your certificate is ready to claim.",
      "أنهيت كل الدروس. شهادتك جاهزة للطلب.");
  }
  save();
  toast("✓ " + t().lessonDoneToast + " (+20)");
  render();
}

function claimCertificate(courseId){
  if(!requireLogin()) return;
  const user = currentUser();
  const course = courseById(courseId);
  if(progressOf(course).percent < 100){ toast(t().completeAll); return; }
  let cert = state.certificates.find(function(c){ return c.email===user.email && c.courseId===course.id; });
  if(!cert){
    cert = {
      email:user.email, name:user.name, courseId:course.id,
      code:"CERT-" + Math.random().toString(16).slice(2,10).toUpperCase(),
      date:new Date().toISOString().slice(0,10)
    };
    state.certificates.push(cert);
    award(100, "Certificate for " + course.title, "شهادة " + (course.titleAr||course.title));
    grantBadge("graduate");
    notifyUser(user.email,"Certificate issued","صدرت الشهادة",
      "Your certificate for " + course.title + " is ready.",
      "شهادتك في " + (course.titleAr||course.title) + " جاهزة.");
    save();
  }
  render();
  openCertificate(cert.code);
}

function submitQuiz(){
  if(!requireLogin()) return;
  const dict = t();
  if(Object.keys(quizState.answers).length < QUIZ.length){ toast(dict.answerAll); return; }
  const correct = QUIZ.filter(function(q,i){ return quizState.answers[i]===q.correct; }).length;
  quizState.score = Math.round(correct*100/QUIZ.length);
  quizState.submitted = true;
  const passed = quizState.score >= 60;
  const course = courseById(quizState.courseId);
  const alreadyPassed = state.quizAttempts.some(function(a){
    return a.email===currentUser().email && a.courseId===course.id && a.passed;
  });
  state.quizAttempts.push({email:currentUser().email,courseId:course.id,score:quizState.score,
    passed:passed,date:new Date().toISOString().slice(0,10)});
  if(passed && !alreadyPassed){
    award(50, "Passed quiz: " + course.title, "اجتزت اختبار " + (course.titleAr||course.title));
    grantBadge("quiz-master");
  }
  save(); render();
}

/* ------------------------------------------------------------ render */
function render(){
  renderChrome();
  const app = document.getElementById("app");
  let html = "";
  if(view.name==="home") html = viewHome();
  else if(view.name==="catalog") html = viewCatalog();
  else if(view.name==="course") html = viewCourse(view.courseId);
  else if(view.name==="learn") html = viewLearn(view.courseId, view.lesson);
  else if(view.name==="quiz") html = viewQuiz(view.courseId);
  else if(view.name==="myLearning") html = viewMyLearning();
  else if(view.name==="dashboard") html = viewDashboard();
  else if(view.name==="instructor") html = viewInstructor();
  else if(view.name==="admin") html = viewAdmin();
  else if(view.name==="leaderboard") html = viewLeaderboard();
  else html = viewHome();
  app.innerHTML = html;
  bindView();
  window.scrollTo({top:0, behavior:"smooth"});
}

function bindView(){
  document.querySelectorAll("[data-nav]").forEach(function(el){
    el.onclick = function(event){
      event.preventDefault();
      view = {name:el.getAttribute("data-nav")};
      render();
    };
  });
  document.querySelectorAll("[data-course]").forEach(function(el){
    el.onclick = function(){ view = {name:"course", courseId:Number(el.getAttribute("data-course"))}; render(); };
  });
  document.querySelectorAll("[data-enroll]").forEach(function(el){
    el.onclick = function(){ enroll(Number(el.getAttribute("data-enroll"))); };
  });
  document.querySelectorAll("[data-wish]").forEach(function(el){
    el.onclick = function(){ toggleWish(Number(el.getAttribute("data-wish"))); };
  });
  document.querySelectorAll("[data-learn]").forEach(function(el){
    el.onclick = function(){
      if(!requireLogin()) return;
      view = {name:"learn", courseId:Number(el.getAttribute("data-learn")), lesson:0}; render();
    };
  });
  document.querySelectorAll("[data-learn-lesson]").forEach(function(el){
    el.onclick = function(){
      const parts = el.getAttribute("data-learn-lesson").split(":");
      view = {name:"learn", courseId:Number(parts[0]), lesson:Number(parts[1])}; render();
    };
  });
  document.querySelectorAll("[data-complete]").forEach(function(el){
    el.onclick = function(){
      const parts = el.getAttribute("data-complete").split(":");
      completeLesson(Number(parts[0]), Number(parts[1]));
    };
  });
  document.querySelectorAll("[data-quiz]").forEach(function(el){
    el.onclick = function(){
      if(!requireLogin()) return;
      const courseId = Number(el.getAttribute("data-quiz"));
      if(!isEnrolled(courseId)){ enroll(courseId); return; }
      quizState = null;
      view = {name:"quiz", courseId:courseId}; render();
    };
  });
  document.querySelectorAll("[data-claim]").forEach(function(el){
    el.onclick = function(){ claimCertificate(Number(el.getAttribute("data-claim"))); };
  });
  document.querySelectorAll("[data-cert]").forEach(function(el){
    el.onclick = function(){ openCertificate(el.getAttribute("data-cert")); };
  });
  document.querySelectorAll("[data-cat]").forEach(function(el){
    el.onclick = function(){
      filters.category = el.getAttribute("data-cat");
      view = {name:"catalog"}; render();
    };
  });
  document.querySelectorAll("[data-chip]").forEach(function(el){
    el.onclick = function(){ filters.category = el.getAttribute("data-chip"); render(); };
  });
  document.querySelectorAll("[data-answer]").forEach(function(el){
    el.onclick = function(){
      const parts = el.getAttribute("data-answer").split(":");
      quizState.answers[Number(parts[0])] = Number(parts[1]);
      render();
    };
  });
  document.querySelectorAll("[data-star]").forEach(function(el){
    el.onclick = function(){ reviewRating = Number(el.getAttribute("data-star")); render(); };
  });

  const heroDemo = document.getElementById("heroDemo");
  if(heroDemo) heroDemo.onclick = openLogin;
  const gateLogin = document.getElementById("gateLogin");
  if(gateLogin) gateLogin.onclick = openLogin;
  const resetFilters = document.getElementById("resetFilters");
  if(resetFilters) resetFilters.onclick = function(){
    filters = {q:"",category:"",level:"",sort:"popular",maxPrice:""}; render();
  };
  const search = document.getElementById("fSearch");
  if(search) search.oninput = function(){
    filters.q = search.value;
    const pos = search.selectionStart;
    render();
    const again = document.getElementById("fSearch");
    if(again){ again.focus(); again.setSelectionRange(pos,pos); }
  };
  const level = document.getElementById("fLevel");
  if(level) level.onchange = function(){ filters.level = level.value; render(); };
  const price = document.getElementById("fPrice");
  if(price) price.onchange = function(){ filters.maxPrice = price.value; render(); };
  const sort = document.getElementById("fSort");
  if(sort) sort.onchange = function(){ filters.sort = sort.value; render(); };

  const submitQuizBtn = document.getElementById("submitQuiz");
  if(submitQuizBtn) submitQuizBtn.onclick = submitQuiz;
  const retake = document.getElementById("retakeQuiz");
  if(retake) retake.onclick = function(){ quizState = null; render(); };

  const assignmentForm = document.getElementById("assignmentForm");
  if(assignmentForm) assignmentForm.onsubmit = function(event){
    event.preventDefault();
    if(!requireLogin()) return;
    const courseId = Number(assignmentForm.getAttribute("data-course"));
    if(!isEnrolled(courseId)){ enroll(courseId); return; }
    const data = new FormData(assignmentForm);
    const first = !state.submissions.some(function(s){
      return s.email===currentUser().email && s.courseId===courseId;
    });
    state.submissions.push({
      email:currentUser().email, name:currentUser().name, courseId:courseId,
      title:String(data.get("title")||"").trim(), notes:String(data.get("notes")||"").trim(),
      fileName:String(data.get("fileName")||"").trim(),
      fileSize:Number(data.get("fileSize")||0), date:new Date().toISOString().slice(0,10)
    });
    if(first) award(30,"Submitted an assignment","سلمت واجبا");
    save(); toast("✓ " + t().submitted); render();
  };

  const reviewForm = document.getElementById("reviewForm");
  if(reviewForm) reviewForm.onsubmit = function(event){
    event.preventDefault();
    if(!requireLogin()) return;
    const courseId = Number(reviewForm.getAttribute("data-course"));
    const data = new FormData(reviewForm);
    const existing = state.reviews.find(function(r){
      return r.email===currentUser().email && r.courseId===courseId;
    });
    if(existing){
      existing.rating = reviewRating;
      existing.comment = String(data.get("comment")||"").trim();
    } else {
      state.reviews.push({email:currentUser().email,name:currentUser().name,courseId:courseId,
        rating:reviewRating,comment:String(data.get("comment")||"").trim()});
      award(10,"Wrote a course review","كتبت تقييم دورة");
    }
    save(); toast(t().reviewSaved); render();
  };

  const createForm = document.getElementById("createCourseForm");
  if(createForm) createForm.onsubmit = function(event){
    event.preventDefault();
    const data = new FormData(createForm);
    const cat = CATEGORIES.find(function(c){ return c.name===String(data.get("category")); }) || CATEGORIES[0];
    const gradients = ["linear-gradient(135deg,#6d5df6,#00c2a8)","linear-gradient(135deg,#ec4899,#f59e0b)",
      "linear-gradient(135deg,#0ea5e9,#6d5df6)","linear-gradient(135deg,#00c2a8,#84cc16)"];
    const course = {
      id:Date.now(), title:String(data.get("title")||"").trim(),
      titleAr:String(data.get("titleAr")||"").trim() || String(data.get("title")||"").trim(),
      category:cat.name, level:String(data.get("level")), price:Number(data.get("price")||0),
      hours:Number(data.get("hours")||6), language:"Arabic and English",
      instructor:currentUser().name, ownerEmail:currentUser().email, icon:cat.icon,
      gradient:gradients[state.createdCourses.length % gradients.length],
      enrollments:0, rating:0, reviewCount:0,
      subtitle:String(data.get("subtitle")||"").trim(),
      subtitleAr:String(data.get("subtitle")||"").trim(),
      outcomes:["Build a practical project","Explain the core ideas","Apply the workflow at work"],
      outcomesAr:["ابن مشروعا عمليا","اشرح الأفكار الأساسية","طبق سير العمل"],
      modules:[{title:String(data.get("firstModule")||"Getting started"),
        titleAr:String(data.get("firstModule")||"البداية"),
        lessons:[{title:String(data.get("firstLesson")||"Welcome"),
          titleAr:String(data.get("firstLesson")||"مرحبا"),type:"video",minutes:12},
          {title:"Guided practice",titleAr:"تطبيق موجه",type:"lab",minutes:16},
          {title:"Review and next steps",titleAr:"مراجعة وخطوات تالية",type:"reading",minutes:10}]}]
    };
    state.createdCourses.push(course);
    save(); toast("✦ " + t().courseCreated);
    view = {name:"course", courseId:course.id}; render();
  };

  const resetDemo = document.getElementById("resetDemo");
  if(resetDemo) resetDemo.onclick = function(){
    const lang = state.lang, theme = state.theme;
    state = seedState(); state.lang = lang; state.theme = theme;
    save(); toast(t().resetDone); view = {name:"home"}; render();
  };
}

/* ------------------------------------------------------------ boot */
document.getElementById("langBtn").onclick = function(){
  state.lang = isAr() ? "en" : "ar"; save(); render();
};
document.getElementById("themeBtn").onclick = function(){
  state.theme = state.theme === "dark" ? "light" : "dark"; save(); renderChrome();
};
document.getElementById("userBtn").onclick = openLogin;
document.getElementById("notifyBtn").onclick = openNotifications;
document.addEventListener("keydown", function(event){
  if(event.key === "Escape") closeModal();
});
render();
