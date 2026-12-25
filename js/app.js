const courses = [
 {id:1,track:"ai",provider:"HARVARD",title:"CS50’s Introduction to Artificial Intelligence with Python",desc:"Explore the concepts and algorithms at the foundation of modern artificial intelligence, including search, knowledge, uncertainty, optimization, learning, neural networks, and language.",url:"https://cs50.harvard.edu/ai/",cert:"check",certLabel:"Free CS50 certificate — requirements apply",language:"en",tags:["Python","Machine Learning","Self-paced"],ar:{title:"CS50: مقدمة في الذكاء الاصطناعي بلغة Python",desc:"تعرّف على المفاهيم والخوارزميات التي يقوم عليها الذكاء الاصطناعي الحديث، ومنها البحث والمعرفة وعدم اليقين والتحسين والتعلم والشبكات العصبية ومعالجة اللغة.",certLabel:"شهادة CS50 مجانية مع تطبيق المتطلبات",tags:["Python", "تعلم الآلة", "دراسة ذاتية"]},official:"Harvard University"},
 {id:2,track:"ai",provider:"KAGGLE",title:"Intro to Machine Learning",desc:"A practical introduction to building machine-learning models with Kaggle Learn’s interactive lessons and exercises.",url:"https://www.kaggle.com/learn/intro-to-machine-learning",cert:"free",certLabel:"Kaggle course completion certificate",language:"en",tags:["Beginner","Hands-on","ML"],ar:{title:"مقدمة في تعلم الآلة",desc:"مدخل عملي لبناء نماذج تعلم الآلة من خلال دروس وتمارين تفاعلية على Kaggle Learn.",certLabel:"شهادة إتمام كورس من Kaggle",tags:["مبتدئ", "تطبيق عملي", "تعلم الآلة"]},official:"Kaggle"},
 {id:3,track:"ai",provider:"IBM SKILLSBUILD",title:"Artificial Intelligence learning",desc:"Explore beginner-friendly AI learning resources and skill-building content from IBM SkillsBuild. Check each learning activity for its badge criteria.",url:"https://skillsbuild.org/learning-catalog",cert:"check",certLabel:"Digital credentials vary by learning path",language:"en",tags:["AI Fundamentals","Digital Skills","IBM"],ar:{title:"تعلّم الذكاء الاصطناعي",desc:"استكشف مصادر تعلم الذكاء الاصطناعي المناسبة للمبتدئين ومحتوى بناء المهارات من IBM SkillsBuild. راجع متطلبات الشارة لكل نشاط تعليمي.",certLabel:"الشهادات الرقمية تختلف حسب مسار التعلم",tags:["أساسيات الذكاء الاصطناعي", "مهارات رقمية", "IBM"]},official:"IBM"},
 {id:4,track:"ai",provider:"ANTHROPIC",title:"Claude learning courses",desc:"Learn how to work with Claude through official courses and learning resources. Completion proof and course availability may differ by course.",url:"https://academy.claude.com/courses",cert:"check",certLabel:"Check individual course credential terms",language:"en",tags:["Generative AI","Claude","Practical"],ar:{title:"كورسات تعلّم Claude",desc:"تعلّم العمل مع Claude من خلال كورسات ومصادر تعلم رسمية. قد يختلف إثبات الإتمام وإتاحة الكورس من كورس لآخر.",certLabel:"راجع شروط الشهادة لكل كورس على حدة",tags:["ذكاء اصطناعي توليدي", "Claude", "تطبيقي"]},official:"Anthropic"},
 {id:7,track:"ai",provider:"DUBAI FUTURE FOUNDATION",title:"One Million Prompters",desc:"A free, self-paced generative AI and prompt engineering program covering AI basics, chatbots, productivity, and creative AI in four one-hour modules.",url:"https://dub.ai/en/omp/",cert:"free",certLabel:"Free Prompt Literacy Certificate after all 4 modules and quizzes",language:"both",tags:["Prompt Engineering","Generative AI","4 modules","Arabic & English"],ar:{title:"One Million Prompters: برنامج هندسة الأوامر",desc:"برنامج مجاني ذاتي الوتيرة في الذكاء الاصطناعي التوليدي وهندسة الأوامر، يغطي أساسيات الذكاء الاصطناعي وروبوتات المحادثة والإنتاجية والذكاء الاصطناعي الإبداعي في أربع وحدات مدة كل منها ساعة.",certLabel:"شهادة مجانية في إتقان الأوامر بعد إكمال الوحدات الأربع والاختبارات",tags:["هندسة الأوامر", "ذكاء اصطناعي توليدي", "4 وحدات", "عربي وإنجليزي"]},official:"Dubai Future Foundation"},
 {id:8,track:"ai",provider:"ELEMENTS OF AI",title:"Elements of AI — Introduction to AI",desc:"A self-paced introduction to AI, what it can and cannot do, and how it affects everyday life; no advanced math or programming is needed.",url:"https://www.elementsofai.com/",cert:"check",certLabel:"Check certificate availability on the course page",language:"en",tags:["Beginner","AI Basics","No coding"],ar:{title:"Elements of AI: مقدمة في الذكاء الاصطناعي",desc:"مدخل ذاتي الوتيرة إلى الذكاء الاصطناعي: ما يستطيع فعله وما لا يستطيع، وكيف يؤثر في الحياة اليومية؛ لا يحتاج إلى رياضيات متقدمة أو برمجة.",certLabel:"راجع توفر الشهادة على صفحة الكورس",tags:["مبتدئ", "أساسيات الذكاء الاصطناعي", "بدون برمجة"]},official:"MinnaLearn & University of Helsinki"},
 {id:9,track:"ai",provider:"ELEMENTS OF AI",title:"Building AI",desc:"A practical course on the algorithms behind AI, including machine learning and neural networks. Some basic Python is recommended.",url:"https://buildingai.elementsofai.com/",cert:"check",certLabel:"Course is free; electronic certificate is paid",language:"en",tags:["Machine Learning","Neural Networks","Python"],ar:{title:"Building AI: بناء الذكاء الاصطناعي",desc:"كورس تطبيقي عن الخوارزميات التي يقوم عليها الذكاء الاصطناعي، ومنها تعلم الآلة والشبكات العصبية. يُفضّل وجود معرفة أساسية بلغة Python.",certLabel:"الكورس مجاني؛ والشهادة الإلكترونية مدفوعة",tags:["تعلم الآلة", "شبكات عصبية", "Python"]},official:"MinnaLearn & University of Helsinki"},
 {id:10,track:"ai",provider:"GOOGLE",title:"Machine Learning Crash Course",desc:"A hands-on introduction to machine learning with videos, interactive visualizations, programming exercises, and modules on large language models.",url:"https://developers.google.com/machine-learning/crash-course",cert:"none",certLabel:"Self-study course; no certificate advertised",language:"en",tags:["Machine Learning","Interactive","LLMs"],ar:{title:"دورة مكثفة في تعلم الآلة",desc:"مدخل عملي إلى تعلم الآلة بالفيديو والتصورات التفاعلية وتمارين البرمجة، مع وحدات عن النماذج اللغوية الكبيرة.",certLabel:"كورس للدراسة الذاتية؛ لا توجد شهادة معلنة",tags:["تعلم الآلة", "تفاعلي", "نماذج لغوية كبيرة"]},official:"Google"},
 {id:11,track:"ai",provider:"HUGGING FACE",title:"Hugging Face LLM Course",desc:"A free, hands-on course on natural language processing and large language models using the Hugging Face ecosystem.",url:"https://huggingface.co/learn/llm-course/chapter1/1",cert:"none",certLabel:"Free learning material; no certificate advertised",language:"en",tags:["LLMs","NLP","Transformers"],ar:{title:"كورس Hugging Face للنماذج اللغوية الكبيرة",desc:"كورس مجاني تطبيقي في معالجة اللغة الطبيعية والنماذج اللغوية الكبيرة باستخدام منظومة Hugging Face.",certLabel:"محتوى تعليمي مجاني؛ لا توجد شهادة معلنة",tags:["نماذج لغوية كبيرة", "معالجة اللغة الطبيعية", "Transformers"]},official:"Hugging Face"},
 {id:12,track:"ai",provider:"FAST.AI",title:"Practical Deep Learning for Coders",desc:"A free practical course on deep learning and machine learning for learners with some coding experience; nine lessons with real projects.",url:"https://course.fast.ai/",cert:"none",certLabel:"Self-study course; no certificate advertised",language:"en",tags:["Deep Learning","PyTorch","Coding experience helpful"],ar:{title:"التعلم العميق العملي للمبرمجين",desc:"كورس مجاني تطبيقي في التعلم العميق وتعلم الآلة لمن لديه خبرة برمجية؛ تسعة دروس بمشاريع حقيقية.",certLabel:"كورس للدراسة الذاتية؛ لا توجد شهادة معلنة",tags:["تعلم عميق", "PyTorch", "يفيد وجود خبرة برمجية"]},official:"fast.ai"},
 {id:13,track:"ai",provider:"MICROSOFT",title:"Generative AI for Beginners",desc:"A free 21-lesson curriculum on generative AI, prompt engineering, and building applications, with written lessons and code samples.",url:"https://github.com/microsoft/generative-ai-for-beginners",cert:"none",certLabel:"Free lessons; cloud/API practice may need separate accounts",language:"en",tags:["Generative AI","21 Lessons","Python & TypeScript"],ar:{title:"الذكاء الاصطناعي التوليدي للمبتدئين",desc:"منهج مجاني من 21 درسًا في الذكاء الاصطناعي التوليدي وهندسة الأوامر وبناء التطبيقات، بدروس مكتوبة وأمثلة برمجية.",certLabel:"دروس مجانية؛ والتطبيق على السحابة أو واجهات API قد يحتاج حسابات منفصلة",tags:["ذكاء اصطناعي توليدي", "21 درسًا", "Python وTypeScript"]},official:"Microsoft"},
 {id:14,track:"ai",provider:"MICROSOFT",title:"AI for Beginners",desc:"A free 24-lesson beginner curriculum with practical labs on neural networks, computer vision, language, and AI ethics; Arabic translations are available.",url:"https://github.com/microsoft/AI-For-Beginners",cert:"none",certLabel:"Free curriculum; no certificate advertised",language:"both",tags:["Beginner","24 Lessons","Arabic available"],ar:{title:"الذكاء الاصطناعي للمبتدئين",desc:"منهج مجاني للمبتدئين من 24 درسًا مع تطبيقات عملية في الشبكات العصبية والرؤية الحاسوبية واللغة وأخلاقيات الذكاء الاصطناعي؛ وتتوفر ترجمات عربية.",certLabel:"منهج مجاني؛ لا توجد شهادة معلنة",tags:["مبتدئ", "24 درسًا", "العربية متاحة"]},official:"Microsoft"},
 {id:15,track:"ai",provider:"MICROSOFT",title:"AI Agents for Beginners",desc:"A free 18-lesson course introducing AI agents, design patterns, and hands-on examples; code labs may require an AI provider account.",url:"https://github.com/microsoft/ai-agents-for-beginners",cert:"none",certLabel:"Free lessons; running cloud examples may need an account",language:"both",tags:["AI Agents","18 Lessons","Arabic available"],ar:{title:"وكلاء الذكاء الاصطناعي للمبتدئين",desc:"كورس مجاني من 18 درسًا يقدّم وكلاء الذكاء الاصطناعي وأنماط التصميم وأمثلة تطبيقية؛ وقد تحتاج التطبيقات العملية إلى حساب لدى مزوّد ذكاء اصطناعي.",certLabel:"دروس مجانية؛ وتشغيل الأمثلة السحابية قد يحتاج حسابًا",tags:["وكلاء ذكاء اصطناعي", "18 درسًا", "العربية متاحة"]},official:"Microsoft"},
 {id:16,track:"ai",provider:"AWS",title:"Cloud Quest: Generative AI Practitioner",desc:"A free, game-based learning path with hands-on assignments on generative AI, Amazon Bedrock, RAG, and AI assistants. An AWS Skill Builder account is required.",url:"https://skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practitioner/26A81MG83V",cert:"free",certLabel:"Official AWS badge after completing all assignments",language:"en",tags:["Generative AI","Hands-on","Free AWS badge"],ar:{title:"Cloud Quest: ممارس الذكاء الاصطناعي التوليدي",desc:"مسار تعلم مجاني قائم على اللعب، مع مهام عملية في الذكاء الاصطناعي التوليدي وAmazon Bedrock والاسترجاع المعزز (RAG) والمساعدات الذكية. يلزم حساب على AWS Skill Builder.",certLabel:"شارة AWS رسمية بعد إكمال جميع المهام",tags:["ذكاء اصطناعي توليدي", "تطبيق عملي", "شارة AWS مجانية"]},official:"AWS Skill Builder"},
 {id:17,track:"ai",provider:"OPENAI ACADEMY",title:"AI Foundations",desc:"A free, self-paced introduction to AI, large language models, and ChatGPT with practical prompting and output-review exercises.",url:"https://academy.openai.com/public/courses/ai-foundations-juzjs",cert:"free",certLabel:"Academy badge after the course and an 80% assessment score",language:"en",tags:["Beginner","AI Literacy","About 70 minutes"],ar:{title:"أساسيات الذكاء الاصطناعي",desc:"مدخل مجاني ذاتي الوتيرة إلى الذكاء الاصطناعي والنماذج اللغوية الكبيرة وChatGPT، مع تمارين عملية في صياغة الأوامر ومراجعة النتائج.",certLabel:"شارة الأكاديمية بعد إكمال الكورس والحصول على 80% في التقييم",tags:["مبتدئ", "إلمام بالذكاء الاصطناعي", "حوالي 70 دقيقة"]},official:"OpenAI Academy"},
 {id:5,track:"english",provider:"AUC",title:"Free English learning opportunities",desc:"Explore the American University in Cairo’s free English-learning opportunities and check the current program’s eligibility, age, and participation requirements.",url:"https://www.aucegypt.edu/academics/free-english-courses",cert:"check",certLabel:"Eligibility and proof vary by program",language:"en",tags:["English","AUC","Eligibility may apply"],ar:{title:"فرص مجانية لتعلم الإنجليزية",desc:"استكشف فرص تعلم اللغة الإنجليزية المجانية في الجامعة الأمريكية بالقاهرة، وتحقق من شروط الأهلية والعمر والمشاركة في البرنامج الحالي.",certLabel:"تختلف الأهلية وإثبات الإتمام حسب البرنامج",tags:["إنجليزي", "AUC", "قد تنطبق شروط أهلية"]},official:"The American University in Cairo"},
 {id:6,track:"english",provider:"HP LIFE",title:"Communication and workplace learning",desc:"Browse HP LIFE’s free learning catalog for relevant communication and professional-English-adjacent learning. Confirm course language before starting.",url:"https://www.life-global.org/",cert:"check",certLabel:"Check course-specific certificate and language",language:"both",tags:["Communication","Workplace","Self-paced"],ar:{title:"التواصل والتعلم المهني",desc:"تصفّح كتالوج التعلم المجاني من HP LIFE لمحتوى يتعلق بالتواصل والإنجليزية المهنية. تأكد من لغة الكورس قبل البدء.",certLabel:"راجع شهادة كل كورس ولغته",tags:["تواصل", "مهارات مهنية", "دراسة ذاتية"]},official:"HP LIFE"},
 {id:101,track:"programming",provider:"HARVARD CS50",title:"CS50x: Introduction to Computer Science",desc:"A rigorous beginner-friendly introduction to computer science, algorithms, and programming through C, Python, SQL, HTML, CSS, and JavaScript.",url:"https://cs50.harvard.edu/x/",cert:"free",certLabel:"Free CS50 completion certificate (separate verified edX certificate is paid) after 70% on every problem set and the final project",language:"en",tags:["C","Python","SQL","HTML/CSS","JavaScript"],ar:{title:"CS50x: مقدمة في علوم الحاسب",desc:"مدخل متين ومناسب للمبتدئين إلى علوم الحاسب والخوارزميات والبرمجة من خلال C وPython وSQL وHTML وCSS وJavaScript.",certLabel:"شهادة إتمام CS50 مجانية (وشهادة edX الموثقة مدفوعة منفصلة) بعد الحصول على 70% في كل مجموعة مسائل والمشروع النهائي",tags:["C", "Python", "SQL", "HTML/CSS", "JavaScript"]},official:"Harvard University"},
 {id:102,track:"programming",provider:"HARVARD CS50",title:"CS50’s Introduction to Programming with Python",desc:"Learn Python through practical problem sets covering functions, loops, exceptions, libraries, unit tests, file I/O, regular expressions, and object-oriented programming.",url:"https://cs50.harvard.edu/python/",cert:"free",certLabel:"Free CS50 completion certificate (separate verified edX certificate is paid) after 70% on every problem set and the final project",language:"en",tags:["Python","Beginner","Projects"],ar:{title:"CS50: مقدمة في البرمجة بلغة Python",desc:"تعلّم Python من خلال مجموعات مسائل عملية تغطي الدوال والحلقات والاستثناءات والمكتبات واختبارات الوحدة وملفات الإدخال والإخراج والتعبيرات النمطية والبرمجة كائنية التوجه.",certLabel:"شهادة إتمام CS50 مجانية (وشهادة edX الموثقة مدفوعة منفصلة) بعد الحصول على 70% في كل مجموعة مسائل والمشروع النهائي",tags:["Python", "مبتدئ", "مشاريع"]},official:"Harvard University"},
 {id:103,track:"programming",provider:"HARVARD CS50",title:"CS50’s Web Programming with Python and JavaScript",desc:"Build web applications while learning Python, JavaScript, SQL, Django, React, and user interface design. Some prior programming experience is recommended.",url:"https://cs50.harvard.edu/web/",cert:"free",certLabel:"Free CS50 completion certificate (separate verified edX certificate is paid) after completing the required projects",language:"en",tags:["Python","JavaScript","Django","React"],ar:{title:"CS50: برمجة الويب بلغة Python وJavaScript",desc:"ابنِ تطبيقات ويب أثناء تعلم Python وJavaScript وSQL وDjango وReact وتصميم واجهات المستخدم. يُفضّل وجود خبرة سابقة في البرمجة.",certLabel:"شهادة إتمام CS50 مجانية (وشهادة edX الموثقة مدفوعة منفصلة) بعد إكمال المشاريع المطلوبة",tags:["Python", "JavaScript", "Django", "React"]},official:"Harvard University"},
 {id:104,track:"programming",provider:"HARVARD CS50",title:"CS50’s Introduction to Databases with SQL",desc:"Learn relational database design, SQL queries, normalization, indexes, and writing database-driven applications.",url:"https://cs50.harvard.edu/sql/",cert:"free",certLabel:"Free CS50 completion certificate (separate verified edX certificate is paid) after passing all required assignments",language:"en",tags:["SQL","Databases","Projects"],ar:{title:"CS50: مقدمة في قواعد البيانات بلغة SQL",desc:"تعلّم تصميم قواعد البيانات العلائقية واستعلامات SQL والتطبيع والفهارس وكتابة تطبيقات تعتمد على قواعد البيانات.",certLabel:"شهادة إتمام CS50 مجانية (وشهادة edX الموثقة مدفوعة منفصلة) بعد النجاح في كل التكليفات المطلوبة",tags:["SQL", "قواعد بيانات", "مشاريع"]},official:"Harvard University"},
 {id:105,track:"programming",provider:"HARVARD CS50",title:"CS50’s Introduction to Programming with Scratch",desc:"Start with visual programming: create interactive stories, games, and animations while learning core programming concepts.",url:"https://cs50.harvard.edu/scratch/",cert:"free",certLabel:"Free CS50 completion certificate (separate verified edX certificate is paid) after scoring at least 70% on all nine projects",language:"en",tags:["Scratch","Beginner","Visual Programming"],ar:{title:"CS50: مقدمة في البرمجة بلغة Scratch",desc:"ابدأ بالبرمجة المرئية: أنشئ قصصًا وألعابًا ورسومًا متحركة تفاعلية أثناء تعلم مفاهيم البرمجة الأساسية.",certLabel:"شهادة إتمام CS50 مجانية (وشهادة edX الموثقة مدفوعة منفصلة) بعد الحصول على 70% على الأقل في المشاريع التسعة",tags:["Scratch", "مبتدئ", "برمجة مرئية"]},official:"Harvard University"},
 {id:106,track:"programming",provider:"HARVARD CS50",title:"CS50’s Introduction to Programming with R",desc:"Learn the R language and core programming ideas through hands-on exercises, data-oriented examples, and a final project.",url:"https://cs50.harvard.edu/r/",cert:"free",certLabel:"Free CS50 completion certificate (separate verified edX certificate is paid) after passing every required assignment",language:"en",tags:["R","Data","Statistics"],ar:{title:"CS50: مقدمة في البرمجة بلغة R",desc:"تعلّم لغة R وأساسيات البرمجة من خلال تمارين عملية وأمثلة قائمة على البيانات ومشروع نهائي.",certLabel:"شهادة إتمام CS50 مجانية (وشهادة edX الموثقة مدفوعة منفصلة) بعد النجاح في كل التكليفات المطلوبة",tags:["R", "بيانات", "إحصاء"]},official:"Harvard University"},
 {id:107,track:"programming",provider:"UNIVERSITY OF HELSINKI",title:"Full Stack Open",desc:"A project-based course on modern web development with JavaScript, React, Node.js, GraphQL, TypeScript, testing, and databases. Best after learning programming basics.",url:"https://fullstackopen.com/en/",cert:"free",certLabel:"Free University of Helsinki course certificate after enough completed exercises",language:"en",tags:["JavaScript","TypeScript","React","Node.js"],ar:{title:"Full Stack Open: تطوير الويب الشامل",desc:"كورس قائم على المشاريع في تطوير الويب الحديث باستخدام JavaScript وReact وNode.js وGraphQL وTypeScript والاختبار وقواعد البيانات. يُفضّل البدء بعد تعلم أساسيات البرمجة.",certLabel:"شهادة مجانية من جامعة هلسنكي بعد إكمال عدد كافٍ من التمارين",tags:["JavaScript", "TypeScript", "React", "Node.js"]},official:"University of Helsinki"},
 {id:108,track:"programming",provider:"UNIVERSITY OF HELSINKI",title:"Java Programming MOOC",desc:"A hands-on introduction to Java programming with many coding exercises and two course parts. This is an older course edition, so check the current course page before starting.",url:"https://java-programming.mooc.fi/",cert:"free",certLabel:"Free course certificate for each part after meeting its exercise score requirement",language:"en",tags:["Java","Beginner","Practice"],ar:{title:"Java Programming MOOC: برمجة Java",desc:"مدخل عملي إلى برمجة Java مع تمارين برمجية كثيرة وجزأين للكورس. هذه نسخة أقدم من الكورس، فتحقق من صفحة الكورس الحالية قبل البدء.",certLabel:"شهادة مجانية لكل جزء بعد تحقيق شرط درجات التمارين",tags:["Java", "مبتدئ", "تدريب"]},official:"University of Helsinki"},
 {id:109,track:"programming",provider:"freeCodeCamp",title:"Responsive Web Design Certification",desc:"Learn HTML and CSS, accessibility, and responsive layouts by building practical web projects and passing a certification exam.",url:"https://www.freecodecamp.org/learn/responsive-web-design-v9/",cert:"free",certLabel:"Free verified certification after five projects and the exam",language:"en",tags:["HTML","CSS","Accessibility","Projects"],ar:{title:"شهادة تصميم الويب المتجاوب",desc:"تعلّم HTML وCSS وإمكانية الوصول والتخطيطات المتجاوبة من خلال بناء مشاريع ويب عملية والنجاح في اختبار الشهادة.",certLabel:"شهادة مجانية موثقة بعد خمسة مشاريع والاختبار",tags:["HTML", "CSS", "إمكانية الوصول", "مشاريع"]},official:"freeCodeCamp"},
 {id:110,track:"programming",provider:"freeCodeCamp",title:"JavaScript Certification",desc:"Learn JavaScript fundamentals, functions, objects, arrays, DOM interaction, events, asynchronous programming, and more.",url:"https://www.freecodecamp.org/learn/javascript-v9/",cert:"free",certLabel:"Free verified certification after five projects and the exam",language:"en",tags:["JavaScript","Frontend","Projects"],ar:{title:"شهادة JavaScript",desc:"تعلّم أساسيات JavaScript والدوال والكائنات والمصفوفات والتعامل مع DOM والأحداث والبرمجة غير المتزامنة وغيرها.",certLabel:"شهادة مجانية موثقة بعد خمسة مشاريع والاختبار",tags:["JavaScript", "واجهات أمامية", "مشاريع"]},official:"freeCodeCamp"},
 {id:111,track:"programming",provider:"freeCodeCamp",title:"Python Certification",desc:"Learn Python fundamentals, data structures, algorithms, and object-oriented programming through lessons, labs, and projects.",url:"https://www.freecodecamp.org/learn/python-v9/",cert:"free",certLabel:"Free verified certification after completing the curriculum and exam",language:"en",tags:["Python","Algorithms","Projects"],ar:{title:"شهادة Python",desc:"تعلّم أساسيات Python وهياكل البيانات والخوارزميات والبرمجة كائنية التوجه من خلال دروس وتطبيقات ومشاريع.",certLabel:"شهادة مجانية موثقة بعد إكمال المنهج والاختبار",tags:["Python", "خوارزميات", "مشاريع"]},official:"freeCodeCamp"},
 {id:112,track:"programming",provider:"freeCodeCamp + Microsoft",title:"Foundational C# with Microsoft",desc:"Learn C# syntax, variables, control flow, and object-oriented programming through Microsoft Learn units and freeCodeCamp practice.",url:"https://www.freecodecamp.org/learn/foundational-c-sharp-with-microsoft",cert:"free",certLabel:"Free freeCodeCamp certification after Microsoft Learn trophies and the exam",language:"en",tags:["C#","Microsoft Learn","Beginner"],ar:{title:"أساسيات C# مع Microsoft",desc:"تعلّم صياغة C# والمتغيرات والتحكم في مسار التنفيذ والبرمجة كائنية التوجه من خلال وحدات Microsoft Learn وتدريبات freeCodeCamp.",certLabel:"شهادة freeCodeCamp مجانية بعد شارات Microsoft Learn والاختبار",tags:["C#", "Microsoft Learn", "مبتدئ"]},official:"freeCodeCamp and Microsoft"},
 {id:113,track:"programming",provider:"CISCO NETWORKING ACADEMY",title:"Python Essentials 1",desc:"A self-paced introduction to Python programming with practice labs and a final project, offered through Cisco Networking Academy with OpenEDG.",url:"https://www.netacad.com/courses/python-essentials-1",cert:"free",certLabel:"Free course completion certificate from OpenEDG; separate PCEP exam may cost",language:"en",tags:["Python","Self-paced","Cisco"],ar:{title:"أساسيات Python 1",desc:"مدخل ذاتي الوتيرة إلى برمجة Python مع معامل تطبيقية ومشروع نهائي، يُقدَّم عبر أكاديمية سيسكو للشبكات بالتعاون مع OpenEDG.",certLabel:"شهادة إتمام مجانية من OpenEDG؛ وامتحان PCEP المنفصل قد يكون مدفوعًا",tags:["Python", "دراسة ذاتية", "Cisco"]},official:"Cisco Networking Academy and OpenEDG"},
 {id:114,track:"programming",provider:"C++ INSTITUTE",title:"C++ Essentials 1",desc:"A free, self-paced beginner course covering C++ basics, control structures, functions, pointers, and hands-on labs. The professional CPE certification is a separate paid option.",url:"https://cppinstitute.org/cpp-essentials-1",cert:"paid",certLabel:"Course is free; the CPE professional certificate requires a paid exam",language:"en",tags:["C++","Beginner","Free course","Paid exam"],ar:{title:"أساسيات C++ 1",desc:"كورس مجاني ذاتي الوتيرة للمبتدئين يغطي أساسيات C++ وبنى التحكم والدوال والمؤشرات ومعامل تطبيقية. شهادة CPE المهنية خيار منفصل مدفوع.",certLabel:"الكورس مجاني؛ وشهادة CPE المهنية تتطلب امتحانًا مدفوعًا",tags:["C++", "مبتدئ", "كورس مجاني", "امتحان مدفوع"]},official:"C++ Institute"},
 {id:115,track:"cybersecurity",provider:"HARVARD CS50",title:"CS50’s Introduction to Cybersecurity",desc:"Learn how to protect accounts, systems, and data through practical lessons on security, privacy, threats, and risk. The course is free and self-paced.",url:"https://cs50.harvard.edu/cybersecurity/",cert:"free",certLabel:"Free CS50 certificate after earning at least 70% on each required problem and the final project; verified edX certificate costs extra",language:"en",tags:["Cybersecurity","Online safety","Privacy","Threats","Security fundamentals"],aliases:["cyber security","information security","account protection","network protection","ethical hacking","الأمن السيبراني","الامن السيبراني","امن المعلومات","حماية الحسابات","حماية الشبكات","الاختراق الاخلاقي"],ar:{title:"CS50: مقدمة في الأمن السيبراني",desc:"تعلّم حماية الحسابات والأنظمة والبيانات من خلال دروس عملية في الأمن والخصوصية والتهديدات والمخاطر. الكورس مجاني وذاتي الوتيرة.",certLabel:"شهادة CS50 مجانية بعد الحصول على 70% على الأقل في كل مسألة مطلوبة والمشروع النهائي؛ وشهادة edX الموثقة بتكلفة إضافية",tags:["أمن سيبراني", "أمان الإنترنت", "خصوصية", "تهديدات", "أساسيات الأمن"]},official:"Harvard University"},
 {id:116,track:"cybersecurity",provider:"CISCO NETWORKING ACADEMY",title:"Introduction to Cybersecurity",desc:"A free, beginner-friendly introduction to online safety, common cyber threats, privacy, and ways to protect people and organizations. Self-paced, with hands-on activities.",url:"https://www.netacad.com/ar/courses/introduction-to-cybersecurity",cert:"free",certLabel:"Free course; Cisco lists a digital badge as recognition. Check the page for current badge requirements.",language:"both",tags:["Cybersecurity","Online safety","Cyber threats","Beginner","Arabic available"],aliases:["cyber security","information security","account protection","network protection","امن سيبراني","الامن السيبراني","مقدمه في الامن السيبراني","امن المعلومات","حماية الحسابات","حماية الشبكات"],ar:{title:"مقدمة في الأمن السيبراني",desc:"مدخل مجاني مناسب للمبتدئين إلى أمان الإنترنت والتهديدات الإلكترونية الشائعة والخصوصية وطرق حماية الأفراد والمؤسسات. ذاتي الوتيرة مع أنشطة عملية.",certLabel:"الكورس مجاني؛ وتذكر Cisco شارة رقمية كتقدير. راجع الصفحة لمتطلبات الشارة الحالية.",tags:["أمن سيبراني", "أمان الإنترنت", "تهديدات إلكترونية", "مبتدئ", "العربية متاحة"]},official:"Cisco Networking Academy"},
 {id:117,track:"cybersecurity",provider:"HP LIFE",title:"Introduction to Cybersecurity Awareness",desc:"A free, self-paced course of up to 60 minutes on spotting common online threats, protecting sensitive information, and understanding cybersecurity basics.",url:"https://www.life-global.org/course/346-introduction-to-cybersecurity-awareness",cert:"free",certLabel:"Free HP LIFE certificate of completion after finishing the course",language:"en",tags:["Beginner","Digital safety","Phishing","Malware","60 minutes"],aliases:["التوعية بالامن السيبراني","التصيد الاحتيالي","التصيد","حماية البيانات","الخصوصية","البرمجيات الخبيثة"],ar:{title:"مقدمة في التوعية بالأمن السيبراني",desc:"كورس مجاني ذاتي الوتيرة مدته حتى 60 دقيقة عن اكتشاف التهديدات الإلكترونية الشائعة وحماية المعلومات الحساسة وفهم أساسيات الأمن السيبراني.",certLabel:"شهادة إتمام مجانية من HP LIFE بعد إكمال الكورس",tags:["مبتدئ", "أمان رقمي", "تصيد احتيالي", "برمجيات خبيثة", "60 دقيقة"]},official:"HP Foundation"},
 {id:118,track:"cybersecurity",provider:"IBM SKILLSBUILD",title:"Cybersecurity Fundamentals",desc:"A 7.5-hour foundational learning activity covering cyber threats, types of attacks, social engineering, risk management, cryptography, and how organizations respond to attacks.",url:"https://skillsbuild.org/digital-credentials",cert:"free",certLabel:"IBM SkillsBuild digital badge; Arabic is available. Complete the activity and claim the credential through Credly.",language:"both",tags:["Beginner","7.5 hours","Arabic","Cyber threats","Cryptography","Digital badge"],aliases:["cyber security","information security","امن المعلومات","التشفير","الهندسة الاجتماعية","حماية البيانات"],ar:{title:"أساسيات الأمن السيبراني",desc:"نشاط تعلم تأسيسي مدته 7.5 ساعة يغطي التهديدات الإلكترونية وأنواع الهجمات والهندسة الاجتماعية وإدارة المخاطر والتشفير وكيف تتعامل المؤسسات مع الهجمات.",certLabel:"شارة رقمية من IBM SkillsBuild والعربية متاحة. أكمل النشاط واستلم الشهادة عبر Credly.",tags:["مبتدئ", "7.5 ساعة", "عربي", "تهديدات إلكترونية", "تشفير", "شارة رقمية"]},official:"IBM SkillsBuild"},
 {id:119,track:"cybersecurity",provider:"IBM SKILLSBUILD",title:"Exploring Cybersecurity",desc:"A short foundational course introducing cybersecurity, its core principles, and how it helps protect people and organizations from cyberattacks.",url:"https://skillsbuild.org/learning-catalog",cert:"none",certLabel:"Free learning course; the IBM catalog does not list a completion certificate for this course",language:"en",tags:["Beginner","Foundational","1–3 hours","Cybersecurity basics"],aliases:["مقدمة في الامن السيبراني","اساسيات الامن السيبراني","الحماية من الهجمات"],ar:{title:"استكشاف الأمن السيبراني",desc:"كورس تأسيسي قصير يقدّم الأمن السيبراني ومبادئه الأساسية ودوره في حماية الأفراد والمؤسسات من الهجمات الإلكترونية.",certLabel:"كورس تعليمي مجاني؛ وكتالوج IBM لا يذكر شهادة إتمام لهذا الكورس",tags:["مبتدئ", "تأسيسي", "1–3 ساعات", "أساسيات الأمن السيبراني"]},official:"IBM SkillsBuild"},
 {id:120,track:"cybersecurity",provider:"IBM SKILLSBUILD",title:"Cybersecurity and Data",desc:"Learn cybersecurity essentials, data privacy, the impact of data breaches, the CIA triad, and security controls used to reduce threats.",url:"https://skillsbuild.org/learning-catalog",cert:"none",certLabel:"Free learning course; no completion credential is listed in the IBM catalog",language:"en",tags:["Data privacy","CIA triad","Security controls","1–3 hours"],aliases:["خصوصية البيانات","حماية البيانات","تسريب البيانات","امن المعلومات"],ar:{title:"الأمن السيبراني والبيانات",desc:"تعلّم أساسيات الأمن السيبراني وخصوصية البيانات وأثر تسريب البيانات وثلاثية CIA وضوابط الأمن المستخدمة لتقليل التهديدات.",certLabel:"كورس تعليمي مجاني؛ ولا توجد شهادة إتمام مذكورة في كتالوج IBM",tags:["خصوصية البيانات", "ثلاثية CIA", "ضوابط أمنية", "1–3 ساعات"]},official:"IBM SkillsBuild"},
 {id:121,track:"cybersecurity",provider:"IBM SKILLSBUILD",title:"Cybersecurity Fluency Pathway",desc:"An advanced IBM SkillsBuild pathway with six cybersecurity microcredentials, covering practical security concepts, scenarios, and professional skills.",url:"https://skillsbuild.org/learning-catalog/university-catalog",cert:"free",certLabel:"IBM SkillsBuild catalog lists six microcredentials; check the pathway for current prerequisites and completion requirements",language:"en",tags:["Advanced","40+ hours","Six microcredentials","Cybersecurity pathway"],aliases:["cyber security","مسار الامن السيبراني","مهارات الامن السيبراني المتقدمة"],ar:{title:"مسار إتقان الأمن السيبراني",desc:"مسار متقدم من IBM SkillsBuild يتضمن ست شهادات مصغرة في الأمن السيبراني، ويغطي مفاهيم أمنية عملية وسيناريوهات ومهارات مهنية.",certLabel:"كتالوج IBM SkillsBuild يذكر ست شهادات مصغرة؛ راجع المسار للمتطلبات الحالية وشروط الإكمال",tags:["متقدم", "أكثر من 40 ساعة", "ست شهادات مصغرة", "مسار أمن سيبراني"]},official:"IBM SkillsBuild"},
 {id:122,track:"cybersecurity",provider:"THE OPEN UNIVERSITY · OPENLEARN",title:"Introduction to Cyber Security: Stay Safe Online",desc:"A free 24-hour introductory course on malware, network security, cryptography, identity theft, risk management, and protecting your digital life.",url:"https://www.open.edu/openlearn/digital-computing/introduction-cyber-security-stay-safe-online/",cert:"free",certLabel:"Free Open University digital badge after completing the course and passing the quizzes; free statement of participation",language:"en",tags:["Beginner","24 hours","Malware","Network security","Digital badge"],aliases:["stay safe online","online safety","حماية الانترنت","التصيد الاحتيالي","الفيروسات","سرقة الهوية","التشفير"],ar:{title:"مقدمة في الأمن السيبراني: ابقَ آمنًا على الإنترنت",desc:"كورس تمهيدي مجاني مدته 24 ساعة عن البرمجيات الخبيثة وأمن الشبكات والتشفير وسرقة الهوية وإدارة المخاطر وحماية حياتك الرقمية.",certLabel:"شارة رقمية مجانية من الجامعة المفتوحة بعد إكمال الكورس والنجاح في الاختبارات؛ مع بيان مشاركة مجاني",tags:["مبتدئ", "24 ساعة", "برمجيات خبيثة", "أمن الشبكات", "شارة رقمية"]},official:"The Open University"},
 {id:123,track:"cybersecurity",provider:"FORTINET TRAINING INSTITUTE",title:"Cybersecurity and Cloud Fundamentals",desc:"An 11-hour self-paced course covering cyber threats, social engineering, malware, cryptography, network and endpoint security, and cloud security. Basic networking knowledge is recommended.",url:"https://training.fortinet.com/local/staticpage/view.php?page=library_cybersecurity-and-cloud-fundamentals",cert:"free",certLabel:"Free self-paced course and associated exam badge; optional on-demand labs may cost extra",language:"en",tags:["Intermediate","11 hours","Cloud security","Cryptography","Exam badge"],aliases:["cloud security","امن الحوسبة السحابية","الامن السحابي","حماية الشبكات"],ar:{title:"أساسيات الأمن السيبراني والسحابة",desc:"كورس ذاتي الوتيرة مدته 11 ساعة يغطي التهديدات الإلكترونية والهندسة الاجتماعية والبرمجيات الخبيثة والتشفير وأمن الشبكات والأجهزة الطرفية وأمن السحابة. يُفضّل وجود معرفة أساسية بالشبكات.",certLabel:"كورس مجاني ذاتي الوتيرة مع شارة الامتحان المرتبط به؛ والمعامل الاختيارية عند الطلب قد تكون بتكلفة إضافية",tags:["متوسط", "11 ساعة", "أمن السحابة", "تشفير", "شارة امتحان"]},official:"Fortinet"},
 {id:124,track:"cybersecurity",provider:"MICROSOFT LEARN",title:"Describe the Concepts of Cybersecurity",desc:"A free six-module beginner learning path on common attacks, cryptography, authentication, network threats, device security, and application security.",url:"https://learn.microsoft.com/en-us/training/paths/describe-basic-concepts-of-cybersecurity/",cert:"none",certLabel:"Free learning path; Microsoft does not list a certificate. An optional achievement-code request is shown on the page.",language:"en",tags:["Beginner","2 hours 17 minutes","Six modules","No prerequisites"],aliases:["مفاهيم الامن السيبراني","التشفير","المصادقة","تهديدات الشبكات","حماية التطبيقات"],ar:{title:"شرح مفاهيم الأمن السيبراني",desc:"مسار تعلم مجاني للمبتدئين من ست وحدات عن الهجمات الشائعة والتشفير والمصادقة وتهديدات الشبكات وأمن الأجهزة وأمن التطبيقات.",certLabel:"مسار تعلم مجاني؛ وMicrosoft لا تذكر شهادة. الصفحة تعرض طلب كود إنجاز اختياري.",tags:["مبتدئ", "ساعتان و17 دقيقة", "ست وحدات", "بدون متطلبات سابقة"]},official:"Microsoft"},
 {id:125,track:"cybersecurity",provider:"CISCO NETWORKING ACADEMY",title:"Ethical Hacker",desc:"A free, advanced 70-hour Cisco course on vulnerability assessment, penetration testing, exploitation, security reporting, and defensive mitigation. Prior cybersecurity knowledge and basic programming are prerequisites.",url:"https://www.netacad.com/courses/ethical-hacker?courseLang=en-US",cert:"free",certLabel:"Cisco lists a digital badge for completing the course requirements; prerequisite knowledge is required",language:"en",tags:["Advanced","70 hours","Penetration testing","Vulnerability assessment","Digital badge"],aliases:["ethical hacking","penetration testing","اختبار الاختراق","الاختراق الاخلاقي","مخترق اخلاقي"],ar:{title:"الهاكر الأخلاقي",desc:"كورس Cisco متقدم مجاني مدته 70 ساعة في تقييم الثغرات واختبار الاختراق والاستغلال وتقارير الأمن والتخفيف الدفاعي. يُشترط وجود معرفة سابقة بالأمن السيبراني وأساسيات البرمجة.",certLabel:"تذكر Cisco شارة رقمية بعد استيفاء متطلبات الكورس؛ ويُشترط وجود معرفة سابقة",tags:["متقدم", "70 ساعة", "اختبار الاختراق", "تقييم الثغرات", "شارة رقمية"]},official:"Cisco Networking Academy"}];
