/* Ardisce — the paid courses (23 Dec 2026).

   Every free entry on this site was checked against the provider's own page
   before it went in; these are held to the same rule. Each course below was
   opened on the provider's site on 23 Dec 2026 and the title, the level and
   the fact that it is paid come from that page. Nothing here states a price:
   prices move by region and by sale, so the card says "paid" and the reader
   checks the provider's current number.

   How a paid entry differs from a free one:
     paid:true      the course itself costs money (not just the certificate)
     cert:"paid"    so the existing "Type" filter and badge agree with it
     certLabel      says in words what is paid, on the card's own link line
     paidNote       short "how it is paid" text, shown on hover and in Arabic

   The filter (paid only / free only / both) lives in index.html and is read
   by renderCourses in js/app.js; this file only adds the data, the money mark
   and the words. Bump the ?v= in index.html when this changes. */
(function () {
  var paid = [
 {id:300,track:"ai",provider:"COURSERA · DEEPLEARNING.AI",title:"Machine Learning Specialization",desc:"Andrew Ng's three-course specialization from DeepLearning.AI and Stanford: supervised learning, advanced learning algorithms, and unsupervised learning, with hands-on Python labs.",url:"https://www.coursera.org/specializations/machine-learning-introduction",cert:"paid",certLabel:"Paid: a Coursera subscription is needed to enroll and to earn the certificate",language:"en",tags:["Machine Learning","Python","Beginner"],aliases:["ml specialization","andrew ng","تعلم الالة","تخصص تعلم الآلة","اندرو نج"],ar:{title:"تخصص تعلم الآلة",desc:"تخصص من تلات كورسات لأندرو مينج من DeepLearning.AI وجامعة ستانفورد: التعلم المراقب، وخوارزميات التعلم المتقدمة، والتعلم غير المراقب، مع تدريبات عملية ببايثون.",certLabel:"مدفوع: محتاج اشتراك على كورسيرا عشان تسجل وتاخد الشهادة",tags:["تعلم الآلة","بايثون","مبتدئ"],paidNote:"اشتراك كورسيرا"},official:"DeepLearning.AI · Stanford Online",paid:true,paidNote:"Coursera subscription"},
 {id:301,track:"ai",provider:"COURSERA · DEEPLEARNING.AI",title:"Generative AI with Large Language Models",desc:"A three-week course from DeepLearning.AI and AWS on how large language models are trained, fine-tuned and put to work in real applications, with labs at every step.",url:"https://www.coursera.org/learn/generative-ai-with-llms",cert:"paid",certLabel:"Paid: a Coursera subscription is needed to enroll and to earn the certificate",language:"en",tags:["Generative AI","LLMs","Intermediate"],aliases:["llm course","generative ai","ذكاء اصطناعي توليدي","نماذج لغوية"],ar:{title:"الذكاء الاصطناعي التوليدي مع النماذج اللغوية الكبيرة",desc:"كورس من DeepLearning.AI وAWS عن إزاي النماذج اللغوية الكبيرة بتتدرب وبتتظبط وتتستخدم في تطبيقات حقيقية، مع تدريبات عملية في كل خطوة.",certLabel:"مدفوع: محتاج اشتراك على كورسيرا عشان تسجل وتاخد الشهادة",tags:["ذكاء اصطناعي توليدي","نماذج لغوية","متوسط"],paidNote:"اشتراك كورسيرا"},official:"DeepLearning.AI · AWS",paid:true,paidNote:"Coursera subscription"},
 {id:302,track:"ai",provider:"COURSERA · DEEPLEARNING.AI",title:"Deep Learning Specialization",desc:"Five courses on neural networks and deep learning: improving deep networks, structuring machine-learning projects, convolutional networks, and sequence models, all in TensorFlow.",url:"https://www.coursera.org/specializations/deep-learning",cert:"paid",certLabel:"Paid: a Coursera subscription is needed to enroll and to earn the certificate",language:"en",tags:["Deep Learning","Neural Networks","Intermediate"],aliases:["deep learning specialization","tensorflow","تعلم عميق","شبكات عصبية"],ar:{title:"تخصص التعلم العميق",desc:"خمس كورسات عن الشبكات العصبية والتعلم العميق: تحسين الشبكات العميقة، وإدارة مشاريع تعلم الآلة، والشبكات الالتفافية، ونماذج التسلسل، كلها بـTensorFlow.",certLabel:"مدفوع: محتاج اشتراك على كورسيرا عشان تسجل وتاخد الشهادة",tags:["تعلم عميق","شبكات عصبية","متوسط"],paidNote:"اشتراك كورسيرا"},official:"DeepLearning.AI",paid:true,paidNote:"Coursera subscription"},
 {id:303,track:"ai",provider:"UDACITY",title:"AI Programming with Python Nanodegree",desc:"A project-based Nanodegree: Python for AI with NumPy, pandas and Matplotlib, then machine-learning models, neural networks in PyTorch, and an introduction to transformers.",url:"https://www.udacity.com/course/ai-programming-python-nanodegree--nd089",cert:"paid",certLabel:"Paid: a Udacity Nanodegree subscription; the certificate comes with the program",language:"en",tags:["Python","PyTorch","Intermediate"],aliases:["udacity ai","pytorch","nanodegree","برمجة الذكاء الاصطناعي"],ar:{title:"برمجة الذكاء الاصطناعي ببايثون (Nanodegree)",desc:"برنامج Nanodegree قايم على مشاريع: بايثون للذكاء الاصطناعي بـNumPy وpandas وMatplotlib، وبعدها نماذج تعلم الآلة، والشبكات العصبية بـPyTorch، ومقدمة عن المحوّلات.",certLabel:"مدفوع: اشتراك Nanodegree من يوداسيتي، والشهادة بتيجي مع البرنامج",tags:["بايثون","PyTorch","متوسط"],paidNote:"Nanodegree مدفوع"},official:"Udacity",paid:true,paidNote:"Paid Nanodegree"},

 {id:304,track:"english",provider:"COURSERA · UNIVERSITY OF PENNSYLVANIA",title:"English for Career Development",desc:"A University of Pennsylvania course on the English you need to look for work: résumés, cover letters, networking, and the language of a job interview.",url:"https://www.coursera.org/learn/careerdevelopment",cert:"paid",certLabel:"Paid: a Coursera subscription is needed to enroll and to earn the certificate",language:"en",tags:["English","Career","Intermediate"],aliases:["career english","english for work","انجليزي للعمل","انجليزي مهني"],ar:{title:"الإنجليزية لتطوير المسار المهني",desc:"كورس من جامعة بنسلفانيا عن الإنجليزي اللي تحتاجه تدور على شغل: السيرة الذاتية، وخطاب التقديم، والتواصل، ولغة مقابلة العمل.",certLabel:"مدفوع: محتاج اشتراك على كورسيرا عشان تسجل وتاخد الشهادة",tags:["إنجليزي","مسار مهني","متوسط"],paidNote:"اشتراك كورسيرا"},official:"University of Pennsylvania",paid:true,paidNote:"Coursera subscription"},
 {id:305,track:"english",provider:"BRITISH COUNCIL",title:"English Online — live classes with British Council teachers",desc:"The British Council's own online school: live one-to-one or small-group classes with certified teachers, around the clock, with badges and certificates as you move up the levels.",url:"https://englishonline.britishcouncil.org/",cert:"paid",certLabel:"Paid: a British Council English Online subscription",language:"en",tags:["English","Live classes","All levels"],aliases:["british council english","live english classes","حصص انجليزي","المجلس الثقافي البريطاني"],ar:{title:"إنجلش أونلاين — حصص مباشرة مع مدرسين British Council",desc:"مدرسة British Council الأونلاين: حصص مباشرة فردية أو مجموعات صغيرة مع مدرسين معتمدين، في أي وقت، وشارات وشهادات مع كل مستوى بتطلع فيه.",certLabel:"مدفوع: اشتراك في English Online من British Council",tags:["إنجليزي","حصص مباشرة","كل المستويات"],paidNote:"اشتراك شهري"},official:"British Council",paid:true,paidNote:"Monthly subscription"},

 {id:306,track:"german",provider:"BABBEL",title:"Babbel German",desc:"Babbel's paid app course for German: short lessons built around real conversations, from your first words to intermediate, with speech recognition and spaced review.",url:"https://www.babbel.com/learn-german",cert:"paid",certLabel:"Paid: a Babbel subscription",language:"en",tags:["German","A1–B1","App"],aliases:["babbel german","learn german app","ألماني بابيل","تعلم الالمانية"],ar:{title:"ألماني مع Babbel",desc:"كورس Babbel للألماني: دروس قصيرة مبنية على حوارات حقيقية، من أول كلمة لحد المستوى المتوسط، مع التعرف على الكلام ومراجعة متباعدة.",certLabel:"مدفوع: اشتراك في Babbel",tags:["الألمانية","A1–B1","تطبيق"],paidNote:"اشتراك Babbel"},official:"Babbel",paid:true,paidNote:"Babbel subscription"},
 {id:307,track:"german",provider:"LINGODA",title:"German live classes with Lingoda",desc:"Lingoda's paid German programme: live classes in small groups or one-to-one with certified teachers, a curriculum built around the CEFR levels, and a certificate at the end of each chapter.",url:"https://www.lingoda.com/en/language-courses/german",cert:"paid",certLabel:"Paid: Lingoda class credits or a Lingoda subscription",language:"en",tags:["German","A1–C1","Live classes"],aliases:["lingoda german","live german classes","حصص الماني","لينجودا"],ar:{title:"حصص ألماني مباشرة مع Lingoda",desc:"برنامج Lingoda للألماني: حصص مباشرة في مجموعات صغيرة أو فردية مع مدرسين معتمدين، ومنهج متوافق مع مستويات CEFR، وشهادة في آخر كل مرحلة.",certLabel:"مدفوع: حصص Lingoda أو اشتراك",tags:["الألمانية","A1–C1","حصص مباشرة"],paidNote:"حصص أو اشتراك"},official:"Lingoda",paid:true,paidNote:"Class credits or subscription"},

 {id:308,track:"italian",provider:"BABBEL",title:"Babbel Italian",desc:"Babbel's paid app course for Italian: dialogue-first lessons from your first words, with speech recognition, review, and short daily sessions you can finish on a phone.",url:"https://www.babbel.com/learn-italian",cert:"paid",certLabel:"Paid: a Babbel subscription",language:"en",tags:["Italian","A1–B1","App"],aliases:["babbel italian","learn italian app","إيطالي بابيل","تعلم الايطالية"],ar:{title:"إيطالي مع Babbel",desc:"كورس Babbel للإيطالي: دروس مبنية على الحوار من أول كلمة، مع التعرف على الكلام ومراجعة، وجلسات يومية قصيرة تخلصها من الموبايل.",certLabel:"مدفوع: اشتراك في Babbel",tags:["الإيطالية","A1–B1","تطبيق"],paidNote:"اشتراك Babbel"},official:"Babbel",paid:true,paidNote:"Babbel subscription"},
 {id:309,track:"italian",provider:"LINGODA",title:"Italian live classes with Lingoda",desc:"Lingoda's paid Italian programme: live classes with certified teachers and a CEFR-aligned curriculum, from beginner upwards, plus chapter certificates.",url:"https://www.lingoda.com/en/language-courses/italian",cert:"paid",certLabel:"Paid: Lingoda class credits or a Lingoda subscription",language:"en",tags:["Italian","A1–C1","Live classes"],aliases:["lingoda italian","live italian classes","حصص ايطالي","لينجودا"],ar:{title:"حصص إيطالي مباشرة مع Lingoda",desc:"برنامج Lingoda للإيطالي: حصص مباشرة مع مدرسين معتمدين ومنهج متوافق مع CEFR، من المبتدئ وطالع، وشهادة في آخر كل مرحلة.",certLabel:"مدفوع: حصص Lingoda أو اشتراك",tags:["الإيطالية","A1–C1","حصص مباشرة"],paidNote:"حصص أو اشتراك"},official:"Lingoda",paid:true,paidNote:"Class credits or subscription"},

 {id:310,track:"french",provider:"BABBEL",title:"Babbel French",desc:"Babbel's paid app course for French: short lessons on the French you actually use, with speech recognition and spaced review that keeps old vocabulary alive.",url:"https://www.babbel.com/learn-french",cert:"paid",certLabel:"Paid: a Babbel subscription",language:"en",tags:["French","A1–B1","App"],aliases:["babbel french","learn french app","فرنساوي بابيل","تعلم الفرنسية"],ar:{title:"فرنساوي مع Babbel",desc:"كورس Babbel للفرنساوي: دروس قصيرة على الفرنساوي اللي بتستخدمه فعلاً، مع التعرف على الكلام ومراجعة متباعدة بتحافظ على الكلمات القديمة.",certLabel:"مدفوع: اشتراك في Babbel",tags:["الفرنسية","A1–B1","تطبيق"],paidNote:"اشتراك Babbel"},official:"Babbel",paid:true,paidNote:"Babbel subscription"},
 {id:311,track:"french",provider:"COURSERA · ÉCOLE POLYTECHNIQUE",title:"Étudier en France: French Intermediate course B1-B2",desc:"École Polytechnique's course for intermediate learners heading to study in France: academic French, listening, and the language of university life.",url:"https://www.coursera.org/learn/etudier-en-france",cert:"paid",certLabel:"Paid: a Coursera subscription is needed to enroll and to earn the certificate",language:"en",tags:["French","B1–B2","Intermediate"],aliases:["etudier en france","french for university","دراسة في فرنسا","فرنساوي اكاديمي"],ar:{title:"الدراسة في فرنسا: فرنساوي مستوى متوسط B1-B2",desc:"كورس من إيكول بوليتكنيك للمستوى المتوسط اللي رايح يدرس في فرنسا: فرنساوي أكاديمي، واستماع، ولغة الحياة الجامعية.",certLabel:"مدفوع: محتاج اشتراك على كورسيرا عشان تسجل وتاخد الشهادة",tags:["الفرنسية","B1–B2","متوسط"],paidNote:"اشتراك كورسيرا"},official:"École Polytechnique",paid:true,paidNote:"Coursera subscription"},

 {id:312,track:"programming",provider:"UDEMY",title:"100 Days of Code: The Complete Python Pro Bootcamp",desc:"Dr. Angela Yu's best-selling Udemy course: a hundred days of Python projects, from the basics through web apps, data, and automation, with a project to build every day.",url:"https://www.udemy.com/course/100-days-of-code/",cert:"paid",certLabel:"Paid: a one-time purchase on Udemy; the completion certificate comes with it",language:"en",tags:["Python","Beginner","100 days"],aliases:["100 days of code","angela yu","بايثون","١٠٠ يوم كود"],ar:{title:"١٠٠ يوم كود: بوتكامب بايثون الكامل",desc:"كورس د. أنجيلا يو الأشهر على يوديمي: مية يوم مشاريع بايثون، من الأساسيات لتطبيقات الويب والبيانات والأتمتة، ومشروع كل يوم.",certLabel:"مدفوع: شراء مرة واحدة على يوديمي، وشهادة الإتمام بتيجي معاه",tags:["بايثون","مبتدئ","١٠٠ يوم"],paidNote:"شراء مرة واحدة"},official:"Udemy",paid:true,paidNote:"One-time purchase"},
 {id:313,track:"programming",provider:"COURSERA · GOOGLE",title:"Google IT Automation with Python Professional Certificate",desc:"Google's certificate on automating IT work with Python: scripting, Git and GitHub, troubleshooting, and configuration management at scale.",url:"https://www.coursera.org/professional-certificates/google-it-automation",cert:"paid",certLabel:"Paid: a Coursera subscription is needed to enroll and to earn the certificate",language:"en",tags:["Python","Automation","Beginner"],aliases:["google it automation","python automation","اتمتة","شهادة جوجل"],ar:{title:"شهادة Google لأتمتة الـIT ببايثون",desc:"شهادة من جوجل عن أتمتة شغل الـIT ببايثون: سكربتات، وGit وGitHub، وحل المشاكل، وإدارة الإعدادات على نطاق كبير.",certLabel:"مدفوع: محتاج اشتراك على كورسيرا عشان تسجل وتاخد الشهادة",tags:["بايثون","أتمتة","مبتدئ"],paidNote:"اشتراك كورسيرا"},official:"Google",paid:true,paidNote:"Coursera subscription"},
 {id:314,track:"programming",provider:"FRONTEND MASTERS",title:"Complete Intro to Web Development, v3",desc:"Brian Holt's Frontend Masters course: HTML, CSS and JavaScript from your first page to a working app, with the full course notes and code inside the subscription.",url:"https://frontendmasters.com/courses/web-development-v3/",cert:"paid",certLabel:"Paid: a Frontend Masters subscription",language:"en",tags:["HTML","CSS","JavaScript","Beginner"],aliases:["frontend masters","brian holt","web development","تطوير الويب"],ar:{title:"مقدمة كاملة لتطوير الويب، النسخة 3",desc:"كورس برايان هولت على Frontend Masters: HTML وCSS وJavaScript من أول صفحة لتطبيق شغال، وكل ملاحظات الكورس والكود جوه الاشتراك.",certLabel:"مدفوع: اشتراك في Frontend Masters",tags:["HTML","CSS","JavaScript","مبتدئ"],paidNote:"اشتراك شهري"},official:"Frontend Masters",paid:true,paidNote:"Monthly subscription"},
 {id:315,track:"programming",provider:"UDACITY",title:"Full Stack JavaScript Developer Nanodegree",desc:"A Nanodegree on building and shipping full-stack JavaScript: secure APIs, databases, front-end frameworks, and deploying with AWS and CI/CD.",url:"https://www.udacity.com/course/full-stack-javascript-developer-nanodegree--nd0067",cert:"paid",certLabel:"Paid: a Udacity Nanodegree subscription; the certificate comes with the program",language:"en",tags:["JavaScript","Full stack","Intermediate"],aliases:["full stack javascript","udacity full stack","فول ستاك","جافاسكريبت"],ar:{title:"مطور JavaScript فول ستاك (Nanodegree)",desc:"Nanodegree عن بناء ونشر تطبيقات JavaScript فول ستاك: واجهات برمجية آمنة، وقواعد بيانات، وأطر واجهة المستخدم، والنشر بـAWS وCI/CD.",certLabel:"مدفوع: اشتراك Nanodegree من يوداسيتي، والشهادة بتيجي مع البرنامج",tags:["جافاسكريبت","فول ستاك","متوسط"],paidNote:"Nanodegree مدفوع"},official:"Udacity",paid:true,paidNote:"Paid Nanodegree"},

 {id:316,track:"cybersecurity",provider:"COURSERA · GOOGLE",title:"Google Cybersecurity Professional Certificate",desc:"Google's certificate for a first job in cybersecurity: networks, Linux and SQL, Python for security work, detecting threats, and responding to incidents.",url:"https://www.coursera.org/professional-certificates/google-cybersecurity",cert:"paid",certLabel:"Paid: a Coursera subscription is needed to enroll and to earn the certificate",language:"en",tags:["Cybersecurity","Beginner","Professional certificate"],aliases:["google cybersecurity","cybersecurity certificate","امن سيبراني","شهادة جوجل"],ar:{title:"شهادة Google للأمن السيبراني",desc:"شهادة من جوجل لأول شغلانة في الأمن السيبراني: الشبكات، ولينكس وSQL، وبايثون لشغل الأمن، وكشف التهديدات، والاستجابة للحوادث.",certLabel:"مدفوع: محتاج اشتراك على كورسيرا عشان تسجل وتاخد الشهادة",tags:["أمن سيبراني","مبتدئ","شهادة مهنية"],paidNote:"اشتراك كورسيرا"},official:"Google",paid:true,paidNote:"Coursera subscription"},
 {id:317,track:"cybersecurity",provider:"COURSERA · IBM",title:"IBM Cybersecurity Analyst Professional Certificate",desc:"IBM's professional certificate on the analyst's day-to-day: network security, endpoint protection, incident response, and threat intelligence.",url:"https://www.coursera.org/professional-certificates/ibm-cybersecurity-analyst",cert:"paid",certLabel:"Paid: a Coursera subscription is needed to enroll and to earn the certificate",language:"en",tags:["Cybersecurity","Analyst","Beginner"],aliases:["ibm cybersecurity analyst","security analyst","محلل امن","امن المعلومات"],ar:{title:"شهادة IBM لمحلل الأمن السيبراني",desc:"شهادة من IBM عن شغل المحلل يوم بيوم: أمن الشبكات، وحماية الأجهزة، والاستجابة للحوادث، ومعلومات التهديدات.",certLabel:"مدفوع: محتاج اشتراك على كورسيرا عشان تسجل وتاخد الشهادة",tags:["أمن سيبراني","محلل","مبتدئ"],paidNote:"اشتراك كورسيرا"},official:"IBM",paid:true,paidNote:"Coursera subscription"},
 {id:318,track:"cybersecurity",provider:"OFFSEC",title:"PEN-200: Penetration Testing with Kali Linux (OSCP)",desc:"OffSec's flagship penetration-testing course and the OSCP exam: a large hands-on lab, report writing, and a 24-hour practical certification exam.",url:"https://www.offsec.com/courses/pen-200/",cert:"paid",certLabel:"Paid: the PEN-200 course and exam package from OffSec",language:"en",tags:["Penetration testing","Advanced","Certification"],aliases:["oscp","offsec","pen-200","اختبار الاختراق","شهادة oscp"],ar:{title:"PEN-200: اختبار الاختراق بكالي لينكس (OSCP)",desc:"كورس OffSec الأساسي في اختبار الاختراق وامتحان OSCP: معمل عملي كبير، وكتابة تقارير، وامتحان شهادة عملي مدته 24 ساعة.",certLabel:"مدفوع: باقة كورس PEN-200 والامتحان من OffSec",tags:["اختبار الاختراق","متقدم","شهادة"],paidNote:"باقة كورس وامتحان"},official:"OffSec",paid:true,paidNote:"Course and exam package"},
 {id:319,track:"cybersecurity",provider:"HTB ACADEMY",title:"Penetration Tester Job Role Path",desc:"Hack The Box Academy's job-role path for new penetration testers: guided modules and labs from enumeration to exploitation, with a certificate for each module you finish.",url:"https://academy.hackthebox.com/path/preview/penetration-tester",cert:"paid",certLabel:"Paid: an HTB Academy subscription for the path and its labs",language:"en",tags:["Penetration testing","Labs","Beginner"],aliases:["hack the box","htb academy","penetration tester path","هاك ذا بوكس"],ar:{title:"مسار وظيفة مختبر الاختراق (HTB Academy)",desc:"مسار HTB Academy لوظيفة مختبر اختراق جديد: وحدات ومعامل موجهة من جمع المعلومات للاستغلال، وشهادة لكل وحدة تخلصها.",certLabel:"مدفوع: اشتراك HTB Academy للمسار والمعامل",tags:["اختبار الاختراق","معامل","مبتدئ"],paidNote:"اشتراك HTB Academy"},official:"Hack The Box",paid:true,paidNote:"HTB Academy subscription"}
  ];

  var list = window.FCU_COURSES;
  if (!Array.isArray(list)) return;

  function indexOfUrl(u) {
    for (var k = 0; k < list.length; k++) { if (list[k].url === u) return k; }
    return -1;
  }

  /* A paid course pushed to the end of the catalogue would sit under twenty
     free cards and never be seen: the grid draws twelve at a time. Each one is
     therefore dropped into its own track a few cards in, spread out, so the
     default "paid and free together" view shows both kinds without pushing
     either out of the way. */
  var byTrack = {};
  paid.forEach(function (c) { if (indexOfUrl(c.url) === -1) (byTrack[c.track] = byTrack[c.track] || []).push(c); });
  Object.keys(byTrack).forEach(function (track) {
    byTrack[track].forEach(function (c, i) {
      var want = 2 + i * 5, seen = 0, at = -1;
      for (var j = 0; j < list.length; j++) {
        if (list[j].track !== track || list[j].paid) continue;
        if (seen === want) { at = j; break; }
        seen++;
      }
      if (at < 0) list.push(c); else list.splice(at, 0, c);
    });
  });

  /* ---------- the words ---------- */
  Object.assign(translations.en, {
    fPrice: "Price",
    priceAll: "Paid and free together",
    pricePaid: "Show paid only",
    priceFree: "Show free only",
    paidMark: "PAID",
    paidNote: "Paid courses carry a money badge and open on the provider's own site. Ardisce lists them; the price, the enrollment and the certificate are the provider's.",
    languagesSubtitle: "Four languages in one section. Almost every course is free to take; the few paid ones are marked with a money badge, and a certificate is listed as free only when the provider's own page says so.",
    languagesNote: "Free to learn. Free certificate where the provider states it. Paid courses carry a money badge."
  });
  Object.assign(translations.ar, {
    fPrice: "السعر",
    priceAll: "المدفوع والمجاني مع بعض",
    pricePaid: "اعرض المدفوع بس",
    priceFree: "اعرض المجاني بس",
    paidMark: "مدفوع",
    paidNote: "الكورسات المدفوعة عليها علامة فلوس، وبتفتح على موقع الجهة نفسها. آرديس بتعرضها بس، والسعر والتسجيل والشهادة عند الجهة.",
    languagesSubtitle: "أربع لغات في قسم واحد. تقريبًا كل الكورسات مجانية، والقليل المدفوع عليه علامة فلوس، والشهادة بنكتب إنها مجانية بس لما صفحة الجهة نفسها تقول كده.",
    languagesNote: "التعلم مجاني. والشهادة مجانية زي ما الجهة بتقول. والكورسات المدفوعة عليها علامة فلوس."
  });

  /* ---------- the money mark ---------- */
  var NOTE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2" y="6" width="20" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.6"/><path d="M5.6 9.6v4.8M18.4 9.6v4.8"/></svg>';

  function moneyMark(c) {
    var ar = language === "ar";
    var word = ar ? translations.ar.paidMark : translations.en.paidMark;
    var note = ar ? ((c.ar && c.ar.paidNote) || c.paidNote || "") : (c.paidNote || "");
    var title = (ar ? "كورس مدفوع" : "Paid course") + (note ? " — " + note : "");
    return '<span class="money-mark" title="' + title.replace(/"/g, "&quot;") + '">' + NOTE_ICON + "<span>" + word + "</span></span>";
  }

  var baseCard = window.courseCardHTML;
  if (typeof baseCard === "function") {
    window.courseCardHTML = function (c) {
      var html = baseCard(c);
      if (!c.paid) return html;
      html = html.replace('<article class="course-card"', '<article class="course-card is-paid"');
      html = html.replace('<span class="course-meta-badges">', '<span class="course-meta-badges">' + moneyMark(c));
      /* the certificate pill would repeat what the money mark already says
         ("paid"), and the card's own link line spells the terms out in words */
      var dup = typeof window.certStatus === "function" ? window.certStatus("paid") : "";
      if (dup) html = html.replace(dup, "");
      return html;
    };
  }

  /* app.js skips a repaint when the filters have not changed since the last
     paint, so flip a filter and flip it back: same list on screen, but the
     grid is rebuilt and the new entries appear. */
  function repaint() {
    var f = document.getElementById("certFilter");
    if (!f || typeof window.renderCourses !== "function") return;
    var v = f.value;
    f.value = v === "free" ? "all" : "free";
    window.renderCourses();
    f.value = v;
    window.renderCourses();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", repaint);
  else repaint();
})();