courses.push(
 {id:126,track:"programming",provider:"MAHARA-TECH · ITI",title:"Mastering Object-Oriented Programming (OOP) in C++",desc:"A free Arabic-language course from the Information Technology Institute that explains OOP principles in C++ with practical work, including classes, inheritance, polymorphism, and templates. Suited to learners who already know programming basics.",url:"https://maharatech.gov.eg/course/view.php?id=2206&lang=ar",cert:"free",certLabel:"Free Mahara-Tech completion certificate after meeting the course requirements; it is not a professional certification or university credit",language:"ar",tags:["C++", "OOP", "ITI", "Arabic", "Intermediate"],aliases:["cpp","cplusplus","c plus plus","object oriented programming","oop","البرمجة الشيئية","البرمجة الكائنية","برمجة كائنية"],ar:{title:"إتقان البرمجة الشيئية OOP بلغة C++",desc:"كورس مجاني بالعربي من معهد تكنولوجيا المعلومات يشرح مبادئ OOP في C++ مع تطبيقات عملية، منها الأصناف والوراثة وتعدد الأشكال والقوالب. مناسب بعد تعلم أساسيات البرمجة.",certLabel:"شهادة إتمام مجانية من Mahara-Tech بعد إكمال متطلبات الكورس؛ ليست شهادة مهنية أو رصيدًا جامعيًا",tags:["C++", "سي بلس بلس", "OOP", "ITI", "عربي", "مستوى متوسط"]},official:"Information Technology Institute (ITI) · Mahara-Tech"},
 {id:127,track:"programming",provider:"CODDY TECH",title:"Learn C++ interactively | Coddy",desc:"A free Arabic-language path for beginners where you write real code in the browser, with lessons, challenges, quizzes, and projects. The Coddy certificate is verifiable, but it is a platform completion certificate, not a professional accreditation.",url:"https://coddy.tech/landing/ar/cpp",cert:"free",certLabel:"Free verifiable Coddy completion certificate; not a professional certification or academic accreditation",language:"ar",tags:["C++", "Beginner", "Interactive", "Projects", "Platform certificate"],aliases:["cpp","cplusplus","c plus plus","برمجة سي بلس بلس","كورس سي بلس بلس"],ar:{title:"تعلم C++ تفاعليًا | Coddy",desc:"مسار مجاني للمبتدئين بالعربي، يكتب فيه المتعلم كودًا حقيقيًا داخل المتصفح مع دروس وتحديات واختبارات ومشاريع. شهادة Coddy قابلة للتحقق، لكنها شهادة إتمام من المنصة وليست اعتمادًا مهنيًا.",certLabel:"شهادة إتمام مجانية قابلة للتحقق من Coddy؛ ليست شهادة مهنية أو اعتمادًا أكاديميًا",tags:["C++", "سي بلس بلس", "مبتدئ", "تفاعلي", "مشاريع", "شهادة منصة"]},official:"Coddy Tech"},
 {id:128,track:"programming",provider:"CODDY TECH",title:"Learn C# interactively | Coddy",desc:"A free Arabic-language path for beginners that teaches C# by writing and running code and solving challenges and projects in the browser. The certificate is verifiable from Coddy, but it is a platform completion certificate, not an accredited qualification.",url:"https://coddy.tech/landing/ar/csharp",cert:"free",certLabel:"Free verifiable Coddy completion certificate; not a professional certification or academic accreditation",language:"ar",tags:["C#", "Beginner", "Interactive", "Projects", "Platform certificate"],aliases:["csharp","c sharp","سي شارب","برمجة سي شارب","كورس سي شارب"],ar:{title:"تعلم C# تفاعليًا | Coddy",desc:"مسار مجاني بالعربي للمبتدئين يعلّم C# من خلال كتابة وتشغيل الكود وحل التحديات والمشاريع داخل المتصفح. الشهادة قابلة للتحقق من Coddy، لكنها شهادة إتمام من المنصة وليست مؤهلًا معتمدًا.",certLabel:"شهادة إتمام مجانية قابلة للتحقق من Coddy؛ ليست شهادة مهنية أو اعتمادًا أكاديميًا",tags:["C#", "سي شارب", "مبتدئ", "تفاعلي", "مشاريع", "شهادة منصة"]},official:"Coddy Tech"},
 {id:129,track:"programming",provider:"MAHARA-TECH · ITI",title:"Learn HTML and CSS",desc:"A free Arabic-language course on building and styling web pages, from HTML and CSS basics to responsive layouts and animations. Taught by the executive technical director at the Information Technology Institute.",url:"https://maharatech.gov.eg/course/view.php?id=36&lang=ar",cert:"free",certLabel:"Free Mahara-Tech completion certificate after meeting the course requirements; it is not a professional certification or university credit",language:"ar",tags:["HTML", "CSS", "Web design", "Web development", "Responsive", "CSS animations", "Arabic"],aliases:["html","html5","css","css3","صفحات الويب","انشاء صفحات الويب","بناء صفحات الويب","تنسيق المواقع","تنسيق صفحات الويب","web development","front end"],ar:{title:"تعلم HTML وCSS",desc:"كورس مجاني بالعربي لبناء صفحات الويب وتنسيقها، من أساسيات HTML وCSS إلى التخطيطات المتجاوبة والتحريكات. يقدمه المدير التقني التنفيذي بمعهد تكنولوجيا المعلومات.",certLabel:"شهادة إتمام مجانية من Mahara-Tech بعد إكمال متطلبات الكورس؛ ليست شهادة مهنية أو رصيدًا جامعيًا",tags:["HTML", "CSS", "تصميم مواقع", "تطوير الويب", "متجاوب", "تحريكات CSS", "عربي"]},official:"Information Technology Institute (ITI) · Mahara-Tech"},
 {id:130,track:"programming",provider:"MAHARA-TECH · ITI",title:"Learn JavaScript",desc:"A free Mahara-Tech course on JavaScript basics and building interactive pages, covering functions, objects, the DOM, events, and JSON. Knowledge of HTML and CSS is required.",url:"https://maharatech.gov.eg/course/view.php?id=741&lang=ar",cert:"free",certLabel:"Free Mahara-Tech completion certificate after meeting the course requirements; it is not a professional certification or university credit",language:"ar",tags:["JavaScript", "DOM", "Web development", "Arabic", "ITI"],aliases:["javascript","java script","js","جافا سكريبت","جافاسكريبت","جافا سكربت","web development","front end"],ar:{title:"تعلم JavaScript",desc:"كورس مجاني من مهارة-تك لتعلم أساسيات JavaScript وتطوير صفحات تفاعلية، مع الدوال والكائنات وDOM والأحداث وJSON. يشترط معرفة HTML وCSS.",certLabel:"شهادة إتمام مجانية من Mahara-Tech بعد إكمال متطلبات الكورس؛ ليست شهادة مهنية أو رصيدًا جامعيًا",tags:["JavaScript", "JS", "جافاسكريبت", "DOM", "تطوير الويب", "عربي", "ITI"]},official:"Information Technology Institute (ITI) · Mahara-Tech"},
 {id:131,track:"programming",provider:"MAHARA-TECH · ITI",title:"Modern JavaScript: ES6 and beyond",desc:"A free Arabic-language course that goes deeper into modern JavaScript and the ES6+ features. Suited to learners who have mastered JavaScript basics.",url:"https://maharatech.gov.eg/course/view.php?id=791&lang=ar",cert:"free",certLabel:"Free Mahara-Tech completion certificate after meeting the course requirements; it is not a professional certification or university credit",language:"ar",tags:["JavaScript", "ES6", "Intermediate", "Arabic"],aliases:["javascript","java script","js","جافا سكريبت","جافاسكريبت","es6","modern javascript"],ar:{title:"JavaScript الحديثة: ES6 وما بعدها",desc:"كورس مجاني بالعربي للتعمق في JavaScript الحديثة وميزات ES6 وما بعدها. مناسب بعد إتقان أساسيات JavaScript.",certLabel:"شهادة إتمام مجانية من Mahara-Tech بعد إكمال متطلبات الكورس؛ ليست شهادة مهنية أو رصيدًا جامعيًا",tags:["JavaScript", "ES6", "JS", "جافاسكريبت", "متوسط", "عربي"]},official:"Information Technology Institute (ITI) · Mahara-Tech"},
 {id:132,track:"cybersecurity",provider:"MAHARA-TECH · ITI",title:"Cybersecurity Academy for Beginners",desc:"A free ITI path that builds cybersecurity foundations, with foundational-level materials available in Arabic. The path targets university students in computing and communications engineering; additional requirements apply for the ITI certificate through partner certificates.",url:"https://maharatech.gov.eg/local/academy/cybersecurity-beginners.php?lang=ar",cert:"free",certLabel:"ITI completion certificate after finishing the path; eligibility and partner-certificate requirements apply",language:"both",tags:["Cybersecurity", "Training path", "Arabic available at the foundational level", "ITI", "Completion certificate"],aliases:["cybersecurity","cyber security","cyber","information security","الامن السيبراني","امن سيبراني","امن المعلومات","سايبر","اختبار الاختراق","الاختراق الاخلاقي"],ar:{title:"أكاديمية الأمن السيبراني للمبتدئين",desc:"مسار مجاني من ITI لتأسيس مهارات الأمن السيبراني، وتتوفر مواد المستوى التأسيسي بالعربية. المسار موجّه لطلاب الجامعات في تخصصات الحاسب وهندسة الاتصالات؛ وتوجد متطلبات إضافية لشهادة ITI عبر شهادات الشركاء.",certLabel:"شهادة إتمام من ITI بعد استكمال المسار؛ الأهلية ومتطلبات شهادات الشركاء تنطبق",tags:["Cybersecurity", "الأمن السيبراني", "مسار تدريبي", "عربي متاح للمستوى التأسيسي", "ITI", "شهادة إتمام"]},official:"Information Technology Institute (ITI) · Mahara-Tech"},
 {id:133,track:"cybersecurity",provider:"MCIT + CISCO · BASIC ICT",title:"Safe Digital Society Initiative: Cybersecurity Certificate",desc:"A free initiative from the Egyptian Ministry of Communications and Information Technology in partnership with Cisco. After passing the exams for the chosen package you can earn a certificate accredited by both; the Introduction to Cybersecurity content is available in Arabic, while most initiative materials are in English and registration happens in stages.",url:"https://www.basicict.gov.eg/faqCis.aspx",cert:"free",certLabel:"Certificate accredited by MCIT and Cisco after passing the exams; registration follows the initiative's stages, and Arabic is available for the introduction course only",language:"both",tags:["Cybersecurity", "MCIT", "Cisco", "Accredited certificate", "Arabic for the introduction course"],aliases:["cybersecurity","cyber security","cyber","information security","الامن السيبراني","امن المعلومات","مبادرة مجتمع رقمي امن","شهادة وزارة الاتصالات","cisco","حماية البيانات"],ar:{title:"مبادرة مجتمع رقمي آمن: شهادة الأمن السيبراني",desc:"مبادرة مجانية من وزارة الاتصالات المصرية بالشراكة مع Cisco. بعد اجتياز اختبارات الحزمة المختارة يمكن الحصول على شهادة معتمدة من الجهتين؛ محتوى مقدمة الأمن السيبراني متاح بالعربية، بينما معظم مواد المبادرة بالإنجليزية والتسجيل يكون على مراحل.",certLabel:"شهادة معتمدة من وزارة الاتصالات وCisco بعد اجتياز الاختبارات؛ التسجيل حسب مراحل المبادرة، والعربية متاحة لمقرر المقدمة فقط",tags:["Cybersecurity", "الأمن السيبراني", "MCIT", "Cisco", "شهادة معتمدة", "العربية لمقرر المقدمة"]},official:"Egyptian Ministry of Communications and Information Technology (MCIT) · Cisco"},
 {id:134,track:"ai",provider:"NVIDIA DLI",title:"Generative AI Explained",desc:"A free two-hour, no-coding introduction to generative AI concepts, applications, challenges and opportunities.",url:"https://courses.nvidia.com/courses/course-v1:DLI+S-FX-07+V1/",cert:"check",certLabel:"Check the NVIDIA course page for certificate details before you enroll.",language:"en",tags:["Beginner","2 hours","No coding","Generative AI"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"شرح الذكاء الاصطناعي التوليدي",desc:"مدخل مجاني مدته ساعتان وبدون برمجة إلى مفاهيم الذكاء الاصطناعي التوليدي وتطبيقاته وتحدياته وفرصه.",certLabel:"راجع صفحة كورس NVIDIA لتفاصيل الشهادة قبل التسجيل.",tags:["مبتدئ", "ساعتان", "بدون برمجة", "ذكاء اصطناعي توليدي"]},official:"NVIDIA Deep Learning Institute"},
 {id:135,track:"ai",provider:"NVIDIA DLI",title:"Building a Brain in 10 Minutes",desc:"A short free course on how neural networks learn from data, including the math behind a single neuron.",url:"https://courses.nvidia.com/courses/course-v1:DLI+T-FX-01+V1/about",cert:"check",certLabel:"Check the NVIDIA course page for certificate details before you enroll.",language:"en",tags:["Beginner","10 minutes","Neural networks","Python"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"بناء عقل في 10 دقائق",desc:"كورس مجاني قصير عن كيفية تعلم الشبكات العصبية من البيانات، بما يشمل الرياضيات وراء عصبون واحد.",certLabel:"راجع صفحة كورس NVIDIA لتفاصيل الشهادة قبل التسجيل.",tags:["مبتدئ", "10 دقائق", "شبكات عصبية", "Python"]},official:"NVIDIA Deep Learning Institute"},
 {id:136,track:"ai",provider:"NVIDIA DLI",title:"Augmenting LLMs Using Retrieval Augmented Generation",desc:"A one-hour free introduction to retrieval augmented generation (RAG) and how it improves large language model answers.",url:"https://courses.nvidia.com/courses/course-v1:NVIDIA+S-FX-16+v1/",cert:"check",certLabel:"Check the NVIDIA course page for certificate details before you enroll.",language:"en",tags:["1 hour","RAG","LLMs","LangChain"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"تحسين النماذج اللغوية الكبيرة بالاسترجاع المعزز (RAG)",desc:"مدخل مجاني مدته ساعة إلى الاسترجاع المعزز (RAG) وكيف يحسّن إجابات النماذج اللغوية الكبيرة.",certLabel:"راجع صفحة كورس NVIDIA لتفاصيل الشهادة قبل التسجيل.",tags:["ساعة واحدة", "RAG", "نماذج لغوية كبيرة", "LangChain"]},official:"NVIDIA Deep Learning Institute"},
 {id:137,track:"ai",provider:"NVIDIA DLI",title:"Building RAG Agents for LLMs",desc:"An eight-hour free, hands-on course on building and deploying LLM agent systems with retrieval; basic Python is needed.",url:"https://courses.nvidia.com/courses/course-v1:DLI+S-FX-15+V1/",cert:"check",certLabel:"Check the NVIDIA course page for certificate details before you enroll.",language:"en",tags:["Intermediate","8 hours","RAG","LLM agents","Python"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"بناء وكلاء RAG للنماذج اللغوية الكبيرة",desc:"كورس مجاني تطبيقي مدته ثماني ساعات في بناء ونشر أنظمة وكلاء تعتمد على النماذج اللغوية الكبيرة مع الاسترجاع؛ ويحتاج إلى معرفة أساسية بلغة Python.",certLabel:"راجع صفحة كورس NVIDIA لتفاصيل الشهادة قبل التسجيل.",tags:["متوسط", "8 ساعات", "RAG", "وكلاء نماذج لغوية", "Python"]},official:"NVIDIA Deep Learning Institute"},
 {id:138,track:"ai",provider:"NVIDIA DLI",title:"Getting Started with AI on Jetson Nano",desc:"An eight-hour free project course on building and training an image classification model on the NVIDIA Jetson Nano.",url:"https://courses.nvidia.com/courses/course-v1:DLI+S-RX-02+V2/about",cert:"free",certLabel:"NVIDIA lists a certificate for this free course; passing the course assessment is required.",language:"en",tags:["Beginner","8 hours","PyTorch","Jetson Nano","Hardware needed"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"البدء مع الذكاء الاصطناعي على Jetson Nano",desc:"كورس مشروع مجاني مدته ثماني ساعات في بناء وتدريب نموذج تصنيف صور على جهاز NVIDIA Jetson Nano.",certLabel:"تذكر NVIDIA شهادة لهذا الكورس المجاني؛ ويشترط النجاح في تقييم الكورس.",tags:["مبتدئ", "8 ساعات", "PyTorch", "Jetson Nano", "يلزم جهاز"]},official:"NVIDIA Deep Learning Institute"},
 {id:139,track:"ai",provider:"NVIDIA DLI",title:"Building Video AI Applications at the Edge on Jetson Nano",desc:"An eight-hour free course on building DeepStream video analytics applications with TensorRT and Python.",url:"https://courses.nvidia.com/courses/course-v1:DLI+S-IV-02+V2/about",cert:"free",certLabel:"NVIDIA lists a certificate for this free course; passing the course assessment is required.",language:"en",tags:["Intermediate","8 hours","Computer vision","DeepStream","Jetson Nano"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"بناء تطبيقات فيديو بالذكاء الاصطناعي على Jetson Nano",desc:"كورس مجاني مدته ثماني ساعات في بناء تطبيقات تحليل فيديو باستخدام DeepStream وTensorRT وPython.",certLabel:"تذكر NVIDIA شهادة لهذا الكورس المجاني؛ ويشترط النجاح في تقييم الكورس.",tags:["متوسط", "8 ساعات", "رؤية حاسوبية", "DeepStream", "Jetson Nano"]},official:"NVIDIA Deep Learning Institute"},
 {id:140,track:"ai",provider:"NVIDIA DLI",title:"Disaster Risk Monitoring Using Satellite Imagery",desc:"An eight-hour free project course on building a deep learning pipeline for flood detection from satellite images.",url:"https://courses.nvidia.com/courses/course-v1:DLI+S-ES-01+V1/",cert:"free",certLabel:"NVIDIA lists a certificate for this free course; passing the course assessment is required.",language:"en",tags:["Intermediate","8 hours","Computer vision","Satellite imagery"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"مراقبة مخاطر الكوارث باستخدام صور الأقمار الصناعية",desc:"كورس مشروع مجاني مدته ثماني ساعات في بناء منظومة تعلم عميق لاكتشاف الفيضانات من صور الأقمار الصناعية.",certLabel:"تذكر NVIDIA شهادة لهذا الكورس المجاني؛ ويشترط النجاح في تقييم الكورس.",tags:["متوسط", "8 ساعات", "رؤية حاسوبية", "صور الأقمار الصناعية"]},official:"NVIDIA Deep Learning Institute"},
 {id:141,track:"ai",provider:"NVIDIA DLI",title:"Accelerate Data Science Workflows with Zero Code Changes",desc:"A one-hour free course on speeding up pandas, scikit-learn and NetworkX workflows on GPUs with NVIDIA RAPIDS.",url:"https://courses.nvidia.com/courses/course-v1:DLI+T-DS-03+V1/",cert:"check",certLabel:"Check the NVIDIA course page for certificate details before you enroll.",language:"en",tags:["1 hour","Data science","RAPIDS","Python"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"تسريع مسارات عمل علوم البيانات بدون تغيير الكود",desc:"كورس مجاني مدته ساعة في تسريع مسارات عمل pandas وscikit-learn وNetworkX على وحدات GPU باستخدام NVIDIA RAPIDS.",certLabel:"راجع صفحة كورس NVIDIA لتفاصيل الشهادة قبل التسجيل.",tags:["ساعة واحدة", "علوم البيانات", "RAPIDS", "Python"]},official:"NVIDIA Deep Learning Institute"},
 {id:142,track:"programming",provider:"NVIDIA DLI",title:"An Even Easier Introduction to CUDA",desc:"A one-hour free introduction to writing parallel CUDA C++ kernels that run on NVIDIA GPUs.",url:"https://courses.nvidia.com/courses/course-v1:DLI+T-AC-01+V1/about",cert:"check",certLabel:"Check the NVIDIA course page for certificate details before you enroll.",language:"en",tags:["1 hour","CUDA C++","GPU programming"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"مقدمة أسهل إلى CUDA",desc:"مدخل مجاني مدته ساعة إلى كتابة أنوية CUDA C++ متوازية تعمل على وحدات GPU من NVIDIA.",certLabel:"راجع صفحة كورس NVIDIA لتفاصيل الشهادة قبل التسجيل.",tags:["ساعة واحدة", "CUDA C++", "برمجة GPU"]},official:"NVIDIA Deep Learning Institute"},
 {id:143,track:"cybersecurity",provider:"NVIDIA DLI",title:"Digital Fingerprinting with Morpheus",desc:"A one-hour free course on using the NVIDIA Morpheus AI framework to detect unusual user and machine behavior in security logs.",url:"https://courses.nvidia.com/courses/course-v1:DLI+T-DS-02+V1/about",cert:"check",certLabel:"Check the NVIDIA course page for certificate details before you enroll.",language:"en",tags:["1 hour","AI for security","Threat detection","Morpheus"],aliases:["nvidia","dli","نيفيديا","نفيديا","انفيديا","نفيديا"],ar:{title:"البصمة الرقمية باستخدام Morpheus",desc:"كورس مجاني مدته ساعة في استخدام إطار NVIDIA Morpheus لاكتشاف السلوك غير المعتاد للمستخدمين والأجهزة في سجلات الأمن.",certLabel:"راجع صفحة كورس NVIDIA لتفاصيل الشهادة قبل التسجيل.",tags:["ساعة واحدة", "ذكاء اصطناعي للأمن", "اكتشاف التهديدات", "Morpheus"]},official:"NVIDIA Deep Learning Institute"},
);
window.FCU_COURSES = courses;

const institutions=[
  ["H","Harvard University","Free CS50 courses in computer science, AI, web development, and cybersecurity.","https://cs50.harvard.edu/","كورسات CS50 مجانية في علوم الحاسب والذكاء الاصطناعي وتطوير الويب والأمن السيبراني."],
 ["K","Kaggle","Short practical lessons in data science and machine learning.","https://www.kaggle.com/learn","دروس عملية قصيرة في علم البيانات وتعلم الآلة."],
 ["I","IBM SkillsBuild","Free learning resources and eligible digital credentials.","https://skillsbuild.org/learning-catalog","مصادر تعلم مجانية وشهادات رقمية متاحة وفق الشروط."],
 ["A","Anthropic","Official Claude courses and learning resources.","https://academy.claude.com/courses","كورسات ومصادر تعلم رسمية لموديل Claude."],
 ["DFF","Dubai Future Foundation","One Million Prompters: free AI and prompt literacy program.","https://dub.ai/en/omp/","One Million Prompters: برنامج مجاني في الذكاء الاصطناعي وهندسة الأوامر."],
 ["EAI","Elements of AI","Free courses on AI basics and building AI methods.","https://www.elementsofai.com/","كورسات مجانية في أساسيات الذكاء الاصطناعي وبناء أساليبه."],
 ["G","Google for Developers","Machine learning course with interactive exercises and LLM modules.","https://developers.google.com/machine-learning/crash-course","كورس تعلم الآلة بتمارين تفاعلية ووحدات عن النماذج اللغوية الكبيرة."],
 ["HF","Hugging Face","Free learning resources on NLP and large language models.","https://huggingface.co/learn/llm-course/chapter1/1","مصادر تعلم مجانية في معالجة اللغة الطبيعية والنماذج اللغوية الكبيرة."],
 ["FAST","fast.ai","Free practical courses and books for deep learning.","https://course.fast.ai/","كورسات وكتب عملية مجانية للتعلم العميق."],
 ["MS","Microsoft","Free AI curricula and cybersecurity learning paths with clear credential details.","https://learn.microsoft.com/en-us/training/paths/describe-basic-concepts-of-cybersecurity/","مناهج مجانية في الذكاء الاصطناعي ومسارات تعلم في الأمن السيبراني بتفاصيل واضحة عن الشهادات."],
 ["OU","The Open University · OpenLearn","Free online courses, including cyber safety with a free badge and statement of participation.","https://www.open.edu/openlearn/digital-computing/introduction-cyber-security-stay-safe-online/","كورسات مجانية عبر الإنترنت، منها السلامة الرقمية بشارة مجانية وشهادة مشاركة."],
 ["FT","Fortinet Training Institute","Free self-paced cybersecurity courses; optional on-demand labs may cost extra.","https://training.fortinet.com/local/staticpage/view.php?page=library_cybersecurity-and-cloud-fundamentals","كورسات أمن سيبراني مجانية بالتعلم الذاتي؛ وقد تكلف المعامل الاختيارية رسومًا إضافية."],
 ["AWS","AWS Skill Builder","Free digital learning and the Generative AI Practitioner Cloud Quest.","https://skillbuilder.aws/learn/5YB3FCEE1H/aws-cloud-quest-generative-ai-practitioner/26A81MG83V","تعلم رقمي مجاني وبرنامج AWS Cloud Quest للذكاء الاصطناعي التوليدي."],
 ["OAI","OpenAI Academy","Free, self-paced courses and badges for practical AI skills.","https://academy.openai.com/public/courses","كورسات وشارات مجانية بالتعلم الذاتي لمهارات الذكاء الاصطناعي العملية."],
 ["U","The American University in Cairo","English-learning opportunities and program information.","https://www.aucegypt.edu/academics/free-english-courses","فرص لتعلم اللغة الإنجليزية ومعلومات عن البرامج."],
 ["HP","HP LIFE","Free business and digital skills learning resources.","https://www.life-global.org/","مصادر تعلم مجانية في الأعمال والمهارات الرقمية."],
 ["UH","University of Helsinki","Free programming courses with course certificates and optional university credits.","https://fullstackopen.com/en/","كورسات برمجة مجانية بشهادات إتمام وساعات جامعية اختيارية."],
 ["FCC","freeCodeCamp","Free project-based programming paths with free verified certifications.","https://www.freecodecamp.org/learn/","مسارات برمجة مجانية قائمة على المشاريع بشهادات موثقة مجانية."],
  ["CISCO","Cisco Networking Academy","Free self-paced programming, networking, and cybersecurity courses with course credentials.","https://www.netacad.com/courses/all-courses","كورسات مجانية بالتعلم الذاتي في البرمجة والشبكات والأمن السيبراني بشهادات إتمام."],
  ["CPPI","C++ Institute","Free self-paced C++ learning; the CPE professional certification exam is paid.","https://cppinstitute.org/cpp-essentials-1","تعلم C++ مجاني بالتعلم الذاتي؛ وامتحان CPE المهني مدفوع."]];
institutions.push(
 ["ITI","Mahara-Tech · ITI","Free Arabic programming and cybersecurity learning with course completion certificates; some tracks have eligibility or partner requirements.","https://maharatech.gov.eg/","تعلم عربي مجاني في البرمجة والأمن السيبراني بشهادات إتمام؛ وبعض المسارات لها شروط أهلية أو شروط شركاء."],
 ["CODDY","Coddy Tech","Free interactive coding courses with verifiable platform completion certificates; not accredited professional qualifications.","https://coddy.tech/landing/ar","كورسات برمجة تفاعلية مجانية بشهادات إتمام قابلة للتحقق من المنصة؛ وليست مؤهلات مهنية معتمدة."],
 ["MCIT","Egyptian MCIT + Cisco · Basic ICT","Free digital learning initiative; successful exam candidates can receive certificates approved by MCIT and Cisco.","https://www.basicict.gov.eg/faqCis.aspx","مبادرة تعلم رقمي مجانية؛ ومن ينجح في الامتحان قد يحصل على شهادات معتمدة من وزارة الاتصالات وCisco."],
 ["NV","NVIDIA Deep Learning Institute","Free self-paced AI, data science and accelerated-computing courses; certificates are offered for select courses.","https://www.nvidia.com/en-us/training/find-training/?Free+Courses=Free","كورسات مجانية بالتعلم الذاتي في الذكاء الاصطناعي وعلم البيانات والحوسبة المتسارعة؛ والشهادات متاحة لبعض الكورسات."],
);
const translations={
 ar:{theLibrary:"المكتبة",learningLibrary:"مكتبة التعلم",trustedSources:"مصادر موثوقة",noSurprises:"بدون مفاجآت",behind:"وراء المشروع",creator:"عن المشروع",heroAi:"الذكاء الاصطناعي",heroAiSub:"فكّر بلا حدود",heroEn:"مهارات الإنجليزية",heroEnSub:"تحدّث بثقة",fCert:"النوع",fLang:"اللغة",fLevel:"المستوى",fLength:"المدة",certAll:"كل أنواع الشهادات",certPaid:"شهادة أو امتحان مدفوع",certCheck:"راجع الشروط",langAll:"كل اللغات",langEn:"إنجليزي",langAr:"عربي",langBoth:"لغات متعددة",visit:"زيارة الموقع الرسمي",phone:"الهاتف",email:"البريد",feedback:"للملاحظات والاقتراحات",workspace:"مساحة العمل",home:"الرئيسية",institutions:"المؤسسات",certificates:"معلومات الشهادات",discover:"اكتشف",about:"تعرف علينا",note:"تعلم من مصادر موثوقة، بدون رسوم",eyebrow:"بداية رحلتك القادمة من هنا",heroTitle:"المعرفة مجانية.<br><em>ومستقبلك لا يُقدّر بثمن.</em>",heroText:"اكتشف كورسات مختارة في الذكاء الاصطناعي والإنجليزية والبرمجة والأمن السيبراني من مؤسسات موثوقة، بدون دفع مقابل الوصول للمحتوى.",explore:"استكشف الكورسات",meet:"عن المشروع",proof:"طريق أذكى للتعلم، بدون تكلفة.",startExplore:"ابدأ الاستكشاف",chooseTrack:"اختر المجال وابدأ رحلتك التعليمية.",aiDesc:"افهم التكنولوجيا التي تشكل المستقبل.",enDesc:"طور مهاراتك للدراسة والعمل.",programming:"كورسات البرمجة",programmingDesc:"تعلّم لغات برمجة مختلفة من مصادر عالمية مع شهادة مجانية واضحة الشروط.",aiTitle:"كورسات الذكاء الاصطناعي",aiSubtitle:"اكتشف فرص التعلم في الذكاء الاصطناعي.",englishTitle:"كورسات اللغة الإنجليزية",englishSubtitle:"طور لغتك الإنجليزية من خلال فرص التعلم المتاحة.",programmingTitle:"كورسات البرمجة",programmingSubtitle:"تعلم لغات برمجة متنوعة من جامعات ومؤسسات عالمية، مع توضيح شروط كل شهادة مجانية.",cybersecurity:"الأمن السيبراني",cybersecurityDesc:"تعلّم مبادئ حماية الحسابات والبيانات من تهديدات الإنترنت.",cybersecurityTitle:"كورسات الأمن السيبراني",cybersecuritySubtitle:"ابدأ بأساسيات حماية حساباتك وبياناتك، واكتشف التهديدات الرقمية وطرق التعامل معها.",browseTrack:"استكشف القسم",officialOnly:"روابط رسمية من الجهات المقدمة",institutionsTitle:"تعلم من المصدر.",institutionsText:"مجموعة بداية من منصات التعلم الرسمية. قد تختلف الإتاحة وشروط الشهادات حسب كل كورس.",certTitle:"اعرف ما ستحصل عليه.",certText:"مجانية الكورس لا تعني تلقائيًا أن الشهادة مجانية. نفرّق بين المحتوى وإثبات الإتمام والترقيات المدفوعة.",freeCert:"شهادة أو شارة مجانية",freeCertText:"الجهة المقدمة توضح أن شهادة الإتمام أو الشارة الرقمية متاحة دون تكلفة، مع مراعاة المتطلبات المذكورة.",noCert:"بدون شهادة",noCertText:"المحتوى متاح للتعلم، لكن لا توجد شهادة إتمام معلنة لهذا الكورس.",conditions:"توجد شروط",conditionsText:"قد تُطلب أهلية أو اختبارات أو حضور أو طلب منفصل. راجع شروط الجهة المقدمة.",policyTitle:"قاعدة إدراج الكورسات",policyText:"الكورسات التي تتطلب دفعًا للحصول على الشهادة لن نعرضها كفرص شهادات مجانية بالكامل. راجع الموقع الرسمي دائمًا للتأكد من الشروط الحالية.",founderRole:"التعلم المجاني صار أسهل",aboutText:"يهدف آرديس إلى تسهيل الوصول لفرص تعلم مفيدة ومجانية، مع توضيح شروط الشهادات.",contact:"للتواصل",privacyHint:"بيانات التواصل ظاهرة للعامة لأن الموقع مخصص للنشر العام.",footerLine:"صُنع للعقول الفضولية، بالمعرفة المجانية.",searchPlaceholder:"ابحث في كل المسارات — لغة أو موضوع أو كورس أو جهة..."},
 en:{theLibrary:"THE LIBRARY",learningLibrary:"LEARNING LIBRARY",trustedSources:"TRUSTED SOURCES",noSurprises:"NO SURPRISES",behind:"BEHIND THE PROJECT",creator:"ABOUT THE PROJECT",heroAi:"Artificial Intelligence",heroAiSub:"Think beyond limits",heroEn:"English Skills",heroEnSub:"Speak with confidence",fCert:"Type",fLang:"Language",fLevel:"Level",fLength:"Length",certAll:"All certificate types",certPaid:"Paid certificate / exam",certCheck:"Check conditions",langAll:"All languages",langEn:"English",langAr:"Arabic",langBoth:"Multiple languages",visit:"VISIT OFFICIAL WEBSITE",phone:"PHONE",email:"EMAIL",feedback:"For feedback and suggestions",workspace:"WORKSPACE",home:"Home",institutions:"Institutions",certificates:"Certificates Info",discover:"DISCOVER",about:"About Us",note:"Curated learning. Zero tuition.",eyebrow:"YOUR NEXT CHAPTER STARTS HERE",heroTitle:"Knowledge is free.<br><em>Your future is priceless.</em>",heroText:"Explore carefully selected AI, English, programming, and cybersecurity courses from trusted institutions — without paying for access.",explore:"Explore courses",meet:"About the project",proof:"A smarter way to learn, without the price tag.",startExplore:"Start exploring",chooseTrack:"Choose a learning track and find your next course.",aiDesc:"Understand the technology shaping tomorrow.",enDesc:"Build practical skills for study and work.",programming:"Programming Courses",programmingDesc:"Learn different programming languages from global providers with clear free certificate requirements.",aiTitle:"AI Courses",aiSubtitle:"Explore artificial intelligence learning opportunities.",englishTitle:"English Courses",englishSubtitle:"Improve your English through these learning opportunities.",programmingTitle:"Programming Courses",programmingSubtitle:"Learn a range of programming languages through global universities and institutions, with the free certificate requirements made clear.",cybersecurity:"Cybersecurity",cybersecurityDesc:"Learn how to protect accounts and data from online threats.",cybersecurityTitle:"Cybersecurity Courses",cybersecuritySubtitle:"Build essential skills in protecting your accounts and data, and learn about common digital threats.",browseTrack:"BROWSE TRACK",officialOnly:"Official provider links only",institutionsTitle:"Learn from the source.",institutionsText:"A starting list of official learning platforms. Availability and certificate terms can vary by course.",certTitle:"Know what you’re earning.",certText:"A free course does not automatically mean a free certificate. We separate access, completion proof, and paid upgrades.",freeCert:"Free certificate / badge",freeCertText:"The provider states that a completion certificate or digital badge is available at no cost, subject to any listed requirements.",noCert:"No certificate",noCertText:"The learning content is available, but no completion certificate is advertised for that course.",conditions:"Conditions apply",conditionsText:"Eligibility, assessments, attendance, regional access, or a separate application may be required. Read the provider’s terms.",policyTitle:"Our listing rule",policyText:"Courses with paid-only certificates are not presented as fully free certificate opportunities. Always open the official provider page to confirm current terms.",founderRole:"Free learning, made easier.",aboutText:"Ardisce makes it easier to find useful free learning opportunities and understand certificate conditions.",contact:"CONTACT",privacyHint:"Contact details are displayed publicly because this is a public website.",footerLine:"Built for curious minds. Powered by free knowledge.",searchPlaceholder:"Search all tracks — a language, topic, course, or provider..."}
};
Object.assign(translations.ar,{
 welcomeEyebrow:"أهلاً بيك في مساحة للتعلّم",welcomeTitle:"ابدأ رحلتك التعليمية من هنا.",welcomeText:"اكتشف كورسات مجانية في الذكاء الاصطناعي والإنجليزية والبرمجة والأمن السيبراني من مصادر موثوقة.",welcomeEnter:"ادخل الموقع وابدأ التعلّم",welcomeNote:"كورسات مفيدة. شروط شهادات واضحة. استكشف مجانًا.",
 behind:"من نحن",meet:"عن المشروع",creator:"عن المشروع",founderRole:"التعلم المجاني صار أسهل",aboutProject:"عن المشروع",projectPurpose:"التعلم المجاني صار أسهل",aboutText:"يهدف آرديس إلى تسهيل الوصول لفرص تعلم مفيدة ومجانية. استكشف مصادر موثوقة، وقارن مسارات التعلم، واعرف شروط الشهادة قبل التسجيل.",aboutTag1:"الذكاء الاصطناعي والتقنية",aboutTag2:"التعلم المستمر",aboutTag3:"المعرفة المفتوحة",feedback:"للملاحظات والاقتراحات والأسئلة",
 aboutFocus1Title:"تعلّم من مصادر موثوقة",aboutFocus1Text:"روابط تعليمية من مؤسسات وجهات معروفة.",aboutFocus2Title:"اعرف الشروط بوضوح",aboutFocus2Text:"اعرف إذا كانت الشهادة مجانية أو مدفوعة أو لها شروط.",aboutFocus3Title:"خلّي التعلم متاحًا",aboutFocus3Text:"وقت أقل في البحث، ووقت أكتر في تطوير مهاراتك."
});
Object.assign(translations.en,{
 welcomeEyebrow:"A NEW WAY TO LEARN",welcomeTitle:"Welcome to your next learning journey.",welcomeText:"Explore free courses in AI, English, programming, and cybersecurity from trusted learning providers.",welcomeEnter:"Enter the website",welcomeNote:"Useful courses. Clear certificate details. Always free to explore.",
 behind:"ABOUT US",meet:"About the project",creator:"ABOUT THE PROJECT",founderRole:"Free learning, made easier.",aboutProject:"ABOUT THE PROJECT",projectPurpose:"Free learning, made easier.",aboutText:"Ardisce makes it easier to find useful learning opportunities without course fees. Browse trusted providers, compare learning paths, and check certificate conditions before you enroll.",aboutTag1:"AI & Technology",aboutTag2:"Continuous Learning",aboutTag3:"Open Knowledge",feedback:"For feedback, suggestions, or questions",
 aboutFocus1Title:"Learn from trusted sources",aboutFocus1Text:"Find learning links from recognized institutions and course providers.",aboutFocus2Title:"Know the terms",aboutFocus2Text:"See whether certificates are free, paid, or subject to conditions.",aboutFocus3Title:"Keep learning open",aboutFocus3Text:"Spend less time searching and more time building useful skills."
});
let currentPage="home",language="en",pendingCourseRender=0;
const $=s=>document.querySelector(s);
function showPage(page,keep){currentPage=page;try{sessionStorage.setItem("fc-page",page)}catch(e){}document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));const target=page==="certificates"?"institutions":(["ai","english","programming","cybersecurity"].includes(page)?"catalog":page);$("#page-"+target).classList.add("active");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#crumb").textContent=page==="ai"?translations[language].aiTitle:page==="english"?translations[language].englishTitle:page==="programming"?translations[language].programmingTitle:page==="cybersecurity"?translations[language].cybersecurityTitle:page==="about"?(language==="ar"?"تعرف علينا":"About Us"):page==="institutions"?(language==="ar"?"المؤسسات":"Institutions"):page==="certificates"?(language==="ar"?"معلومات الشهادات":"Certificates Info"):(language==="ar"?"الرئيسية":"Home");if(["ai","english","programming","cybersecurity"].includes(page)){const copy={ai:[translations[language].aiTitle,translations[language].aiSubtitle],english:[translations[language].englishTitle,translations[language].englishSubtitle],programming:[translations[language].programmingTitle,translations[language].programmingSubtitle],cybersecurity:[translations[language].cybersecurityTitle,translations[language].cybersecuritySubtitle]}[page];$("#catalogTitle").textContent=copy[0];$("#catalogSubtitle").textContent=copy[1];const gkey=gridKey(page);if(gkey!==lastRenderKey){if(restoreGrid(gkey)){lastRenderKey=gkey;}else{const renderVersion=++pendingCourseRender;showCourseSkeletons();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(renderVersion===pendingCourseRender&&currentPage===page)renderCourses()}));}}}$("#sidebar").classList.remove("open");document.body.classList.remove("menu-open");if(!keep)window.scrollTo({top:0,behavior:"smooth"});watch($(".page.active"))}
/* Course text follows the site language. English is the base data and every
   course carries an `ar` block with the same fields in Arabic. `language` says
   what the course itself is taught in: "ar", "en" or "both". */
Object.assign(translations.en,{enterSiteCta:"Enter the website",brandTag:"LEARN MORE. PAY NOTHING.",tagline:"Learn more. Pay nothing.",docTitle:"Ardisce — Learn More. Pay Nothing.",trackAiShort:"AI",trackEnShort:"English",trackProgShort:"Programming",trackCyberShort:"Cybersecurity",openLearning:"OPEN LEARNING",openMenu:"Open menu",toggleTheme:"Toggle theme",aboutArdisce:"About Ardisce",chooseTrackAria:"Choose a learning track",courseFilters:"Course filters"});
Object.assign(translations.en,{levelAll:"All levels",levelBeginner:"Beginner",levelIntermediate:"Intermediate",levelAdvanced:"Advanced",levelNone:"Level not stated",lenAll:"Any length",lenShort:"Under 2 hours",lenMedium:"2–6 hours",lenLong:"Over 6 hours",lenNone:"Length not listed",levelChip:"Level",lengthChip:"Length",related:"Related courses",details:"Details & related",notStated:"Not stated",notListed:"Not listed",certificate:"Certificate",approx:"About"});
Object.assign(translations.ar,{enterSiteCta:"ادخل الموقع",brandTag:"تعلّم أكثر. بدون رسوم.",tagline:"تعلّم أكثر. بدون رسوم.",docTitle:"آرديس — تعلّم أكثر. بدون رسوم.",trackAiShort:"الذكاء الاصطناعي",trackEnShort:"الإنجليزية",trackProgShort:"البرمجة",trackCyberShort:"الأمن السيبراني",openLearning:"تعلّم مفتوح",openMenu:"افتح القائمة",toggleTheme:"بدّل الوضع الليلي والنهاري",aboutArdisce:"عن آرديس",chooseTrackAria:"اختر مجال التعلم",courseFilters:"فلاتر الكورسات"});
Object.assign(translations.ar,{levelAll:"كل المستويات",levelBeginner:"مبتدئ",levelIntermediate:"متوسط",levelAdvanced:"متقدم",levelNone:"المستوى غير مذكور",lenAll:"أي مدة",lenShort:"أقل من ساعتين",lenMedium:"من ساعتين إلى 6 ساعات",lenLong:"أكثر من 6 ساعات",lenNone:"المدة غير مذكورة",levelChip:"المستوى",lengthChip:"المدة",related:"كورسات قريبة",details:"تفاصيل وكورسات قريبة",notStated:"غير مذكور",notListed:"غير مذكورة",certificate:"الشهادة",approx:"حوالي"});
/* Level and length come from the course's own tags, plus the real lesson
   lengths when the course plays inside the site. Nothing is invented: a course
   whose tags never state a level or a length is left as "not stated". */
function courseLevel(c){const text=normalizeSearch([...c.tags,...(c.ar?c.ar.tags:[])].join(" "));if(/متقدم|advanced/.test(text))return"advanced";if(/متوسط|intermediate/.test(text))return"intermediate";if(/مبتدئ|beginner/.test(text))return"beginner";return"none"}
/* How long a course runs, and how many lessons it has. Both numbers live in
   js/lessons-index.js so the catalog does not have to download the full lesson
   list (js/lessons-data.js, about 18 KB) just to print "About 12 h". Inside the
   player the full data is there and is used as the fallback. */
function lessonCount(id){const idx=window.FC_LESSONS_INDEX;if(idx&&idx[id])return idx[id].n||0;const d=window.FC_LESSONS&&window.FC_LESSONS[id];return d&&d.lessons?d.lessons.length:0}
function lessonMinutes(id){const idx=window.FC_LESSONS_INDEX;if(idx&&idx[id]&&typeof idx[id].m==="number")return idx[id].m;const d=window.FC_LESSONS&&window.FC_LESSONS[id];if(!d||!d.lessons||!d.lessons.length)return 0;let total=0;d.lessons.forEach(l=>{const parts=String(l.dur||"").split(":").map(Number);if(parts.length===3)total+=parts[0]*60+parts[1]+parts[2]/60;else if(parts.length===2)total+=parts[0]+parts[1]/60});return Math.round(total)}
function tagMinutes(c){let best=0;c.tags.forEach(t=>{const s=String(t).toLowerCase();let mins=0;const h=s.match(/(\d+(?:\.\d+)?)\s*(?:[–-]\s*(\d+(?:\.\d+)?)\s*)?\+?\s*(?:hours?|hrs?|h)\b/);if(h)mins=parseFloat(h[2]||h[1])*60;const m=s.match(/(\d+(?:\.\d+)?)\s*(?:minutes?|mins?)\b/);if(m)mins+=parseFloat(m[1]);if(!mins){if(/ساعتان/.test(s))mins=120;const arh=s.match(/(\d+)\s*(ساعة|ساعات)/);if(arh)mins=Math.max(mins,parseFloat(arh[1])*60);const arm=s.match(/(\d+)\s*(دقيقة|دقائق)/);if(arm)mins=Math.max(mins,parseFloat(arm[1]))}if(mins>best)best=mins});return Math.round(best)}
function courseMinutes(c){return lessonMinutes(c.id)||tagMinutes(c)}
function courseLength(c){const m=courseMinutes(c);if(!m)return"none";if(m<120)return"short";if(m<=360)return"medium";return"long"}
function minutesLabel(m){if(!m)return"";const ar=language==="ar";if(m<60)return m+(ar?" دقيقة":" min");const h=Math.round(m/60*10)/10;return(ar?"حوالي ":"About ")+h+(ar?" ساعة":" h")}
function levelLabel(c){const lv=courseLevel(c);if(lv==="none")return"";return translations[language]["level"+(lv.charAt(0).toUpperCase()+lv.slice(1))]}
function levelChip(c){const lv=courseLevel(c);if(lv==="none")return"";const lbl=levelLabel(c);const v=courseCopy(c);if([...(v.tags||[]),...(c.tags||[])].some(t=>normalizeSearch(t)===normalizeSearch(lbl)))return"";return `<span class="course-chip level-${lv}">${lbl}</span>`}
function lengthChip(c){const m=courseMinutes(c);if(!m)return"";return `<span class="course-chip">${minutesLabel(m)}</span>`}
function relatedCourses(c){const pool=courses.filter(x=>x.track===c.track&&x.id!==c.id);const mine=new Set([...c.tags,...(c.ar?c.ar.tags:[])].map(normalizeSearch));const score=x=>{let s=0;[...x.tags,...(x.ar?x.ar.tags:[])].forEach(t=>{if(mine.has(normalizeSearch(t)))s++});if(x.provider===c.provider)s+=2;return s};return pool.map(x=>[score(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(pair=>pair[1])}
function toggleCourseDetail(btn){const card=btn.closest(".course-card"),c=courses.find(x=>x.id===Number(btn.dataset.more)),box=card&&card.querySelector(".course-detail");if(!c||!box)return;const open=box.hidden;if(open&&!box.dataset.ready){const ar=language==="ar",t=translations[language],v=courseCopy(c);const rel=relatedCourses(c).map(r=>{const rv=courseCopy(r),hasPlayer=!!(window.FC_LESSONS&&window.FC_LESSONS[r.id]);const href=hasPlayer?`learn.html?course=${r.id}&lang=${language}`:r.url;const attrs=hasPlayer?"":` target="_blank" rel="noopener noreferrer"`;return `<a class="related-card" href="${href}"${attrs}><span>${r.provider}</span><b>${rv.title}</b><small>${minutesLabel(courseMinutes(r))||t.notListed}</small></a>`}).join("");box.innerHTML=`<div class="detail-row"><span>${t.levelChip}</span><b>${levelLabel(c)||t.notStated}</b></div><div class="detail-row"><span>${t.lengthChip}</span><b>${minutesLabel(courseMinutes(c))||t.notListed}</b></div><div class="detail-row"><span>${t.certificate}</span><b>${v.certLabel}</b></div><p class="detail-tags">${v.tags.map(tag=>`<span>${tag}</span>`).join("")}</p><div class="related-head">${t.related}</div><div class="related-row">${rel}</div>`;box.dataset.ready="1"}box.hidden=!open;btn.setAttribute("aria-expanded",String(open));const mark=btn.querySelector("b");if(mark)mark.textContent=open?"−":"+"}
function courseCopy(c){return language==="ar"&&c.ar?Object.assign({},c,c.ar):c}
function langBadge(c){if(c.language!=="ar"&&c.language!=="both")return "";const ar=language==="ar";const label=c.language==="ar"?(ar?"بالعربي":"ARABIC"):(ar?"عربي + إنجليزي":"ARABIC + ENGLISH");return `<span class="lang-badge ${c.language==="ar"?"taught-ar":"multi"}">${label}</span>`}
window.FCU_courseCopy=courseCopy;
function certStatus(c){if(c==="free")return `<span class="status free">${language==="ar"?"شهادة مجانية":"FREE CERTIFICATE"}</span>`;if(c==="none")return `<span class="status">${language==="ar"?"بدون شهادة":"NO CERTIFICATE"}</span>`;if(c==="paid")return `<span class="status">${language==="ar"?"الشهادة مدفوعة":"PAID CERTIFICATE"}</span>`;return `<span class="status">${language==="ar"?"راجع الشروط":"CHECK CONDITIONS"}</span>`}
const searchAliasGroups=[["html","html5","markup","صفحات الويب","صفحات ويب","انشاء صفحات الويب","بناء صفحات الويب"],["css","css3","style sheets","تنسيق صفحات الويب","تنسيق المواقع","ستايل"],["javascript","java script","js","جافا سكريبت","جافاسكريبت","جافا سكربت"],["c","لغة سي","لغة c"],["c++","cpp","cplusplus","c plus plus","سي بلس بلس"],["c#","csharp","c sharp","سي شارب"],["python","بايثون"],["java","جافا"],["typescript","ts","تايب سكريبت","تايبسكريبت"],["sql","database","databases","قواعد البيانات","قواعد بيانات"],["web development","web design","frontend","front end","html","css","javascript","تطوير الويب","تطوير المواقع","تطوير تطبيقات الويب","برمجة الويب","فرونت اند","واجهات المواقع"],["cybersecurity","cyber security","cyber","information security","امن المعلومات","الامن السيبراني","امن سيبراني","الامن الالكتروني","الامن الرقمي","امن الانترنت","مقدمه في الامن السيبراني","سايبر","سيبر"],["phishing","spear phishing","التصيد","التصيد الاحتيالي","التصيد الالكتروني","تصيد احتيالي"],["ethical hacking","ethical hacker","penetration testing","vulnerability assessment","اختبار الاختراق","الاختراق الاخلاقي","اختراق اخلاقي","مخترق اخلاقي"],["privacy","data privacy","data protection","حماية البيانات","خصوصية البيانات","الخصوصية"],["online safety","digital safety","account protection","حماية الحسابات","امان الانترنت","السلامة الرقمية"],["malware","virus","viruses","البرمجيات الخبيثة","الفيروسات","برمجيات خبيثة"],["network security","network protection","حماية الشبكات","امن الشبكات"],["cloud security","امن الحوسبة السحابية","الامن السحابي"],["cryptography","encryption","التشفير","التشفير الرقمي"]];
function arCount(n,one,two,few,many){if(n===1)return one;if(n===2)return two;if(n>=3&&n<=10)return `${n} ${few}`;return `${n} ${many}`}
function normalizeSearch(value){return String(value).normalize("NFKC").toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\p{L}\p{N}+#]+/gu," ").trim().replace(/\s+/g," ")}
function expandSearch(query){const normalized=normalizeSearch(query),terms=new Set(normalized?[normalized]:[]);if(!normalized)return[];const padded=` ${normalized} `,javaScriptAliases=["javascript","java script","js","جافا سكريبت","جافاسكريبت","جافا سكربت"].map(normalizeSearch),isJavaScriptQuery=javaScriptAliases.some(alias=>padded.includes(` ${alias} `));for(const group of searchAliasGroups){const aliases=group.map(normalizeSearch),isPlainJavaGroup=aliases.includes("java")||aliases.includes(normalizeSearch("جافا"));if(isPlainJavaGroup&&isJavaScriptQuery)continue;if(aliases.some(alias=>padded.includes(` ${alias} `))){aliases.forEach(alias=>terms.add(alias))}}return[...terms]}
function showCourseSkeletons(){const grid=$("#courseGrid");gridSignature="";grid.setAttribute("aria-busy","true");grid.innerHTML=Array.from({length:4},()=>`<article class="course-skeleton" aria-hidden="true"><div class="skeleton-meta"><span class="skeleton-block short"></span><span class="skeleton-block badge"></span></div><span class="skeleton-block title"></span><span class="skeleton-block text"></span><span class="skeleton-block text medium"></span><div class="skeleton-tags"><span class="skeleton-block tag"></span><span class="skeleton-block tag"></span><span class="skeleton-block tag"></span></div><span class="skeleton-block link"></span></article>`).join("")}
function watchLink(c){const n=lessonCount(c.id);if(!n)return "";const ar=language==="ar";const label=ar?`شاهد ${arCount(n,"درسًا واحدًا","درسين","دروس","درسًا")} هنا`:`Watch ${n} ${n===1?"lesson":"lessons"} here`;const hint=ar?"بمشغّل يوتيوب داخل الموقع":"Inside the site, YouTube player";return `<a class="course-watch" href="learn.html?course=${c.id}&lang=${language}"><span class="cw-play" aria-hidden="true"><svg class="play" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.4v13.2L19 12z"/></svg></span><span class="cw-text"><b>${label}</b><small>${hint}</small></span><span class="cw-arrow" aria-hidden="true">›</span></a>`}
/* ---------- the catalog grid ----------
   A track can hold 23 courses, and the page used to build every card - title,
   description, tags, chips, details panel, watch link - before the first one
   appeared. Cards are now built twelve at a time: the first twelve straight
   away, the next twelve when the reader scrolls near the bottom. The number
   above the grid is still the full count of matches, so nothing on screen
   overstates or understates what the filters found. */
const CARD_CHUNK=12;
let gridList=[],gridPainted=0,gridSignature="",gridSentinel=null,gridWatcher=null;
/* The grid a track was left with, kept per filter state, so coming back to a
   track he has already seen does not rebuild twenty-seven cards. Keyed by the
   same signature renderCourses uses, plus the language. */
let lastRenderKey="",gridHTMLCache=new Map();
function gridKey(page){const q=$("#searchInput"),c=$("#certFilter"),l=$("#langFilter"),lv=$("#levelFilter"),ln=$("#lengthFilter"),pr=$("#priceFilter");return [page,q?q.value:"",c?c.value:"all",l?l.value:"all",lv?lv.value:"all",ln?ln.value:"all",pr?pr.value:"all",language].join("\u0001")}
function restoreGrid(key){const html=gridHTMLCache.get(key);if(html==null)return false;const grid=$("#courseGrid");if(!grid)return false;if(gridWatcher){gridWatcher.disconnect();gridWatcher=null}gridSentinel=null;gridList=[];gridPainted=0;gridSignature="";grid.innerHTML=html;grid.setAttribute("aria-busy","false");grid.querySelectorAll("[data-more]").forEach(function(b){b.addEventListener("click",function(){toggleCourseDetail(b)})});return true}

function courseCardHTML(c){const v=courseCopy(c);return `<article class="course-card" data-course-id="${c.id}"><div class="course-meta"><span class="provider">${c.provider}</span><span class="course-meta-badges">${langBadge(c)}${certStatus(c.cert)}</span></div><h3>${v.title}</h3><p>${v.desc}</p><div class="course-tags">${v.tags.map(t=>`<span>${t}</span>`).join("")}</div><div class="course-chips">${levelChip(c)}${lengthChip(c)}</div><button class="course-more" type="button" data-more="${c.id}" aria-expanded="false"><span>${language==="ar"?"تفاصيل وكورسات قريبة":"Details & related"}</span><b aria-hidden="true">+</b></button><div class="course-detail" hidden></div>${watchLink(c)}<a class="course-link" href="${c.url}" target="_blank" rel="noopener noreferrer"><span>${v.certLabel}</span><b><svg class="arw" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8"/></svg></b></a></article>`}

function paintCardChunk(){const grid=$("#courseGrid");if(!grid)return;const slice=gridList.slice(gridPainted,gridPainted+CARD_CHUNK);if(!slice.length)return;const holder=document.createElement("div");holder.innerHTML=slice.map(courseCardHTML).join("");const cards=[...holder.children];cards.forEach((card,i)=>{card.classList.add("reveal");card.style.setProperty("--i",Math.min(i,8));grid.insertBefore(card,gridSentinel);const btn=card.querySelector("[data-more]");if(btn)btn.addEventListener("click",()=>toggleCourseDetail(btn));card.classList.add("in")});gridPainted+=cards.length;if(gridPainted>=gridList.length&&gridSentinel){if(gridWatcher)gridWatcher.disconnect();gridSentinel.remove();gridSentinel=null;if(lastRenderKey){gridHTMLCache.set(lastRenderKey,grid.innerHTML);if(gridHTMLCache.size>8){gridHTMLCache.delete(gridHTMLCache.keys().next().value)}}}}

function renderCourses(){
 if(window.performance&&performance.mark)performance.mark("fcu-catalog-start");
 const track=["ai","english","programming","cybersecurity"].includes(currentPage)?currentPage:"ai",q=$("#searchInput").value,terms=expandSearch(q),prefix=terms.length===1,cert=$("#certFilter").value,lang=$("#langFilter").value;
 const levelEl=$("#levelFilter"),lenEl=$("#lengthFilter"),level=levelEl?levelEl.value:"all",length=lenEl?lenEl.value:"all";
 const searching=terms.length>0;
 const list=courses.filter(c=>{const searchable=` ${normalizeSearch([c.title,c.provider,c.desc,c.official,...c.tags,...(c.aliases||[]),...(c.ar?[c.ar.title,c.ar.desc,...c.ar.tags]:[])].join(" "))} `;return (searching||c.track===track)&&(!terms.length||terms.some(term=>searchable.includes(prefix&&term.length>=2?` ${term}`:` ${term} `)))&&(cert==="all"||c.cert===cert)&&(lang==="all"||c.language===lang||c.language==="both")&&(level==="all"||courseLevel(c)===level)&&(length==="all"||courseLength(c)===length)});
 const countText=language==="ar"?arCount(list.length,"كورس واحد","كورسان","كورسات","كورسًا"):`${list.length} ${list.length===1?"COURSE":"COURSES"}`;
 $("#resultCount").textContent=searching?(language==="ar"?`${countText} · كل المسارات`:`${countText} · ALL TRACKS`):countText;
 /* The same filters asked twice in a row (a select changed back to where it
    was) keep the grid that is already on screen instead of rebuilding it. */
 const signature=[track,q,cert,lang,level,length].join("\u0001");
 if(signature===gridSignature)return;
 gridSignature=signature;lastRenderKey=gridKey(track);
 const courseGrid=$("#courseGrid");
 courseGrid.setAttribute("aria-busy","false");
 if(gridWatcher){gridWatcher.disconnect();gridWatcher=null}
 gridList=list;gridPainted=0;
 if(!list.length){courseGrid.innerHTML=`<div class="empty-state">${language==="ar"?"لا توجد نتائج مطابقة. جرّب بحثًا آخر أو غيّر الفلاتر.":"No matching courses. Try another search or filter."}</div>`;gridSentinel=null;return}
 courseGrid.innerHTML="";
 gridSentinel=document.createElement("div");
 gridSentinel.className="grid-sentinel";
 gridSentinel.setAttribute("aria-hidden","true");
 courseGrid.appendChild(gridSentinel);
 paintCardChunk();
 /* Scrolling near the end of the grid draws the next twelve. */
 if("IntersectionObserver" in window&&gridList.length>gridPainted){
  gridWatcher=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))paintCardChunk()},{rootMargin:"600px 0px"});
  gridWatcher.observe(gridSentinel);
 }
 if(window.performance&&performance.mark){performance.mark("fcu-catalog-ready");try{performance.measure("fcu:catalog","fcu-catalog-start","fcu-catalog-ready")}catch(e){}}
}
const ARROW='<svg class="arw" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M9 7h8v8"/></svg>';
function renderInstitutions(){$("#institutionGrid").innerHTML=institutions.map(i=>`<article class="institution-card"><div class="inst-mark">${i[0]}</div><h3>${i[1]}</h3><p>${language==="ar"&&i[4]?i[4]:i[2]}</p><a href="${i[3]}" target="_blank" rel="noopener noreferrer">${translations[language].visit}${ARROW}</a></article>`).join("")}
function setLanguage(){language=language==="en"?"ar":"en";const t=translations[language];document.documentElement.lang=language;document.documentElement.dir=language==="ar"?"rtl":"ltr";document.body.dir=language==="ar"?"rtl":"ltr";document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(t[k])el.innerHTML=t[k]});document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{const k=el.dataset.i18nPlaceholder;if(t[k])el.placeholder=t[k]});$("#langBtn").textContent=language==="ar"?"English":"عربي";$("#welcomeLangBtn").textContent=language==="ar"?"English":"عربي";document.querySelectorAll("[data-i18n-aria]").forEach(el=>{const k=el.dataset.i18nAria;if(t[k])el.setAttribute("aria-label",t[k])});document.title=t.docTitle||document.title;renderInstitutions();showPage(currentPage,true)}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showPage(b.dataset.go)));
$("#langBtn").addEventListener("click",setLanguage);
$("#welcomeLangBtn").addEventListener("click",setLanguage);
const welcomeScreen=$("#welcomeScreen"),siteContent=$("#siteContent");
$("#enterSite").addEventListener("click",()=>{
 try{sessionStorage.setItem("fc-entered","1")}catch(e){}
 welcomeScreen.classList.add("is-leaving");welcomeScreen.setAttribute("aria-hidden","true");
 const finish=()=>{if(welcomeScreen.hidden)return;welcomeScreen.hidden=true;siteContent.inert=false;$("#siteContent .brand").focus()};
 welcomeScreen.addEventListener("transitionend",finish,{once:true});setTimeout(finish,500);
});
$("#menuBtn").addEventListener("click",e=>{e.stopPropagation();document.body.classList.toggle("menu-open",$("#sidebar").classList.toggle("open"))});
document.addEventListener("click",e=>{if(document.body.classList.contains("menu-open")&&!e.target.closest("#sidebar")){$("#sidebar").classList.remove("open");document.body.classList.remove("menu-open")}});
/* Typing used to rebuild the whole grid on every keystroke. It now waits for a
   140 ms pause, and a filter change cancels the pending search so the two can
   never land out of order. */
function debounce(fn,ms){let timer=0;const wrapped=function(...args){clearTimeout(timer);timer=setTimeout(()=>fn.apply(null,args),ms)};wrapped.cancel=()=>clearTimeout(timer);return wrapped}
const searchCourses=debounce(renderCourses,140);
$("#searchInput").addEventListener("input",searchCourses);
["priceFilter","certFilter","langFilter","levelFilter","lengthFilter"].forEach(id=>$("#"+id).addEventListener("change",()=>{searchCourses.cancel();renderCourses()}));

/* ===== Motion, glass spotlight and animated theme switch ===== */
const REVEAL=".page-intro,.section-heading,.track-card,.trust-strip,.filter-bar,.results-row,.course-card,.institution-card,.cert-explain,.callout,.about-card,.contact-row";
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
function watch(root){(root||document).querySelectorAll(REVEAL).forEach(el=>{el.classList.add("reveal");el.classList.remove("in");el.style.setProperty("--i",Math.min([...el.parentElement.children].indexOf(el),8));io.observe(el)})}
document.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;const c=e.target.closest&&e.target.closest(".course-card,.institution-card,.cert-explain,.track-card");if(c){const r=c.getBoundingClientRect();c.style.setProperty("--mx",e.clientX-r.left+"px");c.style.setProperty("--my",e.clientY-r.top+"px")}});
const metaTheme=document.querySelector("meta[name=theme-color]");
/* The strip the browser paints above the page - the title bar of the installed
   app, the status bar on a phone - takes its colour from theme-color. It used
   to go brand red in light mode, so a red band sat on top of a cream page.
   It is now read from the page's own background, so the top always matches. */
function pageGround(){
 const bg=getComputedStyle(document.body).getPropertyValue("--bg").trim();
 return bg||(document.body.classList.contains("light")?"#eeeae5":"#0B0B0B");
}
/* how long the theme circle takes. Change this one number and the CSS follows:
   it is handed to the stylesheet as --theme-wipe-dur before the wipe starts. */
const WIPE_MS=1000;
function setTheme(light,btn){
 document.documentElement.style.setProperty("--theme-wipe-dur",WIPE_MS+"ms");
 const apply=()=>{document.body.classList.toggle("light",light);metaTheme.content=pageGround();btn.setAttribute("aria-pressed",light);try{localStorage.setItem("fc-theme",light?"light":"dark")}catch(e){}};
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){apply();return}
 const backdrop=document.getElementById("fxBackdrop");
 const homeGround=!!backdrop&&document.body.classList.contains("fx-home");
 let cx=window.innerWidth/2,cy=window.innerHeight/2;
 if(btn){const r=btn.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2}
 const reach=Math.ceil(Math.max(Math.hypot(cx,cy),Math.hypot(window.innerWidth-cx,cy),Math.hypot(cx,window.innerHeight),Math.hypot(window.innerWidth-cx,window.innerHeight)))+4;
 /* Away from the home ground there is no photograph to freeze: the page itself
    is what has to stay in the theme he is leaving until the circle reaches it.
    The view transition does exactly that - the browser keeps the page as it was
    painted and paints the new one over it - so the new palette is revealed
    through the growing circle instead of the whole page flipping at once. */
 if(!homeGround&&document.startViewTransition){
  const root=document.documentElement;
  root.style.setProperty("--tw-x",cx+"px");
  root.style.setProperty("--tw-y",cy+"px");
  root.style.setProperty("--tw-r",reach+"px");
  root.classList.add("theme-wipe-vt");
  try{
   const vt=document.startViewTransition(apply);
   if(vt&&vt.finished&&vt.finished.catch)vt.finished.catch(function(){});
   setTimeout(()=>root.classList.remove("theme-wipe-vt"),WIPE_MS+160);
   return;
  }catch(e){root.classList.remove("theme-wipe-vt")}
 }
 /* No view transition (or the home ground): the ground he is leaving goes over
    the page, frozen in the old theme, and the new one opens out of the switch
    he pressed: the circle is read from that button's own box at the moment of
    the click, so it starts on the button wherever the bar sits. */
 let wipe=null;
 if(homeGround){
  /* the home ground is the lit backdrop: a copy of it, frozen in the old
     theme, so the part the circle has not reached yet still looks right */
  wipe=backdrop.cloneNode(true);
  wipe.className="fx-theme-wipe";
  wipe.setAttribute("aria-hidden","true");
  wipe.removeAttribute("id");
  const from=[backdrop].concat([].slice.call(backdrop.querySelectorAll("*")));
  const to=[wipe].concat([].slice.call(wipe.querySelectorAll("*")));
  const props=["background","backgroundColor","backgroundImage","opacity","display","boxShadow","filter","color","borderColor","transform"];
  /* every value is read first and only then written. Reading and writing in one
     loop made the browser lay the page out again once per element; this is one
     pass instead of six. */
  const snap=[];
  for(let i=0;i<from.length;i++){
   const cs=getComputedStyle(from[i]),row={};
   for(let k=0;k<props.length;k++)row[props[k]]=cs[props[k]];
   snap.push(row);
  }
  for(let i=0;i<snap.length&&i<to.length;i++){
   for(let k=0;k<props.length;k++)to[i].style[props[k]]=snap[i][props[k]];
  }
 }else{
  /* no view transition available: the layer is the flat ground itself, so the
     circle still opens out of the switch */
  wipe=document.createElement("div");
  wipe.className="fx-theme-wipe";
  wipe.setAttribute("aria-hidden","true");
  const bs=getComputedStyle(document.body);
  wipe.style.backgroundColor=bs.backgroundColor;
  wipe.style.backgroundImage=bs.backgroundImage;
  wipe.style.zIndex="-1";
 }
 wipe.style.setProperty("--wx",cx+"px");
 wipe.style.setProperty("--wy",cy+"px");
 wipe.style.setProperty("--wr","0px");
 if(homeGround) backdrop.appendChild(wipe); else document.body.insertBefore(wipe,document.body.firstChild);
 document.body.classList.add("theme-anim");
 apply();
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  wipe.style.setProperty("--wr",reach+"px");
  setTimeout(()=>wipe.remove(),WIPE_MS+120);
 }));
 setTimeout(()=>document.body.classList.remove("theme-anim"),WIPE_MS);
}
$("#themeBtn").addEventListener("click",e=>setTheme(!document.body.classList.contains("light"),e.currentTarget));
try{if(localStorage.getItem("fc-theme")==="light"){document.body.classList.add("light");metaTheme.content=pageGround();$("#themeBtn").setAttribute("aria-pressed","true")}}catch(e){}
/* Coming back to this page - the phone's back gesture from a lesson, or the
   arrow on the lesson page - must land where he left, not on the welcome
   screen. The welcome screen stays for a visit that has not entered yet. */
let cameBack=false,returnPage="home",returnScroll=0;
try{
 cameBack=sessionStorage.getItem("fc-entered")==="1";
 returnPage=sessionStorage.getItem("fc-page")||"home";
 returnScroll=parseInt(sessionStorage.getItem("fc-scroll")||"0",10)||0;
}catch(e){}
/* A link straight to one page - https://ardisce.me/#about - is how another app
   or a message can point at the About page. Only the pages that exist are
   accepted, and the welcome screen is skipped so the page itself is what opens. */
const linkedPage=(location.hash||"").replace(/^#\/?/,"").toLowerCase();
if(["home","about","institutions","ai","languages","programming","cybersecurity"].indexOf(linkedPage)>-1){
 cameBack=true;returnPage=linkedPage;returnScroll=0;
}
function savePlace(){try{sessionStorage.setItem("fc-scroll",String(Math.round(window.scrollY||0)));sessionStorage.setItem("fc-page",currentPage)}catch(e){}}
function jumpTo(y){const root=document.documentElement,prev=root.style.scrollBehavior;root.style.scrollBehavior="auto";window.scrollTo(0,y);root.style.scrollBehavior=prev}
renderInstitutions();
if(cameBack){
 welcomeScreen.hidden=true;welcomeScreen.setAttribute("aria-hidden","true");siteContent.inert=false;
 showPage(returnPage,true);
 if(returnScroll>0){const started=Date.now();const putBack=()=>{jumpTo(returnScroll);if(Math.abs(window.scrollY-returnScroll)>2&&Date.now()-started<6000)setTimeout(putBack,120)};putBack()}
}else{showPage("home")}
window.addEventListener("pagehide",savePlace);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")savePlace()});

/* ---------- measuring it ----------
   Open any page with ?perf at the end of the address and the browser console
   prints how long the page and the catalog took. It costs one regular
   expression on load and nothing at all without the parameter. */
if(/[?&]perf\b/.test(location.search)&&window.performance&&performance.getEntriesByType){
 const nav=performance.getEntriesByType("navigation")[0];
 const fcu=performance.getEntriesByType("measure").find(m=>m.name==="fcu:catalog");
 const paint=performance.getEntriesByType("paint").find(p=>p.name==="first-contentful-paint");
 console.log("[FCU perf]",
  "DOM ready "+Math.round((nav&&nav.domContentLoadedEventEnd)||0)+" ms",
  "| load "+(nav?Math.round(nav.loadEventEnd):"?")+" ms",
  "| first paint "+(paint?Math.round(paint.startTime):"?")+" ms",
  "| catalog "+(fcu?Math.round(fcu.duration):"?")+" ms");
}

/* ---------- catalog filters: one compact row of chips ----------
   The four filters were <select> elements, so tapping one on a phone opened
   the browser's own white list on top of the page, and stacked up they took
   most of the first screen. The selects are still in the page and still the
   single source of truth - renderCourses() reads their value, and the
   language switch rewrites their option labels - but they are no longer
   drawn. Each one now has a chip that opens a glass menu built from that
   select's own options. Picking an item sets the select's value and fires the
   same change event a native select would, so nothing downstream changed. */
(function filterChips(){
 const bar=document.querySelector(".filter-chips");
 if(!bar)return;
 const pickers=[];
 [].forEach.call(bar.querySelectorAll(".filter-pick"),pick=>{
  const select=pick.querySelector("select"),chip=pick.querySelector(".filter-chip"),text=pick.querySelector(".chip-text");
  if(!select||!chip||!text)return;
  const menu=document.createElement("div");
  menu.className="filter-menu";
  menu.setAttribute("role","listbox");
  menu.hidden=true;
  document.body.appendChild(menu);
  pickers.push({pick,select,chip,text,menu});
 });
 if(!pickers.length)return;

 const dict=()=>translations[language]||{};
 const shortName=p=>dict()[p.text.dataset.i18n]||p.text.textContent.trim();
 const valueText=p=>{const o=p.select.options[p.select.selectedIndex];return o?o.textContent.trim():""};

 /* The chip carries a short label for the chosen value ("Free", "Under 2h"),
    so the four chips fit one row on a phone whatever is selected, while the
    menu spells every option out in full. */
 function shortValue(p){
  const option=p.select.options[p.select.selectedIndex];
  if(!option)return"";
  const ar=language==="ar";
  return (ar?option.dataset.shortAr:option.dataset.short)||option.textContent.trim();
 }
 function sync(p){
  const value=valueText(p),isDefault=p.select.value==="all";
  p.text.textContent=shortValue(p);
  p.chip.classList.toggle("is-active",!isDefault);
  p.chip.setAttribute("aria-label",shortName(p)+": "+value);
  p.chip.title=value;
  markOverflow();
 }
 function syncAll(){pickers.forEach(sync)}
 function markOverflow(){bar.classList.toggle("is-scrollable",bar.scrollWidth>bar.clientWidth+1)}

 function build(p){
  const current=p.select.value;
  const frag=document.createDocumentFragment();
  [].forEach.call(p.select.options,(option,index)=>{
   const item=document.createElement("button");
   item.type="button";
   item.className="filter-option";
   item.setAttribute("role","option");
   item.dataset.value=option.value;
   item.setAttribute("aria-selected",option.value===current?"true":"false");
   item.style.setProperty("--i",index);
   const label=document.createElement("span");
   label.textContent=option.textContent.trim();
   item.appendChild(label);
   item.insertAdjacentHTML("beforeend",'<svg class="fo-check" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"/></svg>');
   item.addEventListener("click",()=>choose(p,option.value));
   frag.appendChild(item);
  });
  p.menu.replaceChildren(frag);
 }

 /* Placed with fixed coordinates so no ancestor can clip it, and kept inside
    the window: under the chip when there is room, above it when there is not,
    and always at least 12px from every edge. */
 function place(p){
  const chipRect=p.chip.getBoundingClientRect();
  const edge=12;
  const width=Math.min(Math.max(chipRect.width,212),innerWidth-edge*2);
  p.menu.style.width=width+"px";
  p.menu.style.left="-9999px";
  p.menu.style.top="0px";
  p.menu.hidden=false;
  const height=p.menu.offsetHeight;
  const rtl=document.documentElement.dir==="rtl";
  let left=rtl?chipRect.right-width:chipRect.left;
  left=Math.max(edge,Math.min(left,innerWidth-edge-width));
  let top=chipRect.bottom+8,flip=false;
  if(top+height>innerHeight-edge){
   const above=chipRect.top-height-8;
   if(above>=edge){top=above;flip=true}
   else top=Math.max(edge,innerHeight-edge-height);
  }
  p.menu.style.left=Math.round(left)+"px";
  p.menu.style.top=Math.round(top)+"px";
  const anchor=rtl?chipRect.right-left:chipRect.left-left;
  p.menu.style.transformOrigin=Math.round(Math.max(14,Math.min(width-14,anchor+chipRect.width/2)))+"px "+(flip?"100%":"0");
 }

 let open=null,scrim=null,closeTimer=0;
 function onScroll(event){
  if(event.target&&event.target.closest&&event.target.closest(".filter-chips"))return;
  closeMenu();
 }
 function onKey(event){
  if(!open)return;
  const p=open,items=[].slice.call(p.menu.querySelectorAll(".filter-option"));
  if(!items.length)return;
  const at=items.indexOf(document.activeElement);
  if(event.key==="Escape"){event.preventDefault();closeMenu();p.chip.focus({preventScroll:true})}
  else if(event.key==="ArrowDown"||event.key==="ArrowUp"){
   event.preventDefault();
   const step=event.key==="ArrowDown"?1:-1;
   const next=at<0?(step>0?0:items.length-1):(at+step+items.length)%items.length;
   items[next].focus({preventScroll:true});
  } else if(event.key==="Tab"){closeMenu()}
 }
 function closeMenu(){
  if(!open)return;
  const p=open;
  open=null;
  p.chip.setAttribute("aria-expanded","false");
  p.menu.classList.remove("is-open");
  clearTimeout(closeTimer);
  closeTimer=setTimeout(()=>{if(!open)p.menu.hidden=true},240);
  if(scrim){
   const gone=scrim;
   scrim=null;
   gone.classList.remove("is-open");
   setTimeout(()=>gone.remove(),240);
  }
  document.removeEventListener("keydown",onKey,true);
  window.removeEventListener("scroll",onScroll,true);
  window.removeEventListener("resize",closeMenu);
 }
 function openMenu(p){
  if(open===p){closeMenu();return}
  closeMenu();
  build(p);
  /* The page scrolls smoothly on this site, so the chip is only moved when it
     is actually off screen, and the menu is measured after that - otherwise
     the menu would sit where the chip used to be. */
  const chipRect=p.chip.getBoundingClientRect();
  if(chipRect.left<4||chipRect.right>innerWidth-4||chipRect.top<4||chipRect.bottom>innerHeight-4){
   p.chip.scrollIntoView({block:"nearest",inline:"nearest",behavior:"instant"});
  }
  place(p);
  open=p;
  p.chip.setAttribute("aria-expanded","true");
  scrim=document.createElement("div");
  scrim.className="filter-scrim";
  scrim.addEventListener("click",closeMenu);
  document.body.appendChild(scrim);
  requestAnimationFrame(()=>{
   if(open!==p)return;
   place(p);
   if(scrim)scrim.classList.add("is-open");
   p.menu.classList.add("is-open");
  });
  document.addEventListener("keydown",onKey,true);
  window.addEventListener("scroll",onScroll,{capture:true,passive:true});
  window.addEventListener("resize",closeMenu);
 }
 function choose(p,value){
  if(p.select.value!==value){
   p.select.value=value;
   sync(p);
   p.select.dispatchEvent(new Event("change",{bubbles:true}));
  } else sync(p);
  closeMenu();
  p.chip.focus({preventScroll:true});
 }

 pickers.forEach(p=>{
  sync(p);
  p.chip.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();openMenu(p)});
  /* anything else that moves the select (a restored state, a future control)
     keeps the chip's label in step */
  p.select.addEventListener("change",()=>sync(p));
  /* The language switch rewrites the option labels in place, so the chip and
     an open menu follow it without a second code path. */
  new MutationObserver(()=>{sync(p);if(open===p)build(p)}).observe(p.select,{childList:true,subtree:true,characterData:true});
 });
 /* A phone narrow enough to hold only three of the four chips gets a soft
    edge on the row, so the last one reads as "more to the side" rather than
    cut off. On the widths people actually use, all four fit. */
 syncAll();
 markOverflow();
 window.addEventListener("resize",markOverflow);
 window.addEventListener("load",markOverflow);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(markOverflow);
})();

/* ===== accessibility pass 2026-12-18: the language button says what it does,
   in the language you are reading, and includes the words you can see.
   21 Dec 2026: both toggles get the same treatment - the bar's pill and the
   one on the welcome panel - so whichever one a visitor reaches, its label
   names the same language the button shows. ===== */
(function () {
  function syncOne(b) {
    if (!b) return;
    var visible = (b.textContent || "").replace(/\s+/g, " ").trim();
    if (!visible) return;
    var arabicUI = document.documentElement.lang === "ar";
    var action = arabicUI ? "\u0627\u0644\u062a\u0628\u062f\u064a\u0644 \u0625\u0644\u0649 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629" : "\u0627\u0644\u062a\u0628\u062f\u064a\u0644 \u0625\u0644\u0649 \u0627\u0644\u0639\u0631\u0628\u064a\u0629";
    var label = visible + " \u2014 " + action;
    if (b.getAttribute("aria-label") !== label) b.setAttribute("aria-label", label);
  }
  function syncLangButton() {
    syncOne(document.getElementById("langBtn"));
    syncOne(document.getElementById("welcomeLangBtn"));
  }
  document.addEventListener("DOMContentLoaded", syncLangButton);
  window.addEventListener("load", syncLangButton);
  setTimeout(syncLangButton, 600);
  setTimeout(syncLangButton, 2200);
  ["langBtn", "welcomeLangBtn"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b && window.MutationObserver) new MutationObserver(syncLangButton).observe(b, { childList: true, characterData: true, subtree: true });
  });
})();


/* ---------- the language section (22 Dec 2026) ----------
   The English track became a language section. Everything below is added at
   the end of this file on purpose: it lives in the same scope as the code
   above, so it can reuse the catalogue, the grid and the translations, and
   it overrides only the two functions that had the four old tracks written
   into them - showPage and renderCourses. */
var FC_LANG_TRACKS=["english","german","italian","french"];
Object.assign(translations.en,{trackLangShort:"Languages",languagesTitle:"Language Courses",languagesSubtitle:"Four languages in one section. Every course is free to take, and a certificate is listed as free only when the provider\u2019s own page says so.",languagesDesc:"Four languages, free courses, free certificates.",languagesNote:"Free to learn. Free certificate where the provider states it.",browseLanguage:"BROWSE LANGUAGE",languageTracks:"LANGUAGE TRACKS",langNew:"NEW",langEnglish:"English",langGerman:"German",langItalian:"Italian",langFrench:"French",langEnglishDesc:"Reading, writing, workplace English and exam-ready skills.",langGermanDesc:"Start from A1 with Deutsche Welle and university courses.",langItalianDesc:"Everyday Italian, grammar and culture from free providers.",langFrenchDesc:"From first words to advanced reading, free to take.",langEnglishCount:"10 free courses",langGermanCount:"10 free courses",langItalianCount:"7 free courses",langFrenchCount:"10 free courses",germanTitle:"German Courses",germanSubtitle:"Learn German from A1 to C1 with free courses and free certificates.",italianTitle:"Italian Courses",italianSubtitle:"Start Italian from zero with free university courses and a free certificate.",frenchTitle:"French Courses",frenchSubtitle:"French from your first words to advanced reading, with a free certificate.",welcomeText:"Explore free courses in AI, languages, programming, and cybersecurity from trusted learning providers."});
Object.assign(translations.ar,{trackLangShort:"\u0627\u0644\u0644\u063a\u0627\u062a",languagesTitle:"\u0643\u0648\u0631\u0633\u0627\u062a \u0627\u0644\u0644\u063a\u0629",languagesSubtitle:"\u0623\u0631\u0628\u0639 \u0644\u063a\u0627\u062a \u0641\u064a \u0642\u0633\u0645 \u0648\u0627\u062d\u062f. \u0643\u0644 \u0627\u0644\u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629\u060c \u0648\u0627\u0644\u0634\u0647\u0627\u062f\u0629 \u0628\u0646\u0643\u062a\u0628 \u0625\u0646\u0647\u0627 \u0645\u062c\u0627\u0646\u064a\u0629 \u0628\u0633 \u0644\u0645\u0627 \u0635\u0641\u062d\u0629 \u0627\u0644\u062c\u0647\u0629 \u0646\u0641\u0633\u0647\u0627 \u062a\u0642\u0648\u0644 \u0643\u062f\u0647.",languagesDesc:"\u0623\u0631\u0628\u0639 \u0644\u063a\u0627\u062a\u060c \u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629\u060c \u0648\u0634\u0647\u0627\u062f\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629.",languagesNote:"\u0627\u0644\u062a\u0639\u0644\u0645 \u0645\u062c\u0627\u0646\u064a. \u0648\u0627\u0644\u0634\u0647\u0627\u062f\u0629 \u0645\u062c\u0627\u0646\u064a\u0629 \u0632\u064a \u0645\u0627 \u0627\u0644\u062c\u0647\u0629 \u0628\u062a\u0642\u0648\u0644.",browseLanguage:"\u0627\u0633\u062a\u0643\u0634\u0641 \u0627\u0644\u0644\u063a\u0629",languageTracks:"\u0645\u0633\u0627\u0631\u0627\u062a \u0627\u0644\u0644\u063a\u0627\u062a",langNew:"\u062c\u062f\u064a\u062f",langEnglish:"\u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629",langGerman:"\u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064a\u0629",langItalian:"\u0627\u0644\u0625\u064a\u0637\u0627\u0644\u064a\u0629",langFrench:"\u0627\u0644\u0641\u0631\u0646\u0633\u064a\u0629",langEnglishDesc:"\u0642\u0631\u0627\u0621\u0629 \u0648\u0643\u062a\u0627\u0628\u0629 \u0648\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0645\u0647\u0646\u064a \u0648\u0645\u0647\u0627\u0631\u0627\u062a \u0644\u0644\u0627\u0645\u062a\u062d\u0627\u0646\u0627\u062a.",langGermanDesc:"\u0627\u0628\u062f\u0623 \u0645\u0646 A1 \u0645\u0639 \u062f\u0648\u064a\u062a\u0634\u0647 \u0641\u064a\u0644\u0647 \u0648\u0643\u0648\u0631\u0633\u0627\u062a \u062c\u0627\u0645\u0639\u0627\u062a.",langItalianDesc:"\u0625\u064a\u0637\u0627\u0644\u064a \u0644\u0644\u0645\u062d\u0627\u062f\u062b\u0629 \u0648\u0627\u0644\u0642\u0648\u0627\u0639\u062f \u0648\u0627\u0644\u062b\u0642\u0627\u0641\u0629 \u0645\u0646 \u062c\u0647\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629.",langFrenchDesc:"\u0645\u0646 \u0623\u0648\u0644 \u0643\u0644\u0645\u0629 \u0644\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u062a\u0642\u062f\u0645\u0629\u060c \u0645\u062c\u0627\u0646\u064b\u0627.",langEnglishCount:"\u0661\u0660 \u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629",langGermanCount:"\u0661\u0660 \u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629",langItalianCount:"\u0667 \u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629",langFrenchCount:"\u0661\u0660 \u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629",germanTitle:"\u0643\u0648\u0631\u0633\u0627\u062a \u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u0623\u0644\u0645\u0627\u0646\u064a\u0629",germanSubtitle:"\u0627\u062a\u0639\u0644\u0645 \u0623\u0644\u0645\u0627\u0646\u064a \u0645\u0646 A1 \u0644\u0640 C1 \u0628\u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629 \u0648\u0634\u0647\u0627\u062f\u0629 \u0645\u062c\u0627\u0646\u064a\u0629.",italianTitle:"\u0643\u0648\u0631\u0633\u0627\u062a \u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u0625\u064a\u0637\u0627\u0644\u064a\u0629",italianSubtitle:"\u0627\u0628\u062f\u0623 \u0625\u064a\u0637\u0627\u0644\u064a \u0645\u0646 \u0627\u0644\u0635\u0641\u0631 \u0628\u0643\u0648\u0631\u0633\u0627\u062a \u062c\u0627\u0645\u0639\u064a\u0629 \u0645\u062c\u0627\u0646\u064a\u0629 \u0648\u0634\u0647\u0627\u062f\u0629 \u0645\u062c\u0627\u0646\u064a\u0629.",frenchTitle:"\u0643\u0648\u0631\u0633\u0627\u062a \u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u0641\u0631\u0646\u0633\u064a\u0629",frenchSubtitle:"\u0641\u0631\u0646\u0633\u0627\u0648\u064a \u0645\u0646 \u0623\u0648\u0644 \u0643\u0644\u0645\u0629 \u0644\u0644\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u062a\u0642\u062f\u0645\u0629\u060c \u0628\u0634\u0647\u0627\u062f\u0629 \u0645\u062c\u0627\u0646\u064a\u0629.",welcomeText:"\u0627\u0643\u062a\u0634\u0641 \u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629 \u0641\u064a \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0648\u0627\u0644\u0644\u063a\u0627\u062a \u0648\u0627\u0644\u0628\u0631\u0645\u062c\u0629 \u0648\u0627\u0644\u0623\u0645\u0646 \u0627\u0644\u0633\u064a\u0628\u0631\u0627\u0646\u064a \u0645\u0646 \u0645\u0635\u0627\u062f\u0631 \u0645\u0648\u062b\u0648\u0642\u0629."});

/* The count on each language card is read from the catalogue itself, so it can
   never drift away from the list behind it. */
function updateLanguageCounts(){
  FC_LANG_TRACKS.forEach(function(k){
    var el=document.querySelector('.lang-card[data-go="'+k+'"] .lang-count');
    if(!el) return;
    var n=courses.filter(function(c){return c.track===k}).length;
    if(!n) return;
    el.textContent = language==="ar"
      ? (n>=3&&n<=10 ? n+" \u0643\u0648\u0631\u0633\u0627\u062a \u0645\u062c\u0627\u0646\u064a\u0629" : n+" \u0643\u0648\u0631\u0633\u064b\u0627 \u0645\u062c\u0627\u0646\u064a\u064b\u0627")
      : n+(n===1?" free course":" free courses");
  });
}

/* Inside a language the same four flags sit above the courses, so a reader can
   jump to another language without going back to the section. The flag drawings
   are borrowed from the section's own cards, so there is one copy of each. */
function updateLangSwitch(page){
  updateLanguageCounts();
  var box=$("#langSwitch"); if(!box) return;
  if(FC_LANG_TRACKS.indexOf(page)===-1){box.hidden=true;box.innerHTML="";return}
  var names={english:"langEnglish",german:"langGerman",italian:"langItalian",french:"langFrench"};
  box.innerHTML=FC_LANG_TRACKS.map(function(k){
    var src=document.querySelector('.lang-card[data-go="'+k+'"] .lang-flag');
    var flag=src?src.innerHTML:"";
    return '<button class="lang-pill'+(k===page?' active':'')+'" type="button" data-go="'+k+'"><span class="lang-flag">'+flag+'</span>'+translations[language][names[k]]+'</button>';
  }).join("");
  box.hidden=false;
  box.querySelectorAll("[data-go]").forEach(function(b){b.addEventListener("click",function(){showPage(b.dataset.go)})});
}

/* showPage and renderCourses, with the language tracks added. Same bodies as
   above; only the track lists, the breadcrumb, the titles and the language
   switch are new. */
showPage = function(page,keep){currentPage=page;try{sessionStorage.setItem("fc-page",page)}catch(e){}document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));const target=page==="certificates"?"institutions":(["ai","english","german","italian","french","programming","cybersecurity"].includes(page)?"catalog":page);$("#page-"+target).classList.add("active");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page||(FC_LANG_TRACKS.indexOf(page)>-1&&b.dataset.page==="languages")));$("#crumb").textContent=page==="languages"?translations[language].languagesTitle:page==="german"?translations[language].germanTitle:page==="italian"?translations[language].italianTitle:page==="french"?translations[language].frenchTitle:page==="ai"?translations[language].aiTitle:page==="english"?translations[language].englishTitle:page==="programming"?translations[language].programmingTitle:page==="cybersecurity"?translations[language].cybersecurityTitle:page==="about"?(language==="ar"?"تعرف علينا":"About Us"):page==="institutions"?(language==="ar"?"المؤسسات":"Institutions"):page==="certificates"?(language==="ar"?"معلومات الشهادات":"Certificates Info"):(language==="ar"?"الرئيسية":"Home");if(["ai","english","german","italian","french","programming","cybersecurity"].includes(page)){const copy={german:[translations[language].germanTitle,translations[language].germanSubtitle],italian:[translations[language].italianTitle,translations[language].italianSubtitle],french:[translations[language].frenchTitle,translations[language].frenchSubtitle],ai:[translations[language].aiTitle,translations[language].aiSubtitle],english:[translations[language].englishTitle,translations[language].englishSubtitle],programming:[translations[language].programmingTitle,translations[language].programmingSubtitle],cybersecurity:[translations[language].cybersecurityTitle,translations[language].cybersecuritySubtitle]}[page];$("#catalogTitle").textContent=copy[0];$("#catalogSubtitle").textContent=copy[1];const gkey=gridKey(page);if(gkey!==lastRenderKey){if(restoreGrid(gkey)){lastRenderKey=gkey;}else{const renderVersion=++pendingCourseRender;showCourseSkeletons();requestAnimationFrame(()=>requestAnimationFrame(()=>{if(renderVersion===pendingCourseRender&&currentPage===page)renderCourses()}));}}}$("#sidebar").classList.remove("open");document.body.classList.remove("menu-open");if(!keep)window.scrollTo({top:0,behavior:"smooth"});updateLangSwitch(page);watch($(".page.active"))};
window.showPage = showPage;

renderCourses = function(){
 if(window.performance&&performance.mark)performance.mark("fcu-catalog-start");
 const track=["ai","english","german","italian","french","programming","cybersecurity"].includes(currentPage)?currentPage:"ai",q=$("#searchInput").value,terms=expandSearch(q),prefix=terms.length===1,cert=$("#certFilter").value,lang=$("#langFilter").value;
 const levelEl=$("#levelFilter"),lenEl=$("#lengthFilter"),level=levelEl?levelEl.value:"all",length=lenEl?lenEl.value:"all";
 /* the price control: "all" is paid and free together, so the site opens the
    way it always has and the reader narrows it themselves. */
 const priceEl=$("#priceFilter"),price=priceEl?priceEl.value:"all";
 const searching=terms.length>0;
 const list=courses.filter(c=>{const searchable=` ${normalizeSearch([c.title,c.provider,c.desc,c.official,...c.tags,...(c.aliases||[]),...(c.ar?[c.ar.title,c.ar.desc,...c.ar.tags]:[])].join(" "))} `;return (searching||c.track===track)&&(!terms.length||terms.some(term=>searchable.includes(prefix&&term.length>=2?` ${term}`:` ${term} `)))&&(cert==="all"||c.cert===cert)&&(lang==="all"||c.language===lang||c.language==="both")&&(level==="all"||courseLevel(c)===level)&&(length==="all"||courseLength(c)===length)&&(price==="all"||(price==="paid"?c.paid===true:c.paid!==true))});
 const countText=language==="ar"?arCount(list.length,"كورس واحد","كورسان","كورسات","كورسًا"):`${list.length} ${list.length===1?"COURSE":"COURSES"}`;
 $("#resultCount").textContent=searching?(language==="ar"?`${countText} · كل المسارات`:`${countText} · ALL TRACKS`):countText;
 /* The same filters asked twice in a row (a select changed back to where it
    was) keep the grid that is already on screen instead of rebuilding it. */
 const signature=[track,q,cert,lang,level,length,price].join("\u0001");
 if(signature===gridSignature)return;
 gridSignature=signature;lastRenderKey=gridKey(track);
 const courseGrid=$("#courseGrid");
 courseGrid.setAttribute("aria-busy","false");
 if(gridWatcher){gridWatcher.disconnect();gridWatcher=null}
 gridList=list;gridPainted=0;
 if(!list.length){courseGrid.innerHTML=`<div class="empty-state">${language==="ar"?"لا توجد نتائج مطابقة. جرّب بحثًا آخر أو غيّر الفلاتر.":"No matching courses. Try another search or filter."}</div>`;gridSentinel=null;return}
 courseGrid.innerHTML="";
 gridSentinel=document.createElement("div");
 gridSentinel.className="grid-sentinel";
 gridSentinel.setAttribute("aria-hidden","true");
 courseGrid.appendChild(gridSentinel);
 paintCardChunk();
 /* Scrolling near the end of the grid draws the next twelve. */
 if("IntersectionObserver" in window&&gridList.length>gridPainted){
  gridWatcher=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))paintCardChunk()},{rootMargin:"600px 0px"});
  gridWatcher.observe(gridSentinel);
 }
 if(window.performance&&performance.mark){performance.mark("fcu-catalog-ready");try{performance.measure("fcu:catalog","fcu-catalog-start","fcu-catalog-ready")}catch(e){}}
};
window.renderCourses = renderCourses;

/* The projects line on the About page (25 Dec 2026). Wateen is named, and says
   it is coming - nothing more, because it is not released. */
Object.assign(translations.en,{projectsKicker:"ALSO BUILDING",projectsNote:"A new project of mine, still in the works.",comingSoon:"COMING SOON"});
Object.assign(translations.ar,{projectsKicker:"كمان بنشتغل على",projectsNote:"مشروع جديد ليا، لسه في التطوير.",comingSoon:"قريباً"});
