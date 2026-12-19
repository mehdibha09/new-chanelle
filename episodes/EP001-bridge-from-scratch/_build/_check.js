

/* ===== data.js ===== */
const script = [
  ["التحدي","عندك مشكلة","أنت هسّه عندك شاحنة وزنها 30 طن، وتريد توصلها للجهة الثانية من هذا الوادي.","بس الوادي عرضه 12 متر، وعمقه تقريباً 50 متر.","تنزل الشاحنة لجوه؟","ما أعتقد فكرة زينة.","فتجيب قطعة خشب طويلة وتحطها بين الطرفين.","بس من تطلع الشاحنة عليها، الخشب ينكسر.","فتستبدله بقطعة فولاذ.","أقوى بكثير.","بس هسّه من توصل الشاحنة للنص، الفولاذ ينحني، والشاحنة تصير أقرب لقاع الوادي مما خططنا.","فتزيد سماكة الفولاذ.","الانحناء يقل.","فتزيد السماكة أكثر.","بس هسّه صار عندك جسر ثقيل لدرجة أن جزءاً كبيراً من قوته يروح حتى يحمل نفسه.","يعني أنت دا تضيف وزن حتى تحل مشكلة الوزن.","لازم نلكى طريقة أذكى.","والمفاجأة أن الحل الأول موجود بهذي الورقة."],
  ["القناة","مقدمة القناة","أنا مهدي، وبهذي القناة نكتشف شلون يشتغل العالم من خلال محاولة بنائه بأنفسنا.","واليوم راح نبني جسر يحمل عشرات الأطنان، ابتداءً من ورقة ما تگدر تحمل حتى كتاب.","خلّينا نبدأ من الصفر."],
  ["الفكرة","اختراع القوة من دون إضافة مادة","عندك ورقة، دعامتين، وكتاب.","تمد الورقة بين الدعامتين، تحط الكتاب فوقها...","وتنهار.","فتجيب ورقتين.","بس أنت هسّه استخدمت ضعف كمية المادة.","واحنا نريد نخلي الورقة أقوى من دون ما نضيف إلها أي شي.","فتاخذ نفس الورقة، وتطويها للأعلى، وللأسفل، وللأعلى، وللأسفل.","وترجع تحطها بين الدعامتين.","نفس الورقة.","نفس الوزن.","نفس الكتاب.","بس هالمرة، بتجربتنا، الكتاب يبقى بمكانه.","ما غيّرنا المادة اللي مصنوعة منها الورقة.","غيّرنا مكان وجود المادة.","وهذا الفرق وحده ممكن يوفر علينا أطناناً من الفولاذ.","بس حتى تعرف ليش، خلّينا نسوي شي ما تگدر تسويه بالحقيقة.","ندخل لجوه الجسر."],
  ["الميكانيكا","داخل الفولاذ","من تطلع الشاحنة فوق الجسر، الجسر ينحني للأسفل.","بس الفولاذ الموجود بالأعلى دا ينضغط ويقصر.","والفولاذ الموجود بالأسفل دا يتمدد ويطول.","وبيناتهم، أكو طبقة تقريباً لا تطول ولا تقصر بسبب الانحناء.","نسميها المحور المحايد.","يعني عدنا فولاذ بالنص يساهم بمقاومة الانحناء أقل بكثير من الفولاذ الموجود بعيد عنه.","فليش نخلي كل هذي الكمية بالنص؟","ناخذ جزءاً منها ونحركه للأعلى.","وجزءاً ثاني نحركه للأسفل.","ونخلي جداراً رفيعاً يربط الاثنين.","مبروك.","أنت هسّه اخترعت واحداً من أكثر الأشكال استخداماً بالهندسة الإنشائية.","الـ I-Beam.","وباستخدام كمية فولاذ متقاربة، حصلنا على مقاومة أكبر بكثير للانحناء.","بس إذا إبعاد الفولاذ عن المنتصف يخلي العارضة أصلب، ليش ما نستمر بإبعاده؟","نخليها أعمق.","وأعمق.","وأعمق.","أوه...","هسّه ظهرت مشكلة ثانية."],
  ["الانبعاج","الفولاذ ينطوي مثل الورقة","الجدار اللي يربط الجزء العلوي بالسفلي صار طويل ورفيع.","ومن تنتقل الأحمال باتجاه الدعامات، هذا الجدار لازم يتحمل جزءاً كبيراً من قوى القص.","بس لأنّه رفيع، ممكن ينبعج ويطلع عن مستواه.","نفس الشي اللي يصير من تحاول تضغط علبة مشروبات فارغة.","المعدن نفسه ما اختفى.","بس فقد شكله المستقر.","فتضيف صفائح عمودية صغيرة، تقسّم الجدار الطويل إلى أجزاء أقصر وأكثر استقراراً.","نسميها صفائح التقوية.","هسّه العارضة تقاوم الانحناء، وجدارها صار أقل عرضة للانبعاج.","بس عدنا مشكلة ثانية.","الشاحنة مو عجلة وحدة تمشي فوق عارضة وحدة.","عدها عجلات موزعة على عرض الطريق.","فإذا وحدة من العجلات مشت هنا...","ماكو شي تحتها أصلاً."],
  ["الطريق","شلون نبني الطريق فوق الجسر؟","فتجيب عارضة ثانية.","وثالثة.","ورابعة.","وتخليها متوازية بين طرفي الوادي.","بس هسّه إذا مرت الشاحنة على جهة وحدة، العوارض القريبة منها راح تتحمل أكثر من البقية.","وممكن بعض العوارض تلتوي جانبياً.","فتربط العوارض ببعضها باستخدام عوارض عرضية وروابط تثبيت.","وتضيف فوقها بلاطة خرسانية توزّع أحمال العجلات على أكثر من عارضة.","بس لحظة.","إحنا بالبداية حاولنا نتخلص من الوزن، وهسّه دا نضيف خرسانة؟","إي، لأن الخرسانة عدها ميزة نحتاجها.","تتحمل الضغط بصورة ممتازة.","وتتذكر شنو كان يصير بالجزء العلوي من الجسر من ينحني؟","ينضغط.","فليش ما نخلي الخرسانة بالأعلى تتعامل ويا الضغط، والفولاذ بالأسفل يتعامل ويا الشد؟","بس إذا حطينا الخرسانة فوق الفولاذ مباشرة، ممكن الاثنين ينزلقون بالنسبة لبعضهم من ينحني الجسر.","فتلحم مسامير فولاذية خاصة فوق العوارض، وتصب الخرسانة حولها.","هذي المسامير تنقل القص بين المادتين وتخليهن يشتغلن سوا كمقطع مركّب.","ونضيف تسليحاً داخل الخرسانة حتى نساعدها على تحمل الشد والسيطرة على التشققات.","هسّه صار عندنا جسر حقيقي الملامح.","خلّينا نجرّب الشاحنة."],
  ["الاختبار","نجحنا... تقريباً","تطلع الشاحنة.","العجلات تضغط على البلاطة.","البلاطة توزّع الحمل على العوارض.","العوارض تنقله إلى الدعامات.","والشاحنة توصل للجهة الثانية.","ممتاز.","خلص الفيديو؟","لا.","لأن الجسر اللي بنيته يعبر 12 متر فقط.","وأنا هسّه راح أحرّك الجهة الثانية من الوادي.","24 متر.","48 متر.","100 متر.","خلّينا نشوف إذا تصميمك بعده يشتغل."],
  ["القوانين","الحجم يغيّر قوانين اللعبة","من تضاعف طول عارضة بسيطة بين دعامتين، وزنها الكلي يتضاعف إذا حافظت على نفس المقطع.","بس أكبر عزم انحناء بسبب وزنها الموزع؟","يصير أربعة أضعاف.","وإذا خليت طولها أربعة أضعاف؟","يصير ستة عشر ضعفاً.","والأغرب من هذا كله، إذا بقيت صلابة العارضة والحمل لكل متر نفسها، فضِعف المسافة ممكن يخلي الانحناء بمنتصفها يصير ستة عشر ضعفاً، ضمن نموذج الانحناء المرن البسيط.","يعني المشكلة تكبر أسرع بكثير من الجسر نفسه.","فتزيد عمق العوارض.","بس الوزن يزيد.","فتزيد كمية الفولاذ.","الوزن يزيد أكثر.","فتقرر تسوي شي مختلف.","ليش ما نحذف جزءاً كبيراً من الفولاذ أصلاً؟"],
  ["المثلثات","سر المثلثات","ناخذ عارضة فولاذية عميقة.","نحتفظ بالجزء العلوي والسفلي.","ونستبدل الجدار المصمت بالنص بمجموعة من القضبان.","هسّه صار عندنا مجموعة مستطيلات.","أخف بكثير.","بس من نحركها، وبفرض أن الوصلات مفصلية، المستطيلات تميل وتتغير أشكالها.","فتضيف قضيباً مائلاً داخل كل مستطيل.","وهسّه المستطيل صار مثلثين.","جرّب تغيّر شكل المثلث من دون ما تطوّل أو تقصّر واحداً من أضلاعه.","ما تگدر.","وهذا يخلي المثلث شكلاً مفيداً جداً ببناء الهياكل.","فتكرر المثلثات على طول الجسر، وتحصل على جسر شبكي.","بعض القضبان تشتغل بالشد.","والبعض الآخر بالضغط.","بس القضيب الطويل اللي يتعرض للضغط ممكن ينبعج قبل ما نوصل حتى إلى مقاومة مادته القصوى.","فتقصّر أطواله غير المدعومة، وتغيّر شكل مقطعه، وتضيف روابط جانبية حسب الحاجة.","وهذا السبب اللي يخليك تشوف المثلثات بالجسور، والرافعات، وأبراج الكهرباء، وحتى ببعض هياكل الطائرات.","هسّه عدنا تصميم أخف وأكثر كفاءة.","بس الوادي بعده طويل.","فليش ما نحط دعامة بالنص ونرتاح؟"],
  ["النهر","المشكلة تحت الماء","تبني عموداً بمنتصف الوادي.","وهسّه بدل ما عندك مسافة طويلة، صار عندك مسافتين أقصر.","فكرة ممتازة.","بس خلّينا نملي الوادي بالمي.","هسّه صار عندك نهر.","والنهر بيه تيار قوي، وقاعه مكوّن من رمل وطين.","تحط العمود مباشرة فوق الرمل؟","ممكن يهبط.","والمي اللي يمر حول العمود يسرّع جريان بعض التيارات المحلية، ويبدأ يشيل التربة من حول أساسه.","وحدة من أخطر المشاكل اللي تواجه جسور الأنهار.","نسميها النحر.","يعني ممكن الجسر كله يكون قوي بما يكفي...","بس الأرض اللي تحته تختفي تدريجياً.","فتستخدم أساسات عميقة، مثل الخوازيق، تنقل الأحمال إلى طبقات تربة مناسبة أو إلى الصخر، عن طريق الاحتكاك الجانبي ومقاومة الطرف.","وتحمي المنطقة المحيطة بالأساسات من النحر حسب ظروف النهر.","بس هسّه تجي سفينة.","والعمود اللي بنيته موجود بنص طريقها.","تمام.","نحذف العمود.","بس شلون راح نحمل الجسر؟"],
  ["القوس","اكتشاف القوس","طول الفيديو وإحنا نحاول نخلي الجسر مستقيماً.","بس شنو يصير إذا خلّيناه منحنياً من البداية؟","ناخذ مجموعة من القطع الحجرية، ونرتبها على شكل قوس.","من نحط وزن فوق القوس، تنتقل القوى عبر القطع باتجاه الطرفين، بصورة رئيسية عن طريق الضغط إذا كان شكل القوس مناسباً للحمل.","والحجر ممتاز بمقاومة الضغط.","ولهذا البشر قدروا يبنون جسوراً حجرية قبل ما يكون عدهم فولاذ حديث بآلاف السنين.","بس القوس ما يضغط على الأرض للأسفل فقط.","يدفع الطرفين للخارج أيضاً.","وإذا الدعامات ما تگدر تقاوم هذا الدفع، القوس ممكن ينفتح وينهار.","ومو كل موقع مناسب لبناء قوس بهذا الحجم.","فخلّينا نجرب فكرة ثانية.","إذا القوس يحمل الجسر من خلال الضغط...","شنو يصير إذا قلبنا الفكرة واستخدمنا الشد؟"],
  ["التعليق","ليش ما نعلّق الجسر؟","تجيب حبلاً.","تربط طرفيه بين جهتين.","وتعلّق وزناً بالنص.","الحبل ما يحتاج يقاوم الانحناء مثل العارضة.","هو ينقل الحمل عن طريق الشد.","فتستبدل الحبل بكابل فولاذي قوي.","وترفعه فوق برجين.","وتعلّق سطح الجسر منه باستخدام كابلات عمودية أصغر.","مبروك.","أنت هسّه بنيت الفكرة الأساسية للجسر المعلّق.","بس من تحط وزن الجسر على الكابل، الكابل راح يشد من الطرفين.","فلازم تثبّت أطرافه بمراسي ضخمة قادرة على نقل قوى الشد إلى الأرض.","وهسّه عدنا كابل لازم يتحمل وزناً هائلاً.","نصنعه قطعة فولاذ وحدة؟","تصنيعه ونقله وتركيبه راح يكون صعباً جداً.","فتصنعه من آلاف الأسلاك الفولاذية الرفيعة، تجمعها حتى تشتغل سوا.","بس عندك خيار ثاني.","بدل ما تعلّق الجسر من كابل رئيسي، تربط سطح الجسر مباشرة بالأبراج باستخدام مجموعة من الكابلات المائلة.","وهذا يسمّى الجسر المدعوم بالكابلات المائلة.","وهو التصميم اللي راح نختاره لتجربتنا الأخيرة بعد ما نوسّع النهر أكثر.","بس إذا الكابلات تگدر تتحمل كل هذا الوزن، ليش ما نخليها شبه أفقية ونستخدم أبراجاً أقصر؟"],
  ["الأبراج","لماذا الأبراج عالية جداً؟","خلّينا نعلّق وزناً بكابلين.","ونقرّب الكابلين من الوضع الأفقي.","لاحظ مؤشر الشد.","كل ما قلّت زاوية الكابل عن الأفق، زاد الشد المطلوب حتى يحمل نفس الوزن.","لأن جزءاً أصغر من قوة الشد صار يشتغل بالاتجاه العمودي.","وإذا حاولت تخلي الكابل أفقياً تماماً، ما راح تحصل منه على مركبة عمودية تحمل الوزن بهذي الوضعية.","فترفع الأبراج.","وهسّه الكابلات تگدر تحمل الوزن بكفاءة أكبر من ناحية زاويتها.","بس بناء برج أعلى يعني مواد أكثر، وتأثيرات رياح أكبر، وكلفة أعلى.","فلازم تلكى ارتفاعاً مناسباً بدل ما تستمر برفعه.","وتوزّع الكابلات على جانبي كل برج حتى تساعد على موازنة القوى.","هسّه الجسر صار قوي، والكابلات موزعة، والأبراج ثابتة.","بس أكو سؤال نسيناه من البداية.","شلون أصلاً راح نبني هذا الجسر فوق النهر...","إذا ما عدنا جسر نوصل بيه للنص؟"],
  ["البناء","بناء الجسر من دون جسر","تبني الأبراج أولاً.","وبعدين تركّب أول قطعة من سطح الجسر يم البرج.","تربطها بكابل.","تركّب قطعة ثانية بالجهة المقابلة.","وتربطها بكابل ثاني.","وبعدين قطعة من هنا.","وقطعة من هنا.","يمين.","يسار.","يمين.","يسار.","حتى تحافظ على توازن الأحمال أثناء البناء قدر الإمكان.","وتستمر أجزاء الجسر بالتقدم فوق المي من الجهتين، من دون ما تحتاج سقالات تسند كل المسافة من الأسفل.","إلى أن تبقى فجوة صغيرة بالنص.","ترفع آخر قطعة.","تضبط مواقع الطرفين.","وتربطهم ببعض.","وهسّه صار عندك طريق متصل من بداية النهر إلى نهايته.","لكن تخيّل تسوي كل هذا بالشتاء...","وبعدين يجي الصيف."],
  ["الحرارة","الجسر يكبر بالصيف","الشمس تسخّن الفولاذ.","والفولاذ يتمدد.","جسر فولاذي طوله كيلومتر، إذا تغيرت درجة حرارة مادته أربعين درجة مئوية، ممكن يتغير طوله الحر بحوالي 48 سنتيمتراً.","تقريباً نص متر!","فإذا ثبّت الجسر بطريقة تمنعه من الحركة تماماً، ممكن تتولد داخله إجهادات حرارية كبيرة.","فتستخدم مساند تسمح بحركات محسوبة.","وتضيف فواصل تمدد بالمواقع المناسبة.","وتعرف هذا الصوت اللي تسمعه من تعبر بالسيارة فوق بعض الجسور؟","تك... تك.","مرات هذا صوت عجلاتك وهي تعبر فوق فاصل يسمح للجسر يتمدد وينكمش.","هسّه حلّينا مشكلة الشمس.","بس الشمس مو الشي الوحيد الموجود بالسماء.","أكو هوا."],
  ["الهواء","الهواء يستطيع إسقاط جسر","من تهب الرياح على الجسر، مو شرط تدفعه للجانب فقط.","حسب شكل سطح الجسر، ممكن تولّد قوى ترفعه أو تخليه يلتوي.","والأسوأ؟","أن حركة الجسر نفسها ممكن تغيّر تدفق الهواء حوله، بطريقة تزيد حركته أكثر وأكثر.","وهذا أحد أنواع عدم الاستقرار الهوائي اللي ممكن يكون خطيراً جداً.","وبسنة 1940، انهار جسر تاكوما ناروز بأمريكا بعد ما تعرض لاهتزازات التواءية متزايدة بفعل الرياح.","فشلون تمنع هذا الشي؟","تغيّر شكل حواف سطح الجسر حتى يمر الهواء حوله بطريقة أفضل.","وتزيد مقاومته للالتواء عند الحاجة.","وتختبر نماذج منه داخل نفق هوائي.","وبعض التصاميم تستخدم مخمّدات تساعد على تقليل الاهتزازات.","يعني حتى الجسر، وهو ثابت بمكانه، يحتاج أحياناً نفكر بتصميمه الهوائي مثل ما نفكر بالطائرة.","بس عدنا عدو أخير.","ما تگدر تشوفه وهو يشتغل.","الوقت."],
  ["الزمن","الجسر يتعب أيضاً","خذ مشبك ورق معدني.","اثنيه مرة واحدة.","ممكن ما ينكسر.","اثنيه مرة ثانية.","وثالثة.","واستمر بنفس الحركة.","بالنهاية ينكسر.","حتى المعادن تتأثر بتكرار الأحمال.","كل شاحنة تعبر الجسر تغيّر الإجهادات داخله.","ومع مرور ملايين المركبات، ممكن تبدأ شقوق صغيرة ببعض الوصلات والتفاصيل المعرضة للتعب المعدني.","وتكبر تدريجياً.","وإذا وصل المي والأملاح للفولاذ، يبدأ التآكل ويقل المقطع الفعّال المتبقي منه.","فتضيف طبقات حماية.","وتصمم نظاماً لتصريف المي.","وتفحص الكابلات واللحامات والمساند.","وتستخدم حساسات ببعض الجسور لمراقبة الحركة والاهتزاز والإجهاد.","وتصمم بعض الأجزاء حتى تگدر تستبدلها مستقبلاً.","لأن بناء الجسر مو آخر خطوة بحياته.","هو أول خطوة بعشرات السنين من الفحص والصيانة.","وهسّه...","أعتقد حان وقت الاختبار الأخير."],
  ["الاختبار الأخير","الاختبار النهائي","تتذكر الشاحنة اللي بدأت بيها؟","خلّيها تعبر.","هالمرة، وزنها ينتقل من الإطارات إلى الطريق.","ومن الطريق إلى البلاطة.","ومن البلاطة إلى العوارض.","ومن العوارض إلى الكابلات والأبراج والمساند.","ومنها إلى الأساسات.","وبالنهاية إلى الأرض.","الفولاذ يتمدد بمناطق، وينضغط بمناطق ثانية.","الكابلات يتغيّر الشد بيها.","سطح الجسر ينحني بمقدار صغير.","وكل جزء دا يسوي وظيفته حتى يسمح لهذي الشاحنة بالعبور.","[صمت قصير مع صوت المحرك والعجلات]","وصلت.","أنت بديت بورقة ما قدرت تحمل كتاب.","وهسّه عندك نموذج لجسر يعبر نهراً كاملاً، ويحمل شاحنات وزنها عشرات الأطنان.","وكل هذا لأنك بكل مرة واجهت مشكلة، غيّرت جزءاً من التصميم حتى تحلها.","وهاي كانت رحلة مبسطة لفهم المبادئ، مو بديلاً عن الحسابات والاختبارات الهندسية الحقيقية.","لقد صمّمت للتو جسراً."],
  ["النهاية","النهاية المميزة للقناة","بس عندي إلك سؤال.","إذا كل اللي احتجناه حتى نخلي الشاحنة تعبر النهر هو أننا ننقل وزنها إلى الأرض بطريقة مناسبة...","شلون راح نخليها تعبر إذا شلنا الجسر كله؟","[يختفي الجسر من تحت الشاحنة، وتتجمد الشاحنة بالهواء]","أعتقد راح نحتاج جناحين.","ومحركين.","ويمكن شوية تعديلات إضافية.","بس هذا موضوع الفيديو الجاي.","وإذا استمتعت بالفيديو، لا تنسى اللايك والاشتراك، لأن بعدنا بأول الأشياء اللي راح نبنيها سوا.","وإذا وصلت لهذي اللحظة، عندي إلك كلمة سرية.","الركيزة.","اكتبها بالتعليقات، ولا تشرح معناها لأحد، حتى أعرف منو كمل الرحلة وياي من أول ورقة إلى آخر كابل.","أنا مهدي.","وأشوفكم بالفيديو الجاي...","وين راح نبدأ، مثل كل مرة...","من الصفر."]
];


/* ===== core_a.js ===== */
var DRAW = [];
/* ============================================================
   Builder Studio · EP.001 — How to Build a Bridge from Scratch
   Single-file browser film, deterministic, zero dependencies.
   Storytelling DNA: GOAL → SIMPLE DESIGN → TEST → FAILURE →
   DISCOVERY → MODIFICATION → NEW PROBLEM → ... → FINAL TEST.
   ============================================================ */
const W = 1920, H = 1080, CX = 960;
const C = { bg:'#F4F3EF', ink:'#20242A', orange:'#FF8A00', red:'#EF4444', teal:'#14B8A6',
  muted:'#707783', line:'#A5A9B0', steel:'#6C7683', dark:'#3A4350', concrete:'#C6C2B7',
  wood:'#B98A5A', stone:'#C9BBA2', water:'#8FC8D8', sand:'#DCC9A0', rock:'#8E949C', gold:'#E3A008' };
const FONT = 'Cairo,"Noto Sans Arabic UI","IBM Plex Sans Arabic","Noto Sans Arabic",Tajawal,Tahoma,Arial';

/* ---------------- Math helpers ---------------- */
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const lin = (t, a, b) => clamp((t - a) / (b - a));
const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
const seg = (t, a, b) => smooth((t - a) / (b - a));
const eOut = t => 1 - Math.pow(1 - clamp(t), 3);
const eIn = t => { t = clamp(t); return t * t; };
const eIO = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const pulse = (t, a, b) => { const x = clamp((t - a) / (b - a)); return Math.sin(Math.PI * x); };
function rnd(i) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function hexRGB(h) { if (typeof h === 'number') return [h >> 16 & 255, h >> 8 & 255, h & 255]; h = String(h).replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function rgba(hex, a) { const [r, g, b] = hexRGB(hex); return `rgba(${r},${g},${b},${clamp(a).toFixed(3)})`; }
function mixHex(a, b, t) { const A = hexRGB(a), B = hexRGB(b); t = clamp(t); return '#' + [0, 1, 2].map(i => Math.round(lerp(A[i], B[i], t)).toString(16).padStart(2, '0')).join(''); }

/* ---------------- Timeline (variable per-beat durations) ---------------- */
const BEAT_LEAD = 0.35;
function normChars(s) { return s.replace(/[\s\[\]{}()«»،.:؛؟!?—–\-]+/g, '').length; }
const scenes = [];
let _t = 0;
script.forEach((row, i) => {
  const s0 = _t, beats = [];
  let cur = s0 + BEAT_LEAD;
  row.slice(2).forEach(text => {
    let d;
    if (text.startsWith('[')) d = text.length > 30 ? 2.8 : 2.5;
    else d = clamp(0.35 + normChars(text) / 23.7, 0.95, 5.8);
    d = Math.round(d * 10) / 10;
    beats.push({ i: beats.length, text, start: cur, end: cur + d, dur: d });
    cur += d;
  });
  scenes.push({ i, tag: row[0], title: row[1], row, start: s0, end: cur, beats });
  _t = cur;
});
const TOTAL = _t, N_SCENES = scenes.length;

function sceneAt(t) {
  t = clamp(t, 0, TOTAL - 0.001);
  let lo = 0, hi = N_SCENES - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (scenes[m].start <= t) lo = m; else hi = m - 1; }
  return lo;
}
function beatAt(t) {
  const sc = scenes[sceneAt(t)], bs = sc.beats;
  if (t < bs[0].start) return { scene: sc, beat: bs[0], idx: 0, pre: true, local: 0 };
  let lo = 0, hi = bs.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (bs[m].start <= t) lo = m; else hi = m - 1; }
  const b = bs[lo];
  return { scene: sc, beat: b, idx: lo, pre: false, local: t - b.start };
}
const ARD = '٠١٢٣٤٥٦٧٨٩';
function ar(n) { return String(n).replace(/\d/g, d => ARD[+d]); }
function fmt(t) { t = Math.max(0, Math.floor(t)); return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0'); }


/* ===== core_b.js ===== */
/* ---------------- Drawing primitives ---------------- */
function rr(c, x, y, w, h, r){
  r = Math.max(0, Math.min(r ?? 0, Math.abs(w) / 2, Math.abs(h) / 2));
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function fillRR(c, x, y, w, h, r, fill, stroke, lw){
  rr(c, x, y, w, h, r);
  if (fill){ c.fillStyle = fill; c.fill(); }
  if (stroke){ c.strokeStyle = stroke; c.lineWidth = lw || 3; c.stroke(); }
}
function line(c, x1, y1, x2, y2, col, lw = 3, dash){
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = typeof dash === 'string' ? dash : 'round';
  if (Array.isArray(dash)) c.setLineDash(dash);
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); c.restore();
}
function curveQ(c, x0, y0, cx, cy, x1, y1, col, lw = 3, dash){
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = typeof dash === 'string' ? dash : 'round';
  if (Array.isArray(dash)) c.setLineDash(dash);
  c.beginPath(); c.moveTo(x0, y0); c.quadraticCurveTo(cx, cy, x1, y1); c.stroke(); c.restore();
}
function arrow(c, x1, y1, x2, y2, col, lw = 4, head = 14, dash){
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, a = Math.atan2(dy, dx);
  if (len < 2) return;
  head = Math.min(head, len * 0.55);
  c.save(); c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = 'round';
  if (dash) c.setLineDash(dash);
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2 - Math.cos(a) * head * 0.75, y2 - Math.sin(a) * head * 0.75); c.stroke();
  c.setLineDash([]);
  c.beginPath(); c.moveTo(x2, y2);
  c.lineTo(x2 - head * Math.cos(a - 0.42), y2 - head * Math.sin(a - 0.42));
  c.lineTo(x2 - head * Math.cos(a + 0.42), y2 - head * Math.sin(a + 0.42));
  c.closePath(); c.fill(); c.restore();
}
function ribbon(c, xa, xb, fTop, fBot, fill, stroke, lw, N = 28){
  c.beginPath();
  for (let i = 0; i <= N; i++){ const x = lerp(xa, xb, i / N), y = fTop(x); i ? c.lineTo(x, y) : c.moveTo(x, y); }
  for (let i = N; i >= 0; i--){ const x = lerp(xa, xb, i / N); c.lineTo(x, fBot(x)); }
  c.closePath();
  if (fill){ c.fillStyle = fill; c.fill(); }
  if (stroke){ c.strokeStyle = stroke; c.lineWidth = lw || 3; c.lineJoin = 'round'; c.stroke(); }
}
function poly(c, pts, fill, stroke, lw){
  c.beginPath(); pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])); c.closePath();
  if (fill){ c.fillStyle=fill; c.fill(); }
  if (stroke){ c.strokeStyle=stroke; c.lineWidth=lw||3; c.lineJoin='round'; c.stroke(); }
}
function txt(c, str, x, y, size, col, o = {}){
  c.save(); c.font = `${o.w || 700} ${size}px ${FONT}`; c.fillStyle = col;
  c.globalAlpha *= o.a ?? 1; c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle';
  c.direction = o.dir || 'rtl'; if (o.ls) c.letterSpacing = o.ls + 'px';
  c.fillText(str, x, y); c.restore();
}
function label(c, text, x, y, o = {}){
  if ((o.a ?? 1) <= 0.01) return;
  const s = o.s || 24;
  c.save(); c.globalAlpha *= o.a ?? 1; c.font = `${o.w || 700} ${s}px ${FONT}`; c.direction = 'rtl';
  const w = c.measureText(text).width + s * 1.2, h = s * 1.72;
  if (o.shadow !== false){ c.shadowColor = 'rgba(32,36,42,.2)'; c.shadowBlur = 16; c.shadowOffsetY = 4; }
  rr(c, x - w / 2, y - h / 2, w, h, o.r ?? h / 2);
  c.fillStyle = o.bg || '#FFFFFF'; c.fill(); c.shadowColor = 'transparent';
  if (o.bd){ c.strokeStyle = o.bd; c.lineWidth = o.lw || 2.5; c.stroke(); }
  c.fillStyle = o.col || C.ink; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText(text, x, y + s * 0.05); c.restore();
}
function tickMark(c, x, y, s, col, lw = 5){
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(x - s * .45, y + s * .05); c.lineTo(x - s * .1, y + s * .38); c.lineTo(x + s * .5, y - s * .35); c.stroke(); c.restore();
}
function xmark(c, x, y, s, col, lw = 5){
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - s * .38, y - s * .38); c.lineTo(x + s * .38, y + s * .38);
  c.moveTo(x + s * .38, y - s * .38); c.lineTo(x - s * .38, y + s * .38); c.stroke(); c.restore();
}
function badge(c, x, y, s, state, a = 1, bg){
  if (a <= 0.01) return;
  c.save(); c.globalAlpha = a;
  const col = state === true ? C.teal : state === false ? C.red : C.orange;
  c.fillStyle = bg || col; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill();
  if (bg) c.strokeStyle = col, c.lineWidth = s * .16, c.stroke();
  if (state === true) tickMark(c, x, y, s * .95, bg ? col : '#fff', s * .2);
  else if (state === false) xmark(c, x, y, s * .8, bg ? col : '#fff', s * .2);
  else txt(c, '؟', x, y + s * .06, s * 1.25, bg ? col : '#fff', { w: 800 });
  c.restore();
}
function card(c, x, y, w, h, o = {}){
  c.save(); c.shadowColor = 'rgba(32,36,42,.16)'; c.shadowBlur = 26; c.shadowOffsetY = 8;
  rr(c, x, y, w, h, o.r ?? 26); c.fillStyle = o.fill || '#FFFFFF'; c.fill();
  c.shadowColor = 'transparent';
  if (o.bd){ c.strokeStyle = o.bd; c.lineWidth = o.lw || 3; c.stroke(); }
  c.restore();
}
function bg(c, t){
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#F8F7F3'); g.addColorStop(.62, '#F2F0EA'); g.addColorStop(1, '#E9E6DD');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.save(); c.strokeStyle = 'rgba(32,36,42,.05)'; c.lineWidth = 1.5;
  for (let x = 60; x < W; x += 90){ c.beginPath(); c.moveTo(x, 90); c.lineTo(x, 1000); c.stroke(); }
  for (let y = 130; y < 1000; y += 90){ c.beginPath(); c.moveTo(30, y); c.lineTo(W - 30, y); c.stroke(); }
  c.restore();
  const v = c.createRadialGradient(CX, 420, 200, CX, 480, 1200);
  v.addColorStop(0, 'rgba(255,255,255,.45)'); v.addColorStop(1, 'rgba(32,36,42,.07)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}


/* ===== core_c.js ===== */
/* ---------------- Stage pieces ---------------- */
function dimH(c, x1, x2, y, text, col, o = {}){
  col = col || C.ink; const a = o.a ?? 1; if (a <= 0.01) return;
  c.save(); c.globalAlpha = a;
  line(c, x1, y - 16, x1, y + 16, col, 3); line(c, x2, y - 16, x2, y + 16, col, 3);
  arrow(c, x1 + 6, y, x2 - 6, y, col, 3, 13); arrow(c, x2 - 6, y, x1 + 6, y, col, 3, 13);
  const mx = o.mx ?? (x1 + x2) / 2;
  if (text) label(c, text, mx, y - 30, { s: o.s || 24, bg: o.bg || '#FFFFFF', col: o.tc || C.ink });
  c.restore();
}
function dimV(c, x, y1, y2, text, col, o = {}){
  col = col || C.ink; if ((o.a ?? 1) <= 0.01) return;
  c.save(); c.globalAlpha *= o.a ?? 1;
  line(c, x - 14, y1, x + 14, y1, col, 3); line(c, x - 14, y2, x + 14, y2, col, 3);
  arrow(c, x, y1 + 6, x, y2 - 6, col, 3, 13); arrow(c, x, y2 - 6, x, y1 + 6, col, 3, 13);
  if (text) label(c, text, x + (o.dx ?? -64), (y1 + y2) / 2, { s: o.s || 23 });
  c.restore();
}
function valley(c, x0, x1, o = {}){
  const rim = o.rim ?? 610;
  const g = c.createLinearGradient(0, rim, 0, H);
  g.addColorStop(0, o.ch1 || '#EFECE4'); g.addColorStop(.55, o.ch2 || '#E4E0D6'); g.addColorStop(1, o.ch3 || '#C8C3B6');
  c.fillStyle = g; c.fillRect(x0, rim - 1, x1 - x0, H - rim + 1);
  c.save(); c.strokeStyle = 'rgba(32,36,42,.06)'; c.lineWidth = 3;
  for (let i = 0; i < 9; i++){ const x = x0 + (x1 - x0) * (i + .5) / 9; c.beginPath(); c.moveTo(x, rim + 14); c.lineTo(x + 14, H); c.stroke(); }
  c.restore();
  const land = o.land || '#DAD4C8';
  c.fillStyle = land; c.fillRect(0, rim, x0, H - rim); c.fillRect(x1, rim, W - x1, H - rim);
  const gl = c.createLinearGradient(x0 - 70, 0, x0, 0);
  gl.addColorStop(0, 'rgba(32,36,42,0)'); gl.addColorStop(1, 'rgba(32,36,42,.16)');
  c.fillStyle = gl; c.fillRect(x0 - 70, rim, 70, H - rim);
  const gr = c.createLinearGradient(x1, 0, x1 + 70, 0);
  gr.addColorStop(0, 'rgba(32,36,42,.16)'); gr.addColorStop(1, 'rgba(32,36,42,0)');
  c.fillStyle = gr; c.fillRect(x1, rim, 70, H - rim);
  c.fillStyle = 'rgba(32,36,42,.07)';
  for (let y = rim + 46; y < H; y += 64){ c.fillRect(0, y, x0 - 6, 2.5); c.fillRect(x1 + 6, y, W - x1 - 6, 2.5); }
  line(c, x0, rim, x0, H, C.ink, 4.5); line(c, x1, rim, x1, H, C.ink, 4.5);
  if (o.top !== false){
    fillRR(c, 0, rim - 12, x0 + 2, 12, 0, '#C9C2B2', C.ink, 4);
    fillRR(c, x1 - 2, rim - 12, W - x1 + 2, 12, 0, '#C9C2B2', C.ink, 4);
  }
}
function water(c, x0, x1, level, t, o = {}){
  const bottom = o.bottom ?? H, w = x1 - x0;
  const g = c.createLinearGradient(0, level, 0, bottom);
  g.addColorStop(0, o.top || '#A8D5E2'); g.addColorStop(1, o.bot || '#6FAFC6');
  c.save(); c.beginPath(); c.rect(x0, level - 10, w, bottom - level + 12); c.clip();
  c.fillStyle = g; c.fillRect(x0, level, w, bottom - level);
  c.beginPath(); c.moveTo(x0, level);
  for (let x = x0; x <= x1; x += 16) c.lineTo(x, level + Math.sin(x * 0.022 + t * 1.7) * 4 + Math.sin(x * 0.05 - t * 2.3) * 2);
  c.lineTo(x1, bottom); c.lineTo(x0, bottom); c.closePath(); c.fillStyle = o.top || '#A8D5E2'; c.fill();
  c.beginPath(); c.moveTo(x0, level);
  for (let x = x0; x <= x1; x += 16) c.lineTo(x, level + Math.sin(x * 0.022 + t * 1.7) * 4 + Math.sin(x * 0.05 - t * 2.3) * 2);
  c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 3; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.34)'; c.lineWidth = 2.5;
  for (let i = 0; i < 9; i++){
    const yy = level + 26 + (i * 47) % Math.max(60, bottom - level - 30);
    const xx = x0 + ((i * 173 + t * 46 * (o.v ?? 1)) % (w + 160)) - 80;
    c.beginPath(); c.moveTo(xx, yy); c.quadraticCurveTo(xx + 30, yy - 6, xx + 62, yy); c.stroke();
  }
  c.restore();
}
function truck(c, x, y, s = 1, o = {}){
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  if (o.a !== undefined) c.globalAlpha = o.a;
  if (o.shadow !== false){
    c.fillStyle = 'rgba(32,36,42,.16)'; c.beginPath(); c.ellipse(0, 3, 104, 9, 0, 0, 7); c.fill();
  }
  c.fillStyle = C.ink; rr(c, -92, -32, 184, 11, 4); c.fill();
  fillRR(c, -102, -112, 106, 82, 9, o.body || '#EBE6DB', C.ink, 4.5);
  c.fillStyle = 'rgba(32,36,42,.08)'; c.fillRect(-96, -66, 94, 3);
  fillRR(c, -90, -100, 26, 18, 5, C.orange, null);
  fillRR(c, 8, -96, 86, 66, 11, o.cab || C.orange, C.ink, 4.5);
  fillRR(c, 44, -89, 40, 25, 6, '#CDE9F0', C.ink, 3);
  fillRR(c, 13, -57, 76, 9, 3, 'rgba(32,36,42,.18)', null);
  fillRR(c, 88, -56, 10, 9, 3, '#FFF3C4', C.ink, 2.5);
  const spin = o.spin || 0;
  for (const wx of [-62, 64]){
    c.fillStyle = C.ink; c.beginPath(); c.arc(wx, -25, 25, 0, 7); c.fill();
    c.fillStyle = '#B9BEC6'; c.beginPath(); c.arc(wx, -25, 10, 0, 7); c.fill();
    c.save(); c.translate(wx, -25); c.rotate(spin); c.strokeStyle = C.ink; c.lineWidth = 4; c.lineCap = 'round';
    for (let k = 0; k < 3; k++){ c.beginPath(); const aa = k * 2.094; c.moveTo(Math.cos(aa) * 11, Math.sin(aa) * 11); c.lineTo(Math.cos(aa) * 21, Math.sin(aa) * 21); c.stroke(); }
    c.restore();
  }
  if (o.wings) drawTruckWings(c, o.wings, o.prop || 0);
  c.restore();
}
function drawTruckWings(c, w, prop){
  const e = eOut(w);
  c.save();
  c.fillStyle = '#F7F4EC'; c.strokeStyle = C.ink; c.lineWidth = 4; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(-108, -84); c.lineTo(-108 - 120 * e, -84 - 26 * e); c.lineTo(-100, -64); c.lineTo(18, -64); c.lineTo(116 * e - 0 + 12, -84 - 26 * e); c.lineTo(18, -84); c.closePath();
  c.fill(); c.stroke();
  c.fillStyle = C.orange; c.fillRect(-96, -84, 100, 8);
  for (const px of [-64, 58]){
    c.save(); c.translate(px, -58); c.fillStyle = '#3A4350'; rr(c, -10, -5, 20, 16, 4); c.fill();
    c.translate(0, 12); c.rotate(prop); c.fillStyle = 'rgba(32,36,42,.22)';
    c.beginPath(); c.ellipse(0, 0, 44 * e, 7, 0, 0, 7); c.fill();
    c.fillStyle = C.ink; c.fillRect(-42 * e, -3.5, 84 * e, 7);
    c.fillStyle = C.orange; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill(); c.restore();
  }
  c.restore();
}
function beamI(c, x0, x1, yTop, depth, o = {}){
  const sag = o.sag || 0, tf = Math.min(o.tf ?? Math.max(9, depth * .22), depth * .45);
  const curve = x => { const u = (x - x0) / (x1 - x0); return sag * 4 * u * (1 - u); };
  const fl = o.flange || '#5E6876', wb = o.web || '#7C8794', st = o.stroke || C.ink, lw = o.lw || 3.5;
  ribbon(c, x0, x1, x => yTop + curve(x) + tf, x => yTop + depth + curve(x) - tf, wb, null, 0, 34);
  ribbon(c, x0, x1, x => yTop + curve(x), x => yTop + depth + curve(x), null, st, lw);
  ribbon(c, x0, x1, x => yTop + curve(x), x => yTop + curve(x) + tf, fl, st, lw);
  ribbon(c, x0, x1, x => yTop + depth + curve(x) - tf, x => yTop + depth + curve(x), fl, st, lw);
  const xm = (x0 + x1) / 2, tw = o.tw ?? Math.max(5, depth * .055);
  line(c, xm, yTop + curve(xm) + tf, xm, yTop + depth + curve(xm) - tf, rgba('#20242A', .16), 2);
  return curve;
}
function deckSide(c, x0, x1, yTop, depth, sag, o = {}){
  const sl = o.slab ?? Math.max(12, depth * .24), curve = x => { const u = (x - x0) / (x1 - x0); return sag * 4 * u * (1 - u); };
  if (o.girder !== false){
    beamI(c, x0 + 2, x1 - 2, yTop + sl, depth - sl, { sag, tf: o.tf, tw: o.tw, flange: o.flange || '#5E6876', web: o.web || '#7C8794', lw: o.lw });
  }
  ribbon(c, x0, x1, x => yTop + curve(x), x => yTop + sl + curve(x), o.concrete || C.concrete, C.ink, o.lw || 3.5);
  if (o.road !== false){
    ribbon(c, x0, x1, x => yTop + curve(x) - 4, x => yTop + curve(x) + 1, '#3A3F47', null, 0);
  }
  return curve;
}
function gauge(c, x, y, w, h, v, o = {}){
  v = clamp(v, 0, 1);
  fillRR(c, x, y, w, h, w / 2, '#FFFFFF', o.bd || C.ink, 3.5);
  const col = o.col || (v > .78 ? C.red : v > .5 ? C.orange : C.teal);
  const ih = Math.max(w * .2, (h - 14) * v);
  c.save(); rr(c, x + 7, y + 7, w - 14, h - 14, (w - 14) / 2); c.clip();
  c.fillStyle = col; c.fillRect(x, y + h - 7 - ih, w, ih); c.restore();
  if (o.label) label(c, o.label, x + w / 2, y + h + 34, { s: o.ls || 22 });
  if (o.val) txt(c, o.val, x + w / 2, y - 34, 28, col, { w: 800 });
}
function sun(c, x, y, r, t, a = 1){
  c.save(); c.globalAlpha = a;
  c.strokeStyle = rgba(C.orange, .5); c.lineWidth = 7; c.lineCap = 'round';
  for (let i = 0; i < 12; i++){ const aa = i * Math.PI / 6 + t * .18; c.beginPath(); c.moveTo(x + Math.cos(aa) * (r + 16), y + Math.sin(aa) * (r + 16)); c.lineTo(x + Math.cos(aa) * (r + 36), y + Math.sin(aa) * (r + 36)); c.stroke(); }
  c.fillStyle = '#FFB21A'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.fillStyle = 'rgba(255,255,255,.28)'; c.beginPath(); c.arc(x - r * .28, y - r * .28, r * .42, 0, 7); c.fill();
  c.restore();
}
function clockFace(c, x, y, r, t, a = 1){
  c.save(); c.globalAlpha = a; c.translate(x, y);
  fillRR(c, -r, -r, r * 2, r * 2, r, '#FFFFFF', C.ink, 7);
  c.strokeStyle = C.ink; c.lineWidth = 5; c.lineCap = 'round';
  for (let i = 0; i < 12; i++){ const aa = i * Math.PI / 6; c.beginPath(); c.moveTo(Math.cos(aa) * r * .78, Math.sin(aa) * r * .78); c.lineTo(Math.cos(aa) * r * .88, Math.sin(aa) * r * .88); c.stroke(); }
  const am = (t * .09) % (Math.PI * 2), ah = (t * .018) % (Math.PI * 2);
  c.lineWidth = 9; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(ah - 1.57) * r * .45, Math.sin(ah - 1.57) * r * .45); c.stroke();
  c.strokeStyle = C.orange; c.lineWidth = 6; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(am - 1.57) * r * .72, Math.sin(am - 1.57) * r * .72); c.stroke();
  c.fillStyle = C.ink; c.beginPath(); c.arc(0, 0, 9, 0, 7); c.fill();
  c.restore();
}


/* ===== core_d.js ===== */
/* ---------------- Shared EP001 stage pieces ---------------- */
function backdrop(c, t, o = {}) {
  c.fillStyle = C.bg; c.fillRect(0, 0, W, H);
  const g = c.createRadialGradient(CX, 430, 60, CX, 500, 1180);
  g.addColorStop(0, 'rgba(255,255,255,.92)'); g.addColorStop(.55, 'rgba(255,255,255,.32)'); g.addColorStop(1, 'rgba(230,226,217,.5)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (o.grid !== false) {
    c.save(); c.fillStyle = 'rgba(160,164,171,.34)';
    for (let y = 92; y < 700; y += 58) for (let x = 74; x < 1860; x += 58) {
      c.globalAlpha = 0.14 + 0.3 * clamp(1 - Math.abs(x - CX) / 1300);
      c.beginPath(); c.arc(x, y, 1.6, 0, 6.2832); c.fill();
    }
    c.restore();
  }
  const fl = c.createLinearGradient(0, 700, 0, 1080);
  fl.addColorStop(0, 'rgba(233,229,221,0)'); fl.addColorStop(.48, 'rgba(226,222,213,.5)'); fl.addColorStop(1, 'rgba(210,205,196,.9)');
  c.fillStyle = fl; c.fillRect(0, 700, W, 380);
  line(c, 54, 700, W - 54, 700, 'rgba(160,164,171,.22)', 1.5, 'butt');
  if (o.tint) { c.fillStyle = o.tint; c.fillRect(0, 0, W, H); }
}
/* paper sheet with folded corner */
function sheet(c, x, y, w, h, rot = 0, o = {}) {
  c.save(); c.translate(x, y); c.rotate(rot);
  if (o.a !== undefined) c.globalAlpha = o.a;
  if (o.shadow !== false) { c.shadowColor = 'rgba(32,36,42,.18)'; c.shadowBlur = 22; c.shadowOffsetY = 9; }
  const f = Math.min(30, h * .24);
  c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2 - f, -h / 2); c.lineTo(w / 2, -h / 2 + f);
  c.lineTo(w / 2, h / 2); c.lineTo(-w / 2, h / 2); c.closePath();
  c.fillStyle = o.fill || '#FFFDF7'; c.fill(); c.shadowColor = 'transparent';
  c.strokeStyle = o.stroke || C.ink; c.lineWidth = o.lw || 3.5; c.lineJoin = 'round'; c.stroke();
  c.beginPath(); c.moveTo(w / 2 - f, -h / 2); c.lineTo(w / 2 - f, -h / 2 + f); c.lineTo(w / 2, -h / 2 + f);
  c.fillStyle = o.fold || '#ECE7DA'; c.fill(); c.stroke();
  if (o.lines !== false) {
    c.strokeStyle = 'rgba(32,36,42,.14)'; c.lineWidth = 3; c.lineCap = 'round';
    for (let i = 0; i < (o.n ?? 4); i++) { const yy = -h * .16 + i * h * .16; c.beginPath(); c.moveTo(-w * .34, yy); c.lineTo(w * .3 - (i === 0 ? f * .8 : 0), yy); c.stroke(); }
  }
  c.restore();
}
function book(c, x, y, s = 1, o = {}) {
  c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(s, s);
  if (o.a !== undefined) c.globalAlpha = o.a;
  if (o.shadow !== false) { c.shadowColor = 'rgba(32,36,42,.22)'; c.shadowBlur = 18; c.shadowOffsetY = 8; }
  fillRR(c, -95, -34, 190, 68, 9, o.col || C.orange, C.ink, 4);
  c.shadowColor = 'transparent';
  fillRR(c, -82, -22, 164, 46, 5, '#FFF7EA', null);
  fillRR(c, -95, -34, 22, 68, 8, o.col || C.orange, C.ink, 4);
  c.strokeStyle = 'rgba(32,36,42,.22)'; c.lineWidth = 3;
  for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(-50, -10 + i * 13); c.lineTo(62, -10 + i * 13); c.stroke(); }
  c.restore();
}
function pylon(c, x, baseY, topY, w, o = {}) {
  if (topY >= baseY - 2) return;
  const wb = w * 1.35, wt = w * .62, col = o.col || '#5B6470', a = o.a ?? 1;
  c.save(); c.globalAlpha = a;
  const g = c.createLinearGradient(x - wb / 2, 0, x + wb / 2, 0);
  g.addColorStop(0, col); g.addColorStop(.45, o.col2 || '#76808D'); g.addColorStop(1, '#434B56');
  c.beginPath(); c.moveTo(x - wb / 2, baseY); c.lineTo(x - wt / 2 - 14, baseY - (baseY - topY) * .72); c.lineTo(x - wt / 2, topY);
  c.lineTo(x + wt / 2, topY); c.lineTo(x + wt / 2 + 14, baseY - (baseY - topY) * .72); c.lineTo(x + wb / 2, baseY); c.closePath();
  c.fillStyle = g; c.fill(); c.strokeStyle = C.ink; c.lineWidth = o.lw || 4; c.lineJoin = 'round'; c.stroke();
  line(c, x - wb * .3, baseY - 12, x - wt * .3 - 6, topY + 14, 'rgba(255,255,255,.22)', 3);
  fillRR(c, x - wt / 2 - 12, topY - 12, wt + 24, 18, 6, '#3A4350', C.ink, 3.5);
  if (o.glow) { c.fillStyle = rgba(C.orange, o.glow * .8); c.beginPath(); c.arc(x, topY, 12, 0, 7); c.fill(); }
  c.restore();
}
function tagPill(c, text, x, y, o = {}) {
  const s = o.s || 28, col = o.col || '#FFFFFF', bgc = o.bg || C.ink;
  c.save(); c.globalAlpha = o.a ?? 1; c.font = `${o.w || 800} ${s}px ${FONT}`; c.direction = 'rtl';
  const w = o.w0 || (c.measureText(text).width + s * 1.5), h = o.h || s * 1.85;
  if (o.shadow !== false) { c.shadowColor = 'rgba(32,36,42,.18)'; c.shadowBlur = 18; c.shadowOffsetY = 5; }
  rr(c, x - w / 2, y - h / 2, w, h, o.r ?? h / 2); c.fillStyle = bgc; c.fill(); c.shadowColor = 'transparent';
  if (o.bd) { c.strokeStyle = o.bd; c.lineWidth = o.lw || 3; c.stroke(); }
  c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y + s * .06); c.restore();
}
/* returns per-scene helpers bound to beat list + L */
function cues(sc, L) {
  const q = k => sc.beats[Math.max(0, Math.min(sc.beats.length - 1, k))].start - sc.start;
  const at = (k, d = 0.5) => smooth(seg(L, q(k), q(k) + d));
  const off = (k, d = 0.35) => 1 - smooth(seg(L, q(k) - d, q(k)));
  const win = (k0, k1, d = 0.4) => at(k0, d) * off(k1, d);
  return { q, at, off, win };
}

function glow(c, x, y, r, hex, a) {
  if (!(a > 0) || !(r > 0)) return;
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(hex, a)); g.addColorStop(.45, rgba(hex, a * .42)); g.addColorStop(1, rgba(hex, 0));
  c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
}


/* ===== scene_01.js ===== */
/* Scene 1 — التحدي / عندك مشكلة */
DRAW[0] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const rim = 566, xL = 700, xR = 1180, mid = (xL + xR) / 2;
  const ease = (a, b) => eIO(clamp((L - a) / (b - a)));
  valley(c, xL, xR, { rim });
  // span + depth dimensions
  dimH(c, xL, xR, rim + 74, '١٢ م', C.ink, { a: at(1, 0.6) * off(4, 0.4), s: 28 });
  dimV(c, 1260, rim, 784, '≈ ٥٠ م', C.ink, { a: at(1, 0.6) * off(4, 0.4), dx: 118, s: 26 });

  if(L<q(4)){
    const a=off(4,.45);c.save();c.globalAlpha=a;
    line(c,1420,rim-14,1420,364,C.dark,7);
    c.beginPath();c.moveTo(1424,368);c.lineTo(1540,404);c.lineTo(1424,441);c.fillStyle=C.red;c.fill();
    curveQ(c,735,440,960,195,1320,420,C.orange,6,[15,20]);
    arrow(c,1290,402,1320,420,C.orange,6,24);c.restore();
  }
  // ---- bridge state ----
  const steel = at(6, 0.45);
  const wood = at(4, 0.5) * (1 - at(6, 0.3));
  const th = lerp(lerp(16, 30, at(9, 0.6)), 46, at(11, 0.6));
  let sag = 0;
  if (L >= q(8)) {
    sag = 46 * eIO(seg(L, q(8), q(8) + 1.7));
    sag = lerp(sag, 26, eIO(seg(L, q(9), q(9) + 0.8)));
    sag = lerp(sag, 13, eIO(seg(L, q(11), q(11) + 0.8)));
    sag = lerp(sag, 34, eIO(seg(L, q(12), q(12) + 1.6)));
    sag = lerp(sag, 42, eIO(seg(L, q(13), q(13) + 1.0)));
  }
  const yc = x => { const u = clamp((x - xL) / (xR - xL), 0, 1); return rim + sag * 4 * u * (1 - u); };

  // ---- wood plank (beat 4–5) ----
  const brk = eIO(seg(L, q(5) + 0.8, q(5) + 1.3));
  if (wood > 0.01) {
    c.save(); c.globalAlpha = wood;
    const drawHalf = (px, dir, len) => {
      c.save(); c.translate(px, rim); c.rotate(dir * brk * 0.55);
      const g = c.createLinearGradient(0, 0, 0, 20); g.addColorStop(0, '#D2A26B'); g.addColorStop(1, '#A9763F');
      fillRR(c, dir > 0 ? -4 : -len + 4, -2, len, 20, 3, g, C.ink, 3.5);
      for (let k = 0; k < 3; k++) line(c, dir > 0 ? 14 + k * 36 : -len + 18 + k * 36, 5 + k * 3, dir > 0 ? 14 + k * 36 + 22 : -len + 40 + k * 36, 6 + k * 3, 'rgba(32,36,42,.22)', 2.2);
      c.restore();
    };
    const grow = eOut(seg(L, q(4), q(4) + 0.55));
    drawHalf(xL - 14, 1, (xR - xL + 28) * grow / 2);
    drawHalf(xR + 14, -1, (xR - xL + 28) * grow / 2);
    if (brk > 0.15) {
      // splinter star at break
      c.save(); c.translate(mid, rim + 6); c.strokeStyle = C.red; c.lineWidth = 4; c.lineCap = 'round';
      for (let i = 0; i < 7; i++) { const a = -2.4 + i * 0.8; c.beginPath(); c.moveTo(Math.cos(a) * 12, Math.sin(a) * 12); c.lineTo(Math.cos(a) * (26 + i % 2 * 10), Math.sin(a) * (26 + i % 2 * 10)); c.stroke(); }
      c.restore();
    }
    c.restore();
  }
  // break pill
  const brkL = win(5, 6, 0.25) * eOut(seg(L, q(5) + 0.75, q(5) + 1.05));
  if (brkL > 0.01) tagPill(c, 'انكسر الخشب!', 960, 328, { bg: C.red, s: 34, a: brkL });

  // ---- steel plate (beat 6+) ----
  if (steel > 0.01) {
    c.save(); c.globalAlpha = steel;
    const grow = eOut(seg(L, q(6), q(6) + 0.6));
    const sx0 = xL - 14, sx1 = lerp(xL - 14, xR + 14, grow);
    const gr = c.createLinearGradient(0, rim - 10, 0, rim + 60);
    gr.addColorStop(0, '#7C8794'); gr.addColorStop(1, '#5A6470');
    ribbon(c, sx0, sx1, yc, x => yc(x) + th, gr, C.ink, 4.2, 36);
    // road surface line + top/bottom stress hint
    ribbon(c, sx0, sx1, x => yc(x) - 4, yc, '#3A3F47', null, 0, 36);
    if (sag > 18) {
      const a = clamp((sag - 18) / 16);
      ribbon(c, sx0, sx1, yc, x => yc(x) + 4, rgba(C.red, .8 * a), null, 0, 36);
      ribbon(c, sx0, sx1, x => yc(x) + th - 4, x => yc(x) + th, rgba(C.teal, .85 * a), null, 0, 36);
    }
    c.restore();
  }
  // thickness callout
  const thA = win(9, 14, 0.4);
  if (thA > 0.01) {
    const cx = xR + 36, y1 = rim + 4, y2 = rim + 4 + th;
    c.save(); c.globalAlpha = thA;
    line(c, xR + 8, y1, cx + 16, y1, C.ink, 2.5); line(c, xR + 8, y2, cx + 16, y2, C.ink, 2.5);
    line(c, cx, y1, cx, y2, C.orange, 5);
    line(c, cx - 10, y1, cx + 10, y1, C.ink, 3); line(c, cx - 10, y2, cx + 10, y2, C.ink, 3);
    label(c, 'السماكة', cx + 6, rim - 44, { s: 22, bd: rgba(C.orange, .6) });
    c.restore();
  }
  // ---- self-weight arrows + meter (beat 12–13) ----
  const sw = at(12, 0.6);
  if (sw > 0.01) {
    c.save(); c.globalAlpha = sw;
    const n = 15;
    for (let i = 0; i < n; i++) {
      const x = lerp(xL + 34, xR - 34, i / (n - 1)), yy = yc(x);
      const wv = 0.55 + 0.45 * Math.sin(L * 4 - i * 0.5) ** 2;
      arrow(c, x, yy - 26 - 10 * wv, x, yy + 26 + 16 * wv, rgba(C.orange, .9), 4, 12);
    }
    c.restore();
    const wO = sw;
    c.save(); c.globalAlpha = wO;
    card(c, 84, 128, 384, 112, { r: 24 });
    txt(c, 'الوزن الذاتي للجسر', 276, 160, 23, C.ink, { w: 800 });
    fillRR(c, 112, 186, 328, 24, 12, 'rgba(32,36,42,.10)');
    const wv = clamp(0.28 + 0.72 * (0.62 * at(12, 1.7) + 0.38 * at(13, 1.0)));
    fillRR(c, 112 + 328 * (1 - wv), 186, 328 * wv, 24, 12, wv > 0.82 ? C.red : C.orange);
    c.restore();
  }
  // ---- truck ----
  let tX = 566, tY = rim, rot = 0, onDeck = false;
  if (L < q(2)) tX = 566;
  else if (L < q(3)) { const p = eOut(seg(L, q(2), q(2) + 0.6)); tX = lerp(566, 670, p); rot = 0.24 * p; tY = rim + 12 * p * p; }
  else if (L < q(4)) { const p = eIO(seg(L, q(3) + 0.05, q(3) + 0.55)); tX = lerp(670, 590, p); rot = 0.24 * (1 - p); tY = rim + 12 * (1 - p) * (1 - p); }
  else if (L < q(5)) tX = 590;
  else if (L < q(6)) {
    const p = eIO(seg(L, q(5), q(5) + 0.9)); tX = lerp(590, 772, p);
    const dip = eIO(seg(L, q(5), q(5) + 0.8));
    if (brk <= 0) { tY = rim + 8 * dip * 4 * ((tX - xL) / (xR - xL)) * (1 - (tX - xL) / (xR - xL)); rot = 0.05 * dip; }
    else { tY = rim + (tX - xL) * Math.tan(0.55 * brk) + 4; rot = 0.55 * brk; }
    onDeck = brk <= 0;
  } else {
    const back = eIO(seg(L, q(6), q(6) + 0.4));
    const go = eIO(seg(L, q(8) + 0.1, q(8) + 1.8));
    tX = lerp(lerp(772, 598, back), 960, go);
    if (tX >= xL - 6 && steel > 0.6) {
      tY = yc(tX); rot = Math.atan2(sag * 4 * (1 - 2 * (tX - xL) / (xR - xL)), xR - xL) * 0.9; onDeck = true;
    } else if (tX < xL - 6) { tY = rim; rot = 0; }
    else { tY = rim; rot = 0; }
  }
  if (L >= q(14)) { rot *= 0.2; }
  truck(c, tX, tY, 0.92, { rot, spin: tX / 30 });
  // weight tag
  const wTag = 0.0; // drawn via DOM/caption
  label(c, '٣٠ طن', tX - 12, tY - 138, { s: 26, bg: C.ink, col: '#fff' });

  // sag arrow at centre (beat 8+)
  const sagA = at(8, 0.6) * off(9, 0.3);
  if (sagA > 0.01) {
    c.save(); c.globalAlpha = sagA;
    line(c, mid, rim, mid, yc(mid) - 12, rgba(C.ink, .35), 2.5, [8, 9]);
    arrow(c, mid, rim + 4, mid, yc(mid) - 10, C.orange, 5, 14);
    label(c, 'الانحناء', mid + 96, rim + 30, { s: 22, bd: rgba(C.orange, .6) });
    c.restore();
  }

  // ---- beat 14: smarter way card ----
  const d14 = at(14, 0.5) * (1 - 0.72 * at(15, 0.5));
  if (d14 > 0.01) {
    c.fillStyle = rgba(C.bg, 0.46 * d14); c.fillRect(0, 0, W, H);
    const p = eOut(seg(L, q(14), q(14) + 0.45)), sca = 0.86 + 0.14 * p;
    c.save(); c.globalAlpha = d14; c.translate(960, 270); c.scale(sca, sca);
    tagPill(c, 'لازم طريقة أذكى!', 0, 0, { bg: C.orange, s: 46, h: 92, r: 46 });
    c.restore();
  }
  // ---- beat 15: the paper flies in ----
  if (L >= q(15) - 0.1) {
    const p = eOut(seg(L, q(15), q(15) + 0.85));
    const px = lerp(1560, 960, p), py = lerp(30, 296, p) + Math.sin(L * 2.2) * 6;
    const r = lerp(-0.9, -0.07, p) + Math.sin(L * 2.6) * 0.02, sca = lerp(0.7, 1.28, p);
    glow(c, px, py, 260, C.orange, 0.18 * p);
    c.save(); c.translate(px, py); c.rotate(r); c.scale(sca, sca);
    sheet(c, 0, 0, 330, 226, 0, {});
    c.restore();
    const la = seg(L, q(15) + 0.55, q(15) + 0.95);
    if (la > 0) tagPill(c, 'الحل الأول؟', 1270, 258, { bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .18), s: 28, a: la });
  }
};


/* ===== scene_02.js ===== */
/* Scene 2 — القناة / مقدمة القناة */
DRAW[1] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const e1 = eOut(seg(L, q(0), q(0) + 0.5));
  // chip
  tagPill(c, 'Builder Studio · EP. 001', 960, 170, { bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .14), s: 26, a: e1 });
  // main title: مهدي -> من الصفر
  const t0 = e1 * off(2, 0.25);
  const t2 = eOut(seg(L, q(2), q(2) + 0.45));
  if (t0 > 0.01) {
    c.save(); c.globalAlpha = t0; c.translate(960, 360 + (1 - e1) * 24);
    txt(c, 'مهدي', 0, 0, 164, C.ink, { w: 800 });
    c.fillStyle = C.orange; c.beginPath(); c.arc(254, 44, 20, 0, 7); c.fill();
    c.restore();
    const s1 = at(1, 0.5) * off(2, 0.25);
    if (s1 > 0.01) { c.save(); c.globalAlpha = s1; txt(c, 'نبني، نجرّب، ونفهم شلون يشتغل العالم — من الصفر.', 960, 526, 39, C.muted, { w: 700 }); c.restore(); }
  }
  if (t2 > 0.01) {
    c.save(); c.globalAlpha = t2; c.translate(960, 360); c.scale(0.9 + 0.1 * t2, 0.9 + 0.1 * t2);
    txt(c, 'من الصفر', 0, 0, 166, C.ink, { w: 800 });
    fillRR(c, -240, 142, 480 * t2, 14, 7, C.orange);
    c.restore();
  }
  // accordion paper bridge
  const x0 = 450, x1 = 1470, n = 14, baseY = 660, A = 24 + 4 * Math.sin(L * 3.2);
  const fold = eOut(seg(L, q(1), q(1) + 1.2));
  const xa = lerp(560, x0, fold), xb = lerp(1360, x1, fold);
  const zig = (lw, col) => {
    c.beginPath();
    for (let i = 0; i <= n; i++) {
      const x = lerp(xa, xb, i / n), y = baseY + ((i % 2) ? -A : A) * fold + 14 * 4 * (i / n) * (1 - i / n) * (0.4 + 0.2 * Math.sin(L * 4));
      i ? c.lineTo(x, y) : c.moveTo(x, y);
    }
    c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
  };
  // supports
  for (const sx of [x0 - 34, x1 + 34]) {
    fillRR(c, sx - 26, baseY - 6, 52, 110, 8, '#3A4350', C.ink, 4);
    fillRR(c, sx - 38, baseY - 16, 76, 16, 5, '#20242A');
  }
  c.save(); c.fillStyle = 'rgba(32,36,42,.10)'; c.beginPath(); c.ellipse(960, baseY + 108, 560, 18, 0, 0, 7); c.fill(); c.restore();
  zig(22, C.ink); zig(14, '#FFFDF7');
  // orange crease ticks
  c.save(); c.globalAlpha = fold * 0.8;
  for (let i = 1; i < n; i++) { const x = lerp(xa, xb, i / n), y = baseY + ((i % 2) ? -A : A) * fold; line(c, x - 5, y, x + 5, y, C.orange, 3); }
  c.restore();
  // truck across
  const tp = eIO(seg(L, q(1) + 0.5, q(2) + 0.85));
  const tx = lerp(xa - 120, xb + 120, tp);
  if (tp > 0.01 && tp < 0.99) {
    const u = clamp((tx - xa) / (xb - xa), 0, 1);
    truck(c, tx, baseY - 12 + 16 * 4 * u * (1 - u), 0.56, { spin: tx / 22 });
  }
  // beat 2 sparkle
  const sp = win(2, 3, 0.3);
  if (sp > 0.01) for (let i = 0; i < 8; i++) { const a = i * 0.8 + L; glow(c, 960 + Math.cos(a) * 520 * (0.4 + 0.6 * sp), 420 + Math.sin(a * 1.7) * 150, 36, C.orange, 0.35 * sp); }
};


/* ===== scene_03.js ===== */
/* Scene 3 — الفكرة / اختراع القوة من دون إضافة مادة */
DRAW[2] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  // camera zoom
  const zIn = eIO(seg(L, q(12), q(12) + 0.7)), zDeep = eIO(seg(L, q(15), q(15) + 1.3));
  const z = (1 + 0.3 * zIn) * (1 + 2.2 * zDeep);
  const fx = lerp(960, lerp(960, 860, zDeep), zIn), fy = lerp(540, lerp(540, 512, zDeep), zDeep);
  c.save(); c.translate(960, 530); c.scale(z, z); c.translate(-fx, -fy);
  const sX0 = 520, sX1 = 1400, sY = 560;
  // table shadow + supports
  c.fillStyle = 'rgba(32,36,42,.09)'; c.beginPath(); c.ellipse(960, 772, 560, 24, 0, 0, 7); c.fill();
  for (const sx of [sX0 - 30, sX1 + 30]) {
    const g = c.createLinearGradient(sx - 36, 0, sx + 36, 0); g.addColorStop(0, '#3A4350'); g.addColorStop(.5, '#2B323B'); g.addColorStop(1, '#1D2228');
    fillRR(c, sx - 34, sY - 8, 68, 216, 8, g, C.ink, 4);
    fillRR(c, sx - 44, sY - 16, 88, 16, 5, '#20242A');
    fillRR(c, sx - 46, 748, 92, 18, 5, '#161A1F');
  }
  // ---- state ----
  const two = at(3, 0.4) * off(5, 0.35);
  const fold = eIO(seg(L, q(6), q(6) + 2.15)), spread = eIO(seg(L, q(7), q(7) + 0.45));
  const dipW = at(11, 0.4) * (0.5 + 0.5 * Math.sin(L * 5.5));
  // collapse phase (q2..q3)
  const col = eIO(seg(L, q(2), q(2) + 0.42));
  const collapse = L >= q(2) && L < q(3);
  let bookY, bookRot = 0, sagP = 0;
  if (L < q(2)) {
    const lo = eIO(seg(L, q(1) + 0.4, q(1) + 1.5));
    bookY = lerp(352, sY - 42, lo); sagP = 9 * lo;
  } else if (collapse) {
    sagP = 9 + 176 * col; bookY = lerp(sY - 42, 724, col); bookRot = 0.2 * col;
  } else {
    const back = eOut(seg(L, q(3), q(3) + 0.4));
    const lower = eIO(seg(L, q(7) + 0.4, q(7) + 0.92));
    bookY = lerp(lerp(250, 356, back), 442, lower) + (L > q(7) ? 1.5 * Math.sin(L * 2.4) * at(11, 0.5) : 0);
    bookRot = 0.025 * Math.sin(L * 2.1) * at(11, 0.5 + 0.0);
  }
  // ---- paper ----
  if (L < q(6)) {
    // flat sheet (or two, or collapsing)
    const sag = L < q(3) ? sagP : 5 + dipW * 4;
    const yc = x => { const u = clamp((x - sX0) / (sX1 - sX0), 0, 1); return sY + sag * 4 * u * (1 - u) + 3 * Math.sin(L * 2.2) * u * (1 - u) * at(11, .4); };
    const th = 8 + 9 * two;
    if (two > 0.02) {
      ribbon(c, sX0, sX1, x => yc(x) + 6 * two, x => yc(x) + 8 + 6 * two, '#F1EDE1', C.ink, 3.2);
    }
    ribbon(c, sX0, sX1, yc, x => yc(x) + 8, '#FFFDF7', C.ink, 3.6);
    // paper end fold marks
    line(c, sX0, sY + 2, sX0, sY + 12, C.ink, 3); line(c, sX1, sY + 2, sX1, sY + 12, C.ink, 3);
    if (two > 0.01) glow(c, 960, sY + 8, 380, C.orange, 0.16 * two);
    if (collapse && col > 0.8) for (let i = 0; i < 5; i++) { const a = 0.4 - i * 0.7; line(c, 960 + Math.cos(a) * 70, 742 + Math.sin(a) * 30, 960 + Math.cos(a) * 120, 742 + Math.sin(a) * 48, rgba(C.ink, .3), 4); }
  } else {
    // accordion
    const xa = lerp(lerp(520, 800, fold), 560, spread), xb = lerp(lerp(1400, 1120, fold), 1360, spread);
    const A = 42 * fold, n = 10, baseZ = sY - A;
    const pt = i => { const u = i / n; const dip = dipW * 9 * 4 * u * (1 - u); return [lerp(xa, xb, u), baseZ + ((i % 2) ? -A : A) + dip]; };
    const path = () => { c.beginPath(); for (let i = 0; i <= n; i++) { const [x, y] = pt(i); i ? c.lineTo(x, y) : c.moveTo(x, y); } };
    // soft shadow
    c.save(); c.strokeStyle = 'rgba(32,36,42,.10)'; c.lineWidth = 20; c.lineJoin = 'round'; c.lineCap = 'round'; c.translate(6, 12); path(); c.stroke(); c.restore();
    c.lineJoin = 'round'; c.lineCap = 'round';
    path(); c.strokeStyle = C.ink; c.lineWidth = 22; c.stroke();
    path(); c.strokeStyle = '#FFFDF7'; c.lineWidth = 14; c.stroke();
    // orange crease accents on folds
    c.save(); c.globalAlpha = clamp(fold * 1.4 - 0.2);
    for (let i = 1; i < n; i++) { const [x, y] = pt(i); line(c, x - 5, y, x + 5, y, rgba(C.orange, .85), 3.5); }
    c.restore();
    // material particles (beats 12–13)
    const mA = at(12, 0.6) * off(15, 0.4), mB = at(13, 0.5);
    if (mA > 0.01) {
      const N = 91;
      for (let j = 0; j <= N; j++) {
        const f = j / N * n, i0 = Math.min(n - 1, Math.floor(f)), tt = f - i0;
        const p0 = pt(i0), p1 = pt(i0 + 1), x = lerp(p0[0], p1[0], tt), y = lerp(p0[1], p1[1], tt);
        const dv = Math.min(tt, 1 - tt); // 0 at vertices (extremes), .5 at mid-flank
        const edge = 1 - smooth(clamp((dv - 0.12) / 0.26));
        const r = lerp(3.2, 7.2, mB * edge), al = mA * lerp(0.75, 0.25 + 0.75 * edge, mB);
        c.fillStyle = rgba(mB > 0.03 && edge > 0.4 ? '#FF6A00' : C.orange, al);
        c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
        if (mB > 0.4 && edge > 0.4) glow(c, x, y, 16, C.orange, 0.25 * mB * edge);
      }
    }
  }
  // ---- book ----
  if (!(collapse && col > 0.98)) book(c, 960, bookY, 1.0, { rot: bookRot });
  // ---- labels (base coords, inside camera) ----
  const L1 = (txt, x, y, a, o = {}) => tagPill(c, txt, x, y, Object.assign({ s: 26, a, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .16) }, o));
  if (at(0, 0.4) * off(2, 0.2) > 0.01) L1('كتاب', 1100, 360, at(0, 0.4) * off(2, 0.2));
  const t4 = win(4, 5, 0.3);
  if (t4 > 0.01) L1('٢ ورقة = ضعف المادة', 960, 300, t4, { bg: C.orange, col: '#fff' });
  const t5 = win(5, 6, 0.3);
  if (t5 > 0.01) L1('بدون إضافة أي مادة', 960, 280, t5, { bg: C.ink, col: '#fff' });
  const l8 = at(8, 0.35) * off(11, 0.4), l9 = at(9, 0.35) * off(11, 0.4), l10 = at(10, 0.35) * off(11, 0.4);
  L1('نفس الورقة', 640, 450, l8, { bg: '#FFFDF7' });
  L1('نفس الوزن', 1260, 450, l9, { bg: '#FFFDF7' });
  L1('نفس الكتاب', 960, 318, l10 * (1 - at(12, 0.3)));
  const okA = at(11, 0.35) * off(12, 0.3);
  if (okA > 0.01) { tagPill(c, 'ثبت!', 1240, 560, { s: 34, bg: C.teal, a: okA }); badge(c, 1340, 560, 30, true, okA); }
  const m12 = at(12, 0.4) * off(13, 0.3);
  if (m12 > 0.01) L1('نفس المادة', 960, 250, m12, { bg: C.ink, col: '#fff', s: 32 });
  const m13 = at(13, 0.4) * off(15, 0.3);
  if (m13 > 0.01) L1('مكان المادة تغيّر', 960, 250, m13, { bg: C.orange, col: '#fff', s: 32 });
  c.restore();
};


/* ===== scene_04.js ===== */
DRAW[3] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const x0 = 220, x1 = 1700, axisY = 566;
  const sag = lerp(0, 42, eOut(seg(L, q(0) + 0.3, q(0) + 1.5))) * (1 - 0.6 * smooth(seg(L, q(13), q(13) + 0.8)));
  const dep = 130 + 48 * eOut(seg(L, q(15), q(15) + 0.7)) + 44 * eOut(seg(L, q(16), q(16) + 0.7)) + 42 * eOut(seg(L, q(17), q(17) + 0.6));
  const tf = lerp(Math.min(56, dep * .44), Math.min(30, dep * .15), at(13, .8));
  const webB = at(9, .5);
  const curve = x => sag * 4 * ((x - x0) / (x1 - x0)) * (1 - (x - x0) / (x1 - x0));
  const topY = x => axisY - dep / 2 + curve(x), botY = x => axisY + dep / 2 + curve(x);
  // beam body
  const webCol = mixHex('#6C7683', '#AEB6BF', webB);
  ribbon(c, x0, x1, topY, botY, webCol, C.ink, 4.5, 40);
  if (webB > 0.02) {
    // web shading lines
    c.save(); c.globalAlpha = webB * .5;
    for (let x = x0 + 60; x < x1; x += 90) line(c, x, topY(x) + 44, x, botY(x) - 44, 'rgba(255,255,255,.35)', 2);
    c.restore();
  }
  // stress bands
  const sT = at(1, .5), sB = at(2, .5);
  const bandA = (x, yA, yB, col, a) => {
    const g = c.createLinearGradient(0, Math.min(yA, yB), 0, Math.max(yA, yB) + 1);
    g.addColorStop(0, rgba(col, a)); return g;
  };
  if (sT > 0.01) {
    c.save(); c.globalAlpha = sT;
    ribbon(c, x0 + 4, x1 - 4, x => topY(x) + 4, x => topY(x) + tf, 'rgba(239,68,68,.52)', null, 0, 40);
    ribbon(c, x0 + 4, x1 - 4, x => botY(x) - tf, x => botY(x) - 4, 'rgba(20,184,166,.50)', null, 0, 40);
    // flanges
    ribbon(c, x0, x1, x => topY(x), x => topY(x) + tf, '#5B6470', C.ink, 4, 40);
    ribbon(c, x0, x1, x => botY(x) - tf, x => botY(x), '#5B6470', C.ink, 4, 40);
    if (tf >= 30) {
      ribbon(c, x0 + 8, x1 - 8, x => topY(x) + 7, x => topY(x) + tf - 6, rgba(C.red, .8), null, 0, 40);
      ribbon(c, x0 + 8, x1 - 8, x => botY(x) - tf + 6, x => botY(x) - 7, rgba(C.teal, .85), null, 0, 40);
    }
    c.restore();
  } else if (webB > 0) {
    ribbon(c, x0, x1, x => topY(x), x => topY(x) + tf, '#5B6470', C.ink, 4, 40);
    ribbon(c, x0, x1, x => botY(x) - tf, x => botY(x), '#5B6470', C.ink, 4, 40);
  }
  // chunk relocations
  for (const [k, dir] of [[7, -1], [9, 1]]) {
    const p = seg(L, q(k), q(k) + 0.95), a = at(k, .2) * off(k + 1, .12);
    if (p <= 0 || p >= 1) continue;
    const e = eIO(p), w = lerp(900, x1 - x0, e);
    const cy = dir < 0 ? lerp(axisY, topY(960) + tf / 2, e) : lerp(axisY, botY(960) - tf / 2, e);
    const col = p < .82 ? C.orange : '#5B6470';
    fillRR(c, 960 - w / 2, cy - Math.max(tf / 2, 20), w, Math.max(tf, 40), 6, col, C.ink, 4);
    if (p < .82) { c.save(); c.globalAlpha = .8; c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([10, 9]); c.strokeRect(960 - w / 2 + 8, cy - Math.max(tf / 2, 20) + 8, w - 16, Math.max(tf, 40) - 16); c.restore(); }
  }
  // neutral axis
  if (at(3, .5) > 0.01) {
    c.save(); c.globalAlpha = at(3, .5);
    c.strokeStyle = C.orange; c.lineWidth = 4; c.setLineDash([16, 11]); c.lineCap = 'butt';
    c.beginPath(); for (let i = 0; i <= 40; i++) { const x = lerp(x0, x1, i / 40), y = axisY + curve(x); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
    tagPill(c, 'المحور المحايد', 1470, topY(1470) - 44, { s: 26, bg: '#FFFFFF', col: '#B35F00', bd: C.orange, a: at(4, .4) });
  }
  // middle steel idle band
  const midA = win(5, 7, .45);
  if (midA > 0.02) {
    c.save(); c.globalAlpha = midA;
    ribbon(c, x0 + 26, x1 - 26, x => axisY + curve(x) - 22, x => axisY + curve(x) + 22, 'rgba(255,138,0,.17)', C.orange, 3, 36);
    c.restore();
    const iy = topY(470) - 46;
    tagPill(c, 'فولاذ شبه عاطل', 470, iy, { s: 25, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: midA });
    c.save(); c.globalAlpha = midA; line(c, 470, iy + 22, 470, axisY + curve(470) - 22, C.orange, 3); c.fillStyle = C.orange; c.beginPath(); c.arc(470, axisY + curve(470) - 22, 6, 0, 7); c.fill(); c.restore();
  }
  // compression / tension arrows + labels
  const arrA = at(1, .5) * off(7, .4);
  if (arrA > 0.02) {
    c.save(); c.globalAlpha = arrA;
    const wob = 6 * Math.sin(L * 3);
    const ty = topY(960) - 40, by = botY(960) + 40;
    arrow(c, 800, ty, 900 - wob, ty, C.red, 6, 18); arrow(c, 1120, ty, 1020 + wob, ty, C.red, 6, 18);
    arrow(c, 805, by, 900 + wob, by, C.teal, 6, 18); arrow(c, 1115, by, 1020 - wob, by, C.teal, 6, 18);
    tagPill(c, 'ضغط', 960, ty - 44, { s: 26, bg: C.red, col: '#fff' });
    tagPill(c, 'شد', 960, by + 44, { s: 26, bg: C.teal, col: '#fff' });
    c.restore();
  }
  // success pop
  const mub = win(10, 11, .3);
  if (mub > 0.02) {
    c.save(); c.globalAlpha = mub;
    for (let i = 0; i < 14; i++) { const a = i * .449 + L; const r1 = 150 + 30 * Math.sin(L * 5 + i), r2 = r1 + 36; line(c, 960 + Math.cos(a) * r1, 200 + Math.sin(a) * r1 * .6, 960 + Math.cos(a) * r2, 200 + Math.sin(a) * r2 * .6, i % 2 ? C.orange : C.teal, 5); }
    c.restore();
    tagPill(c, 'مبروك!', 960, 200, { s: 52, bg: C.orange, col: '#fff', a: mub, h: 92, w: 260 });
  }
  // I-Beam title
  const ibA = at(11, .4) * off(15, .35);
  if (ibA > 0.02) {
    c.save(); c.globalAlpha = ibA;
    txt(c, 'I-Beam', 960, 196, 104, C.ink, { w: 800, dir: 'ltr' });
    fillRR(c, 960 - 150, 254, 300, 9, 4.5, C.orange, null);
    c.restore();
    tagPill(c, 'نفس كمية الفولاذ · مقاومة أعلى للانحناء', 960, 304, { s: 26, bg: '#FFFFFF', col: C.ink, bd: 'rgba(32,36,42,.15)', a: ibA });
  }
  // sag meter top-left
  const mA = at(13, .5) * off(15, .3);
  if (mA > 0.02) {
    card(c, 70, 132, 360, 104, { r: 22 }); c.save(); c.globalAlpha = mA;
    // redraw content clipped by alpha via simple fills
    txt(c, 'الانحناء', 400, 162, 24, C.ink, { align: 'right', w: 800 });
    fillRR(c, 96, 186, 308, 22, 11, 'rgba(32,36,42,.12)', null);
    fillRR(c, 96, 186, Math.max(22, 308 * clamp(sag / 46)), 22, 11, C.teal, null);
    c.restore();
  }
  // depth growth arrows
  const dA = at(15, .4);
  if (dA > 0.02) {
    c.save(); c.globalAlpha = dA;
    const yT = topY(400), yB = botY(400), xx = 132;
    arrow(c, xx, (yT + yB) / 2, xx, yT - 8, C.orange, 5, 18); arrow(c, xx, (yT + yB) / 2, xx, yB + 8, C.orange, 5, 18);
    line(c, xx - 24, yT, xx + 24, yT, C.orange, 4); line(c, xx - 24, yB, xx + 24, yB, C.orange, 4);
    c.restore();
    tagPill(c, 'أعمق...', 410, topY(410) - 46, { s: 30, bg: C.orange, col: '#fff', a: at(15, .4) * off(18, .2) });
  }
  // web buckling
  const bkA = at(18, .3);
  if (bkA > 0.02) {
    c.save(); c.globalAlpha = bkA;
    const t1 = Math.sin(L * 11) * (1 + .3 * Math.sin(L * 3));
    for (let k = 0; k < 5; k++) {
      const bx = 800 + k * 80;
      c.strokeStyle = k % 2 ? C.red : '#B35F00'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      for (let j = 0; j <= 14; j++) {
        const yy = lerp(topY(bx) + tf + 12, botY(bx) - tf - 12, j / 14);
        const xx2 = bx + Math.sin(j * .9 + L * 6 + k) * 24 * t1;
        j ? c.lineTo(xx2, yy) : c.moveTo(xx2, yy);
      }
      c.stroke();
    }
    c.restore();
    tagPill(c, 'أوه... الجدار ينبعج!', 960, 236, { s: 38, bg: C.red, col: '#fff', a: bkA, h: 70, w: 420 });
  }
  // truck
  let tx = 960;
  const p0 = seg(L, q(0), q(0) + 1.35);
  tx = lerp(430, 700, eIO(p0));
  const tS = 0.8;
  const ty0 = topY(tx);
  const slope = sag * 4 * (1 - 2 * ((tx - x0) / (x1 - x0))) / (x1 - x0);
  truck(c, tx, ty0, tS, { rot: Math.atan(slope), spin: (tx - 430) * 0.03 });
  tagPill(c, '٣٠ طن', tx, ty0 - 112 * tS - 34, { s: 24, bg: C.ink, col: '#fff', h: 44 });
};


/* ===== scene_05.js ===== */
DRAW[4] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const bx0 = 96, bx1 = 1010, bTop = 360, bBot = 728, tf = 44;
  // ---------- left: beam close-up ----------
  const leftA = 1 - at(15, .9); // (no beat 15; stays 1)
  const wv = at(0, .5) * (1 - at(6, .8));
  ribbon(c, bx0, bx1, () => bTop, () => bBot, '#AEB6BF', C.ink, 4.5);
  ribbon(c, bx0, bx1, () => bTop, () => bTop + tf, '#5B6470', C.ink, 4);
  ribbon(c, bx0, bx1, () => bBot - tf, () => bBot, '#5B6470', C.ink, 4);
  c.save(); c.globalAlpha = .45;
  for (let x = bx0 + 70; x < bx1; x += 86) line(c, x, bTop + tf + 14, x, bBot - tf - 14, 'rgba(255,255,255,.4)', 2.5);
  c.restore();
  // tall thin web outline pulse
  c.save(); c.globalAlpha = wv * .9;
  c.strokeStyle = C.orange; c.lineWidth = 4; c.setLineDash([12, 10]); c.strokeRect(bx0 + 26, bTop + tf + 10, bx1 - bx0 - 52, bBot - bTop - 2 * tf - 20); c.restore();
  tagPill(c, 'جدار طويل ورفيع', 553, 246, { s: 28, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: wv * off(2, .3) });
  // shear arrows near supports (beat 1)
  const shA = at(1, .5) * off(3, .4);
  if (shA > .02) {
    c.save(); c.globalAlpha = shA;
    for (const xx of [210, 900]) {
      const fl = 0.5 + 0.5 * Math.sin(L * 5 + xx);
      arrow(c, xx - 22, bBot - tf - 20 - 26 * fl, xx - 22, bTop + tf + 20, C.orange, 5, 16);
      arrow(c, xx + 22, bTop + tf + 20 + 26 * (1 - fl), xx + 22, bBot - tf - 20, C.red, 5, 16);
    }
    c.restore();
    tagPill(c, 'قوى القص', 905, 248, { s: 28, bg: C.orange, col: '#fff', a: shA });
  }
  // web buckling wave (beat 2, calms as stiffeners arrive)
  const bk = at(2, .45) * (1 - at(6, 1.1));
  if (bk > .02) {
    c.save(); c.globalAlpha = bk;
    const osc = Math.sin(L * 8) * (0.75 + 0.25 * Math.sin(L * 2.3));
    for (let k = 0; k < 4; k++) {
      const cx0 = 470 + k * 44;
      c.strokeStyle = k % 2 ? C.red : '#B35F00'; c.lineWidth = 5; c.lineCap = 'round';
      c.beginPath();
      for (let j = 0; j <= 14; j++) { const yy = lerp(bTop + tf + 16, bBot - tf - 16, j / 14); const xx = cx0 + Math.sin(j * .8 + L * 7) * 28 * osc; j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
      c.stroke();
    }
    c.restore();
    c.save(); c.globalAlpha = bk; curveQ(c, 690, 548, 640, 520, 610, 440, C.red, 4, [9, 8]); c.restore();
    tagPill(c, 'انبعاج!', 780, 166, { s: 40, bg: C.red, col: '#fff', a: bk, h: 72, w: 190 });
  }
  // truck small on top (left panel)
  truck(c, 315, bTop, 0.5, { spin: L * 0.4 });

  // ---------- right panel: soda can (beats 3–8) ----------
  const canA = at(3, .45) * off(9, .5);
  if (canA > .02) {
    const cx = 1500, baseY = 700, cw = 150, ch = 250, cy = baseY - ch / 2;
    const crush = eOut(seg(L, q(3) + 0.7, q(3) + 1.25));
    c.save(); c.globalAlpha = canA;
    // floor shadow
    c.fillStyle = 'rgba(32,36,42,.13)'; c.beginPath(); c.ellipse(cx, baseY + 10, 95, 12, 0, 0, 7); c.fill();
    // can body path with waist
    const waist = crush * 0.52, wob = crush * 0.06 * Math.sin(L * 7);
    const hw = yy => (cw / 2) * (1 - waist * Math.exp(-Math.pow((yy - cy) / 62, 2)));
    const xs = lerp(-ch / 2, ch / 2, 1); void xs;
    c.beginPath();
    for (let j = 0; j <= 20; j++) { const yy = lerp(cy - ch / 2, cy + ch / 2, j / 20); const xx = cx - hw(yy) - wob * Math.exp(-Math.pow((yy - cy) / 60, 2)); j ? c.lineTo(xx, yy) : c.moveTo(xx, yy); }
    for (let j = 20; j >= 0; j--) { const yy = lerp(cy - ch / 2, cy + ch / 2, j / 20); const xx = cx + hw(yy) + wob * Math.exp(-Math.pow((yy - cy) / 60, 2)); c.lineTo(xx, yy); }
    c.closePath();
    const cg = c.createLinearGradient(cx - cw / 2, 0, cx + cw / 2, 0);
    cg.addColorStop(0, '#B9C2CC'); cg.addColorStop(.3, '#F2F5F8'); cg.addColorStop(.65, '#C9D1DA'); cg.addColorStop(1, '#8E99A5');
    c.fillStyle = cg; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4.5; c.lineJoin = 'round'; c.stroke();
    // orange label band
    c.save(); c.clip(); c.fillStyle = rgba(C.orange, .85); c.fillRect(cx - cw, cy - 18, cw * 2, 58);
    c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(cx, cy + 11, 24, 0, 7); c.fill(); c.restore();
    // lid
    c.fillStyle = '#C7D0D9'; c.beginPath(); c.ellipse(cx, cy - ch / 2, hw(cy - ch / 2), 16, 0, 0, 7); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
    if (crush > .05) {
      c.save(); c.globalAlpha = crush;
      c.strokeStyle = C.red; c.lineWidth = 4; c.lineCap = 'round';
      for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) {
        c.beginPath(); c.moveTo(cx + sx * (cw * .36), cy - 34 + k * 30); c.lineTo(cx + sx * (cw * .16), cy - 14 + k * 22); c.lineTo(cx + sx * (cw * .3), cy + 6 + k * 16); c.stroke();
      }
      c.restore();
    }
    // pressing arrows
    const pr = at(3, .4) * off(4, .3);
    if (pr > .02) {
      c.save(); c.globalAlpha = pr;
      arrow(c, cx, cy - ch / 2 - 84, cx, cy - ch / 2 - 18, C.red, 6, 20);
      arrow(c, cx - cw / 2 - 74, cy, cx - cw / 2 - 14, cy, C.red, 5, 18);
      arrow(c, cx + cw / 2 + 74, cy, cx + cw / 2 + 14, cy, C.red, 5, 18);
      c.restore();
    }
    c.restore();
    tagPill(c, 'علبة فارغة', 1500, 742, { s: 24, bg: '#FFFFFF', col: C.muted, a: canA });
    tagPill(c, crush > .5 ? 'نفس المعدن... شكل غير مستقر!' : 'اضغط من الأعلى', 1500, 300, { s: 26, bg: crush > .5 ? C.red : C.ink, col: '#fff', a: canA * at(3, .4) * off(6, .45) });
  }
  // stiffener plates on beam (beat 6–9)
  const nSt = 9, stP = at(6, 1.5);
  for (let k = 0; k < nSt; k++) {
    const pk = smooth(clamp(stP * nSt - k));
    if (pk <= 0) continue;
    const px = 236 + k * 78;
    const a = pk * (1 - at(10, .8));
    c.save(); c.globalAlpha = a;
    fillRR(c, px - 10, bTop + tf - 2, 20, bBot - bTop - 2 * tf + 4 + 2 * (1 - pk), 4, '#3A4350', C.ink, 3.5);
    if (pk < 1) { c.globalAlpha = 1 - pk; glow(c, px, bBot - 120, 46, C.orange, .5); }
    c.restore();
  }
  const stLbl = at(7, .4) * off(10, .4);
  if (stLbl > .02) {
    tagPill(c, 'صفائح التقوية', 820, 246, { s: 28, bg: '#FFFFFF', col: C.ink, bd: C.teal, a: stLbl });
    c.save(); c.globalAlpha = stLbl; line(c, 872, 270, 892, 420, C.teal, 3); c.fillStyle = C.teal; c.beginPath(); c.arc(892, 420, 7, 0, 7); c.fill(); c.restore();
  }
  const okL = win(8, 9, .3);
  if (okL > .02) { badge(c, 660, 196, 34, true, okL); tagPill(c, 'جدار مستقر', 790, 196, { s: 30, bg: C.teal, col: '#fff', a: okL }); }

  // ---------- right panel: front cross-section of the road (beats 10–13) ----------
  const fa = at(10, .55);
  if (fa > .02) {
    const cx = 1440, SY = 524, halfW = 300, s = 0.62;
    const dx = 134 * eIO(seg(L, q(12), q(12) + .7));
    const rot = 0.10 * eOut(seg(L, q(12), q(12) + .65)) + 0.006 * Math.sin(L * 10) * at(12, .4);
    c.save(); c.globalAlpha = fa;
    // single girder + base
    ribbon(c, cx - 28, cx + 28, () => SY + 20, () => SY + 150, '#AEB6BF', C.ink, 4);
    fillRR(c, cx - 48, SY + 16, 96, 18, 4, '#5B6470', C.ink, 4);
    fillRR(c, cx - 48, SY + 140, 96, 20, 4, '#5B6470', C.ink, 4);
    fillRR(c, cx - 58, SY + 160, 116, 26, 5, '#20242A', C.ink, 4);
    tagPill(c, 'عارضة وحدة', 1236, SY + 92, { s: 24, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .2), h: 46 });
    line(c, 1318, SY + 92, cx - 34, SY + 92, 'rgba(32,36,42,.35)', 3, [8, 7]);
    // top captions
    tagPill(c, 'الشاحنة مو عجلة وحدة', cx, 206, { s: 30, bg: C.ink, col: '#fff', a: win(10, 11, .35), h: 58, w: 330 });
    tagPill(c, 'الحمل لازم يتوزّع', cx, 206, { s: 30, bg: C.orange, col: '#fff', a: at(11, .35) * off(12, .3), h: 58, w: 290 });
    // slab + truck (tilt together)
    c.save(); c.translate(cx, SY); c.rotate(rot);
    fillRR(c, -halfW, 0, halfW * 2, 22, 5, C.concrete, C.ink, 4.5);
    c.save(); c.globalAlpha = .5; for (let x = -halfW + 40; x < halfW; x += 52) { c.beginPath(); c.moveTo(x, 4); c.lineTo(x + 14, 18); c.strokeStyle = 'rgba(32,36,42,.25)'; c.lineWidth = 2.5; c.stroke(); } c.restore();
    c.save(); c.translate(dx, 0);
    // wheel loads pressing into slab (beat 11+)
    const wl = at(11, .45);
    if (wl > .02) {
      c.save(); c.globalAlpha = wl;
      for (const wx of [-80 * s, 0, 80 * s]) arrow(c, wx, -34, wx, 20, C.orange, 5, 13);
      c.restore();
    }
    // truck front
    c.scale(s, s);
    for (const wx of [-80, 80]) { fillRR(c, wx - 24, -52, 48, 56, 12, '#20242A', C.ink, 4); fillRR(c, wx - 11, -36, 22, 26, 6, '#9AA3AD', null); }
    fillRR(c, -112, -70, 224, 28, 8, '#3A4350', C.ink, 4);
    fillRR(c, -104, -200, 208, 132, 18, C.orange, C.ink, 4.5);
    fillRR(c, -84, -186, 168, 54, 10, '#CDE9F0', C.ink, 3.5);
    fillRR(c, -94, -122, 26, 13, 4, '#FFF3C4', C.ink, 2.5);
    fillRR(c, 68, -122, 26, 13, 4, '#FFF3C4', C.ink, 2.5);
    fillRR(c, -46, -152, 92, 10, 4, 'rgba(32,36,42,.25)', null);
    c.restore();
    c.restore();
    // missing girder under the shifted wheel (beat 12+)
    const mA = at(12, .4);
    if (mA > .02) {
      const wx = cx + dx + 80 * s;
      c.save(); c.globalAlpha = mA * fa;
      c.fillStyle = 'rgba(239,68,68,.12)'; c.fillRect(wx - 28, SY + 34, 56, 118);
      c.strokeStyle = C.red; c.lineWidth = 4; c.setLineDash([10, 8]); c.strokeRect(wx - 28, SY + 34, 56, 118); c.setLineDash([]);
      c.restore();
      tagPill(c, '؟', wx, SY + 96, { s: 56, bg: C.red, col: '#fff', a: mA * fa, h: 76, w: 76, r: 22 });
      tagPill(c, 'ماكو شي تحتها!', cx, 206, { s: 34, bg: C.red, col: '#fff', a: mA * fa, h: 62, w: 320 });
    }
    c.restore();
  }
};


/* ===== scene_06.js ===== */
DRAW[5] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const xL = 430, xR = 1490, DTop = 632, OBL = 17, OBY = 11, SL = 26, GD = 34;
  valley(c, xL, xR, { rim: DTop });
  const sagV = (15 * at(4, 1.0) + 9 * at(7, .8)) * (1 - at(20, 1.1));
  const defl = x => { const u = clamp((x - xL) / (xR - xL)); return sagV * 4 * u * (1 - u); };
  const slabA = at(7, .65), studA = at(16, .6), rebarA = at(18, .5);
  const slip = 30 * (at(15, .5) - at(16, .5));
  // ---------- girders ----------
  for (let j = 3; j >= 0; j--) {
    const ga = j === 0 ? 1 : at(j - 1, .55);
    if (ga <= 0.01) continue;
    c.save(); c.globalAlpha = ga;
    const slide = (1 - ga) * -70;
    const loaded = j === 0 ? at(4, .6) * (1 - at(7, .4)) : 0;
    beamI(c, xL - OBL * j + slide, xR - OBL * j + slide, DTop + SL - OBY * j, GD, { sag: sagV, flange: mixHex('#5E6876', '#B4443F', loaded * .7), web: mixHex('#7C8794', '#D9B8B2', loaded * .6) });
    c.restore();
  }
  // truck position
  const tx = 330 + 460 * eIO(seg(L, q(4), q(4) + 1.6)) + 910 * eIO(seg(L, q(20), q(20) + 2.1));
  // ---------- slab (may slip) ----------
  if (slabA > 0.01) {
    const N = 26, F = [], B = [], FB = [];
    for (let i = 0; i <= N; i++) { const u = i / N, s = sagV * 4 * u * (1 - u), xf = lerp(xL, xR, u) + slip; F.push([xf, DTop + s]); B.push([xf - OBL * 4, DTop + s - OBY * 4]); FB.push([xf, DTop + SL + s]); }
    c.save(); c.globalAlpha = slabA * (rebarA > .01 ? .72 : 1);
    // side end faces
    for (const [E, dx] of [[0, 0], [N, -OBL * 4]]) {
      poly(c, [F[E], B[E], [B[E][0], B[E][1] + SL], [F[E][0], F[E][1] + SL]], '#A9A59A');
    }
    // front face
    c.beginPath(); F.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); for (let i = N; i >= 0; i--) c.lineTo(FB[i][0], FB[i][1]); c.closePath();
    c.fillStyle = '#BDB8AC'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.lineJoin = 'round'; c.stroke();
    // top surface
    c.beginPath(); F.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); for (let i = N; i >= 0; i--) c.lineTo(B[i][0], B[i][1]); c.closePath();
    c.fillStyle = C.concrete; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
    // speckle
    c.globalAlpha = slabA * .45;
    for (let i = 0; i < 26; i++) { const u = (i * .137 + .05) % 1, row = (i * .41) % 1, x = lerp(xL, xR, u) - OBL * 4 * row + slip, s = sagV * 4 * u * (1 - u), y = DTop + s - OBY * 4 * row; c.fillStyle = i % 2 ? 'rgba(255,255,255,.6)' : 'rgba(32,36,42,.22)'; c.beginPath(); c.arc(x, y, 2 + (i % 3), 0, 7); c.fill(); }
    c.restore();
  }
  // ---------- studs & rebar ----------
  if (studA > 0.01) {
    c.save();
    for (let i = 0; i < 10; i++) {
      const u = (i + .5) / 10, x = lerp(xL, xR, u) + slip, s = sagV * 4 * u * (1 - u);
      const pa = smooth(clamp(studA * 10 - i));
      c.globalAlpha = pa;
      line(c, x, DTop + SL + s + 10, x, DTop + 8 + s, C.ink, 9); line(c, x, DTop + SL + s + 10, x, DTop + 8 + s, '#C6CCD4', 4.5);
      c.fillStyle = C.ink; c.beginPath(); c.arc(x, DTop + 8 + s, 7.5, 0, 7); c.fill();
    }
    c.restore();
  }
  if (rebarA > 0.01) {
    c.save(); c.globalAlpha = rebarA;
    c.strokeStyle = C.teal; c.lineWidth = 4; c.setLineDash([20, 10]);
    for (const yy of [10, 19]) { c.beginPath(); for (let i = 0; i <= 26; i++) { const u = i / 26, s = sagV * 4 * u * (1 - u), x = lerp(xL, xR, u) + slip; i ? c.lineTo(x, DTop + yy + s) : c.moveTo(x, DTop + yy + s); } c.stroke(); }
    c.setLineDash([]);
    for (let i = 1; i < 12; i++) { const u = i / 12, s = sagV * 4 * u * (1 - u), x = lerp(xL, xR, u) + slip; c.fillStyle = '#0F8F84'; c.beginPath(); c.arc(x, DTop + 14.5 + s, 4.2, 0, 7); c.fill(); }
    c.restore();
  }
  // ---------- truck ----------
  const tX = tx, tS = 0.74;
  const tyy = DTop + defl(tX) + (tX > xL && tX < xR ? 0 : 0);
  truck(c, tX, tyy, tS, { spin: (tX - 330) * 0.045 });
  // ---------- top-view inset ----------
  const insA = at(3, .4) * off(8, .35);
  if (insA > .02) {
    card(c, 76, 120, 486, 200, { r: 22, fill: 'rgba(255,255,255,.9)' });
    c.save(); c.globalAlpha = insA;
    txt(c, 'منظر من فوق', 538, 148, 22, C.muted, { align: 'right', w: 800 });
    for (let j = 0; j < 4; j++) {
      const yy = 272 - j * 32, hi = j === 0 ? at(4, .5) : 0;
      line(c, 116, yy, 532, yy, hi > .02 ? mixHex('#20242A', C.orange, hi) : '#20242A', hi > .02 ? 9 : 6);
      if (!j) { c.save(); c.globalAlpha = insA * (1 - at(4, .5) * .6); txt(c, 'الأكثر تحميلاً', 532, 294, 19, C.orange, { align: 'right', w: 800 }); c.restore(); }
    }
    // cross braces
    const brA = at(6, .7);
    if (brA > .02) {
      c.save(); c.globalAlpha = brA; c.strokeStyle = C.teal; c.lineWidth = 4; c.lineCap = 'round';
      for (const bx of [170, 330, 460]) for (let j = 0; j < 3; j++) { const y0 = 272 - j * 32, y1 = y0 - 32; c.beginPath(); c.moveTo(bx - 26, y1); c.lineTo(bx + 26, y0); c.moveTo(bx - 26, y0); c.lineTo(bx + 26, y1); c.stroke(); }
      c.restore();
    }
    // truck marker
    const ma = at(4, .5);
    if (ma > .02) {
      const mx = 170 + clamp((tX - 330) / 800, 0, 1) * 130;
      fillRR(c, mx - 30, 259, 60, 20, 6, C.orange, C.ink, 3.5);
      c.fillStyle = C.ink; c.beginPath(); c.arc(mx - 16, 281, 5, 0, 7); c.arc(mx + 16, 281, 5, 0, 7); c.fill();
    }
    c.restore();
  }
  // ---------- sky labels ----------
  tagPill(c, '٤ عوارض متوازية', 940, 430, { s: 32, bg: C.ink, col: '#fff', a: win(3, 4, .35), h: 64, w: 320 });
  tagPill(c, 'العارضة الأقرب للشاحنة تتحمّل أكثر', 900, 430, { s: 27, bg: C.orange, col: '#fff', a: win(4, 6, .4), h: 58, w: 500 });
  // torsion icon
  if (win(5, 7, .35) > .02) {
    const ta = win(5, 7, .35), ang = 0.32 * Math.sin(L * 4.2);
    c.save(); c.globalAlpha = ta; c.translate(1210, 420);
    c.save(); c.rotate(ang); fillRR(c, -34, -34, 68, 68, 8, '#7C8794', C.ink, 4); line(c, -34, -34, 34, 34, 'rgba(255,255,255,.4)', 3); c.restore();
    c.strokeStyle = C.orange; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, 62, -0.9 + ang, 1.1 + ang); c.stroke();
    c.restore();
    tagPill(c, 'التواء جانبي', 1210, 510, { s: 27, bg: C.orange, col: '#fff', a: ta, h: 54, w: 230 });
  }
  tagPill(c, 'روابط وعوارض عرضية', 980, 430, { s: 30, bg: C.teal, col: '#fff', a: at(6, .35) * off(7, .3), h: 60, w: 360 });
  tagPill(c, 'بلاطة خرسانية توزّع الحمل', 980, 430, { s: 30, bg: C.ink, col: '#fff', a: win(7, 8, .35), h: 60, w: 400 });
  // slip arrows + label
  const slA = win(15, 16, .3);
  if (slA > .02) {
    c.save(); c.globalAlpha = slA;
    const yA = DTop + SL + 22;
    arrow(c, 800 + slip, yA, 880 + slip, yA, C.red, 6, 18); arrow(c, 880, yA + 16, 800, yA + 16, C.teal, 6, 18);
    arrow(c, 1040 + slip, yA, 1120 + slip, yA, C.red, 6, 18); arrow(c, 1120, yA + 16, 1040, yA + 16, C.teal, 6, 18);
    c.restore();
    tagPill(c, 'انزلاق بين الخرسانة والفولاذ!', 1000, 380, { s: 32, bg: C.red, col: '#fff', a: slA, h: 64, w: 500 });
  }
  tagPill(c, 'مسامير القص تنقل القص بينهما', 1020, 380, { s: 29, bg: C.teal, col: '#fff', a: win(16, 18, .35), h: 60, w: 480 });
  // ---------- top-left info cards ----------
  const hx = 92, hy = 126;
  const wa = win(8, 10, .35);
  if (wa > .02) {
    card(c, hx, hy, 420, 130, { r: 22, fill: 'rgba(255,255,255,.92)' });
    c.save(); c.globalAlpha = wa;
    txt(c, 'لحظة... نضيف خرسانة؟', hx + 396, hy + 38, 24, C.ink, { align: 'right', w: 800 });
    fillRR(c, hx + 24, hy + 62, 372, 26, 13, 'rgba(32,36,42,.12)', null);
    const v = 0.42 + 0.5 * at(8, .8);
    fillRR(c, hx + 24, hy + 62, 372 * v, 26, 13, C.orange, null);
    txt(c, 'الوزن', hx + 396, hy + 112, 22, C.muted, { align: 'right', w: 700 });
    c.restore();
  }
  const ca = win(10, 12, .35);
  if (ca > .02) {
    card(c, hx, hy, 420, 220, { r: 22, fill: 'rgba(255,255,255,.92)' });
    c.save(); c.globalAlpha = ca;
    const sq = 5 * Math.sin(L * 5), cx0 = hx + 210, cy0 = hy + 100;
    fillRR(c, cx0 - 62 + sq, cy0 - 62, 124, 124, 10, C.concrete, C.ink, 4.5);
    c.save(); c.globalAlpha = ca * .5; for (let i = 0; i < 5; i++) { c.fillStyle = 'rgba(32,36,42,.35)'; c.beginPath(); c.arc(cx0 - 40 + (i * 37) % 84 + sq, cy0 - 36 + (i * 53) % 76, 3.5, 0, 7); c.fill(); } c.restore();
    arrow(c, cx0 - 150, cy0, cx0 - 74 + sq, cy0, C.red, 7, 20); arrow(c, cx0 + 150, cy0, cx0 + 74 + sq, cy0, C.red, 7, 20);
    badge(c, cx0 + 150, cy0 - 76, 26, true, ca);
    txt(c, 'الخرسانة تتحمّل الضغط', cx0, hy + 196, 26, C.ink, { w: 800 });
    c.restore();
  }
  // ---------- stress arrows (beats 12–14) ----------
  const stA = win(12, 15, .35);
  if (stA > .02) {
    c.save(); c.globalAlpha = stA;
    const yT = DTop - 34, yB = DTop + SL + GD + 34, wob = 7 * Math.sin(L * 3.4);
    for (const cx0 of [720, 960, 1200]) {
      arrow(c, cx0 - 70, yT, cx0 - 10 + wob, yT, C.red, 5, 16); arrow(c, cx0 + 70, yT, cx0 + 10 + wob, yT, C.red, 5, 16);
      arrow(c, cx0 - 70, yB, cx0 - 10 + wob, yB, C.teal, 5, 16); arrow(c, cx0 + 70, yB, cx0 + 10 + wob, yB, C.teal, 5, 16);
    }
    c.restore();
    tagPill(c, 'ضغط', 960, DTop - 74, { s: 28, bg: C.red, col: '#fff', a: stA, h: 52, w: 130 });
    tagPill(c, 'شد', 960, DTop + SL + GD + 72, { s: 28, bg: C.teal, col: '#fff', a: stA, h: 52, w: 130 });
    if (at(14, .4) > .02) tagPill(c, 'خرسانة بالأعلى · فولاذ بالأسفل', 960, 392, { s: 30, bg: C.ink, col: '#fff', a: stA * at(14, .4), h: 58, w: 460 });
  }
  // ---------- success/composite ----------
  const okA = at(19, .45);
  if (okA > .02) {
    badge(c, 820, 404, 34, true, okA);
    tagPill(c, 'مقطع مركّب حقيقي', 1010, 404, { s: 32, bg: '#FFFFFF', col: C.ink, bd: C.teal, a: okA * off(20, .3), h: 62, w: 350 });
  }
  tagPill(c, 'خلّينا نجرّب الشاحنة!', 1040, 404, { s: 32, bg: C.orange, col: '#fff', a: at(20, .35), h: 62, w: 350 });
};


/* ===== scene_07.js ===== */
DRAW[6] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const RIM = 640, xL = 520, xR = 1320, MIDX = 920, MSG = 268;
  valley(c, xL, xR, { rim: RIM });
  const sp = (a, b, from, to) => lerp(from, to, eIO(seg(L, a, b)));
  let span = 12; span = sp(q(10), q(10) + .55, 12, 24); span = sp(q(11), q(11) + .55, span, 48); span = sp(q(12), q(12) + .55, span, 100);
  const f = 12 / span;
  const cx0 = MIDX - 400 * f, cx1 = MIDX + 400 * f;
  const depth = Math.max(13, 58 * f), slab = Math.max(3, 22 * f);
  const sagS = clamp(9 * Math.pow(span / 12, 1.65), 0, 168) * (at(10, .6) > 0 ? 1 : 0.92) + 3 * Math.sin(L * 2.2) * (span > 20 ? 1 : 0);
  // supports
  for (const px of [cx0, cx1]) {
    const sw = Math.max(14, 54 * f);
    fillRR(c, px - sw / 2, RIM + depth, sw, Math.max(10, 22 * f), 4, '#20242A', C.ink, Math.max(2, 3.5 * f));
  }
  // deck
  const curve = deckSide(c, cx0, cx1, RIM, depth, sagS, { slab, flange: '#5E6876', web: '#7C8794', lw: Math.max(2, 3.6 * Math.sqrt(f)), road: true });
  // load path cues (only at 12 m)
  if (f > .9) {
    const tx = lerp(330, 1490, eIO(seg(L, q(0), q(4) + 0.55)));
    // 1 wheels press slab
    const w1 = win(1, 2, .3);
    if (w1 > .02) { for (const wx of [tx - 42, tx + 44]) { glow(c, wx, RIM + 2, 62, C.orange, .55 * w1); arrow(c, wx, RIM - 86, wx, RIM - 14, C.orange, 6, 18); } }
    // 2 slab spreads to girders
    const w2 = win(2, 3, .3);
    if (w2 > .02) {
      c.save(); c.globalAlpha = w2;
      for (let i = 0; i < 7; i++) { const x = lerp(xL + 90, xR - 90, i / 6); const yy = RIM + curve(x); arrow(c, x, yy + 6, x, yy + slab + 16, C.orange, 5, 14); }
      c.restore();
      tagPill(c, 'البلاطة توزّع على ٤ عوارض', 920, MSG, { s: 30, bg: C.orange, col: '#fff', a: w2, h: 58, w: 400 });
    }
    // 3 to supports
    const w3 = win(3, 4, .3);
    if (w3 > .02) {
      c.save(); c.globalAlpha = w3;
      for (const px of [xL, xR]) { arrow(c, px, RIM + depth + 26, px, RIM + depth + 150, C.teal, 7, 20); glow(c, px, RIM + depth + 12, 60, C.teal, .6); }
      c.restore();
      tagPill(c, 'إلى الدعامات... إلى الأرض', 920, MSG, { s: 30, bg: C.teal, col: '#fff', a: w3, h: 58, w: 380 });
    }
    // 4 arrives
    const w4 = win(4, 6, .35);
    badge(c, 836, MSG, 42, true, w4);
    tagPill(c, 'وصلت!', 984, MSG, { s: 44, bg: C.teal, col: '#fff', a: w4, h: 78, w: 190 });
    // 5 excellent
    const w5 = win(5, 6, .3);
    if (w5 > .02) {
      tagPill(c, 'ممتاز!', 960, MSG, { s: 52, bg: C.teal, col: '#fff', a: w5, h: 86, w: 240 });
      c.save(); c.globalAlpha = w5; for (let i = 0; i < 10; i++) { const a = i * .628 + L * 2; line(c, 960 + Math.cos(a) * 170, MSG + Math.sin(a) * 60, 960 + Math.cos(a) * 200, MSG + Math.sin(a) * 74, C.teal, 5); } c.restore();
    }
  }
  // truck (scaled with bridge)
  let tx;
  if (L < q(10)) tx = lerp(330, 1380, eIO(seg(L, q(0), q(4) + 0.55)));
  else tx = cx1 + 58 * f;
  const ts = 0.66;
  const tScale = Math.max(0.1, ts * f);
  const sagAtTx = tx > cx0 && tx < cx1 ? sagS * 4 * ((tx - cx0) / (cx1 - cx0)) * (1 - (tx - cx0) / (cx1 - cx0)) : 0;
  truck(c, tx, RIM + sagAtTx, tScale, { spin: (L < q(4) + 1 ? (tx - 330) * 0.05 : 0) });
  // pause cards
  const w6 = win(6, 7, .25);
  if (w6 > .02) tagPill(c, 'خلص الفيديو؟', 960, MSG, { s: 40, bg: C.ink, col: '#fff', a: w6, h: 76, w: 290 });
  const w7 = at(7, .25) * off(8, .2);
  if (w7 > .02) { c.save(); c.globalAlpha = w7; txt(c, 'لا.', 960, 300, 150, C.red, { w: 800 }); c.restore(); }
  const w8 = win(8, 10, .3);
  if (w8 > .02) tagPill(c, 'الجسر يعبر ١٢ متر فقط!', 960, MSG, { s: 36, bg: C.red, col: '#fff', a: w8, h: 68, w: 370 });
  const w9 = at(9, .3) * off(10, .2);
  if (w9 > .02) tagPill(c, 'نحرّك الجهة الثانية...', 960, MSG + 72, { s: 30, bg: C.ink, col: '#fff', a: w9, h: 58, w: 320 });
  // span dim + counter
  const anySpan = at(3, .4);
  if (anySpan > .02) {
    dimH(c, xL, xR, RIM + 96, '', C.ink, { a: anySpan * .9 });
    tagPill(c, ar(Math.round(span)) + ' متر', 920, 150, { s: 46, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: anySpan * (L > q(9) ? 1 : .5) * off(13, .3), h: 78, w: 230 });
  }
  // failure question at 100 m
  const failA = at(13, .35);
  if (failA > .02) {
    c.save(); c.globalAlpha = failA;
    badge(c, 1100, 250, 44, false, 1, '#FFFFFF');
    c.restore();
    tagPill(c, 'هل يصمد التصميم؟', 880, 250, { s: 34, bg: C.red, col: '#fff', a: failA, h: 66, w: 340 });
  }
};


/* ===== scene_08.js ===== */
/* Scene 8 — القوانين / الحجم يغيّر قوانين اللعبة */
DRAW[7] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const pop = (k, d = 0.3) => 1 + 0.16 * Math.sin(Math.PI * clamp((L - q(k)) / d));

  /* ================= Phase A: beam scaling (beats 0–5) ================= */
  const pa = 1 - at(5, .45);
  if (pa > .01) {
    c.save(); c.globalAlpha = pa;
    const mult = 1 + at(0, .8) + 2 * at(3, .8);
    const half = 150 * mult, mid = 960, top = 424, dep = 36;
    const sagM = 8 + 28 * at(0, .9) + 24 * at(2, .7) + 92 * at(4, .9);
    const xa = mid - half, xb = mid + half;
    for (const px of [xa, xb]) {
      fillRR(c, px - 24, top + dep, 48, 46, 6, '#3A4350', C.ink, 4);
      fillRR(c, px - 38, top + dep + 40, 76, 14, 5, '#20242A');
    }
    beamI(c, xa, xb, top, dep, { sag: sagM, tf: 12, flange: '#5E6876', web: mixHex('#7C8794', '#C4574F', at(4, .8)), lw: 4 });
    // ruler
    const yd = 618;
    line(c, xa, yd, xb, yd, rgba(C.ink, .45), 3);
    for (const px of [xa, xb]) line(c, px, yd - 12, px, yd + 12, rgba(C.ink, .7), 3.5);
    tagPill(c, mult < 1.6 ? 'L' : mult < 3.5 ? '×٢ الطول' : '×٤ الطول', mid, yd + 40, { s: 25, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .22), a: at(0, .35) });

    // stat cards: right = length, mid = weight, left = moment
    const cy = 136, cw = 286, chh = 132;
    const stat = (cx, label, value, a, col, k) => {
      if (a <= .01) return;
      c.save(); c.globalAlpha = a;
      card(c, cx - cw / 2, cy, cw, chh, { r: 24, fill: 'rgba(255,255,255,.94)' });
      txt(c, label, cx, cy + 36, 24, C.muted, { w: 800 });
      const scp = (k != null ? pop(k, .34) : 1);
      c.save(); c.translate(cx, cy + 86); c.scale(scp, scp);
      txt(c, value, 0, 0, 54, col, { w: 800 });
      c.restore(); c.restore();
    };
    stat(1340, 'الطول', at(3, .3) > .5 ? '×٤' : '×٢', at(0, .35), C.ink, at(3, .3) > .5 ? 3 : 0);
    stat(960, 'الوزن', at(3, .3) > .5 ? '×٤' : '×٢', at(0, .45), C.orange, at(3, .3) > .5 ? 3 : 0);
    const momA = at(1, .35);
    if (momA > .01) stat(580, 'عزم الانحناء', at(2, .25) > .5 ? '×٤' : '؟', momA, at(2, .25) > .5 ? C.orange : C.ink, at(2, .25) > .5 ? 2 : null);
    // ×16 moment at beat 4
    const b4 = at(4, .3);
    if (b4 > .01) {
      c.save(); c.globalAlpha = b4;
      card(c, 580 - cw / 2, cy, cw, chh, { r: 24, fill: C.red, bd: C.ink, lw: 4 });
      txt(c, 'عزم الانحناء', 580, cy + 36, 24, 'rgba(255,255,255,.92)', { w: 800 });
      c.save(); c.translate(580, cy + 86); const s16 = pop(4, .38); c.scale(s16, s16);
      txt(c, '×١٦', 0, 0, 62, '#FFFFFF', { w: 800 }); c.restore(); c.restore();
    }
    c.restore();
  }

  /* ================= Phase B: quartic curve (beats 5–7) ================= */
  const ga = at(5, .5) * (1 - at(7, .35));
  if (ga > .01) {
    const OX = 480, OY = 626, X2 = 1260, TOP = 300, BASE = 626;
    const X = v => OX + (v - 1) * (X2 - OX), Y = val => OY - (val / 16) * (OY - TOP);
    c.save(); c.globalAlpha = ga;
    card(c, 400, 210, 1010, 520, { r: 30, fill: 'rgba(255,255,255,.88)' });
    // axes
    arrow(c, OX, OY, 1390, OY, rgba(C.ink, .65), 3.5, 16);
    arrow(c, OX, OY, OX, 262, rgba(C.ink, .65), 3.5, 16);
    txt(c, 'الطول', OX - 20, 250, 23, C.muted, { align: 'right', w: 800 });
    c.save(); c.translate(436, 320); txt(c, 'الانحناء', 0, 0, 23, C.red, { w: 800 }); c.restore();
    for (const [v, lb] of [[1, 'L'], [1.5, '١.٥×'], [2, '×٢']]) {
      line(c, X(v), OY - 7, X(v), OY + 7, rgba(C.ink, .5), 3);
      txt(c, lb, X(v), OY + 30, 23, C.ink, { w: 800 });
    }
    // bridge itself line ×2
    const lp = eOut(clamp((L - q(5) - .2) / .8));
    if (lp > .01) {
      line(c, OX, OY, lerp(OX, X2, lp), lerp(OY, Y(2), lp), C.teal, 5, [12, 9]);
      if (lp > .9) tagPill(c, 'الجسر نفسه ×٢', 1160, Y(2) - 34, { s: 24, bg: '#FFFFFF', col: '#0F766E', bd: C.teal });
    }
    // deflection curve ∝ L^4
    const cp = eIO(clamp((L - q(5) - .45) / 1.5));
    if (cp > .01) {
      c.save();
      c.beginPath();
      const N = 48;
      for (let i = 0; i <= N; i++) { const u = cp * i / N, v = 1 + u, val = 16 * Math.pow(u, 4), x = X(v), y = Y(val); i ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.strokeStyle = C.red; c.lineWidth = 7; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
      if (cp >= 1) {
        const px = X2, py = Y(16);
        glow(c, px, py, 60, C.red, .5);
        c.fillStyle = C.red; c.beginPath(); c.arc(px, py, 12, 0, 7); c.fill();
        c.strokeStyle = '#fff'; c.lineWidth = 4; c.stroke();
        line(c, px, py + 16, px, OY - 4, rgba(C.red, .55), 3, [8, 8]);
        const sc = 1 + 0.16 * Math.sin(Math.PI * clamp((L - q(5) - 1.95) / .3));
        c.save(); c.translate(px - 128, py + 58); c.scale(sc, sc); txt(c, '×١٦', 0, 0, 66, C.red, { w: 800 }); c.restore();
      }
      c.restore();
    }
    txt(c, 'نفس الصلابة ونفس الحمل لكل متر', 904, 152, 28, C.ink, { w: 800, a: at(5, .4) * off(6, .25) });
    tagPill(c, 'الانحناء يتضاعف أسرع بكثير من الجسر نفسه', 960, 118, { s: 31, bg: C.orange, col: '#fff', a: win(6, 7, .35), h: 64, w: 640 });
    c.restore();
  }

  /* ================= Phase C: feedback loop (beats 7–11) ================= */
  const la = at(7, .4) * (1 - at(11, .4));
  if (la > .01) {
    c.save(); c.globalAlpha = la;
    const cx = 520, cy = 404, rx = 246, ry = 172;
    const cycle = at(7, .35) + at(8, .35) + at(9, .35) + at(10, .35); // 0..4
    const nodes = [
      [cx, cy - ry, 'عمق أكبر'], [cx + rx, cy, 'وزن أكبر'], [cx, cy + ry, 'فولاذ أكثر'], [cx - rx, cy, 'وزن أكثر']
    ];
    // ring track + travelling highlights
    c.save(); c.strokeStyle = rgba(C.orange, .35); c.lineWidth = 6; c.setLineDash([14, 14]);
    c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, 6.2832); c.stroke(); c.restore();
    for (let k = 0; k < 4; k++) {
      const ak = at(7 + k, .28);
      if (ak <= .01) continue;
      const nxt = nodes[(k + 1) % 4], cur = nodes[k];
      // arc arrow from cur to nxt
      const a0 = Math.atan2((cur[1] - cy) / ry, (cur[0] - cx) / rx), a1 = Math.atan2((nxt[1] - cy) / ry, (nxt[0] - cx) / rx);
      let da = a1 - a0; if (da <= 0) da += 6.2832;
      c.save(); c.globalAlpha = la * ak; c.strokeStyle = C.orange; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, a0 + 0.34, a0 + da - 0.34); c.stroke();
      const ah = a0 + da - 0.34, hx = cx + Math.cos(ah) * rx, hy = cy + Math.sin(ah) * ry;
      const tx = -Math.sin(ah) * rx, ty = Math.cos(ah) * ry, tl = Math.hypot(tx, ty);
      const ang = Math.atan2(ty / tl, tx / tl);
      c.translate(hx, hy); c.rotate(ang); c.fillStyle = C.orange; c.beginPath(); c.moveTo(18, 0); c.lineTo(-10, -12); c.lineTo(-10, 12); c.closePath(); c.fill();
      c.restore();
    }
    // centre mini cross-section growing deeper
    const md = 62 + 16 * cycle;
    c.save(); c.translate(cx, cy);
    fillRR(c, -52, -md / 2, 104, 14, 4, '#5B6470', C.ink, 4);
    fillRR(c, -52, md / 2 - 14, 104, 14, 4, '#5B6470', C.ink, 4);
    fillRR(c, -9, -md / 2 + 10, 18, md - 20, 3, '#AEB6BF', C.ink, 3.5);
    c.restore();
    txt(c, 'كل دورة', cx, cy - md / 2 - 26, 24, C.muted, { w: 800 });
    txt(c, '…أثقل', cx, cy + md / 2 + 28, 27, C.orange, { w: 800 });
    // nodes
    nodes.forEach(([nx, ny, label], k) => {
      const ak = at(7 + k, .3);
      const lit = ak;
      c.save(); c.globalAlpha = la * clamp(.35 + ak * .8);
      const nw = 224, nh = 78, scn = 1 + 0.08 * Math.sin(Math.PI * clamp((L - q(7 + k)) / 0.34)) * (L >= q(7 + k) ? 1 : 0);
      c.translate(nx, ny); c.scale(scn, scn);
      if (ak > .02) { c.shadowColor = 'rgba(255,138,0,.35)'; c.shadowBlur = 26; c.shadowOffsetY = 6; }
      rr(c, -nw / 2, -nh / 2, nw, nh, 20); c.fillStyle = ak > .02 ? mixHex('#FFFFFF', C.orange, ak) : '#FFFFFF'; c.fill(); c.shadowColor = 'transparent';
      c.strokeStyle = ak > .02 ? C.orange : rgba(C.ink, .22); c.lineWidth = 3.5; c.stroke();
      txt(c, label, 0, 2, 32, ak > .5 ? '#FFFFFF' : C.muted, { w: 800 });
      c.restore();
    });
    // gauge panel
    const wv = clamp(0.24 + 0.76 * cycle / 4);
    card(c, 990, 214, 730, 306, { r: 30, fill: 'rgba(255,255,255,.94)' });
    txt(c, 'وزن الجسر', 1680, 262, 28, C.ink, { align: 'right', w: 800 });
    txt(c, 'يزيد أكثر... وأكثر', 1040, 262, 24, C.muted, { align: 'left', w: 700 });
    fillRR(c, 1036, 304, 638, 48, 24, 'rgba(32,36,42,.10)', null);
    const colG = mixHex(C.orange, C.red, clamp((wv - .55) / .35));
    fillRR(c, 1674 - 638 * wv, 304, 638 * wv, 48, 24, colG, null);
    // needle triangles under bar
    const nx2 = 1674 - 638 * wv;
    c.save(); c.fillStyle = C.ink; c.beginPath(); c.moveTo(nx2, 362); c.lineTo(nx2 - 12, 382); c.lineTo(nx2 + 12, 382); c.closePath(); c.fill(); c.restore();
    // small loop arrows + label
    txt(c, 'عمق أكثر ← وزن أكثر ← فولاذ أكثر ← وزن أكثر', 1355, 436, 24, C.ink, { w: 700 });
    const warn = at(10, .35);
    if (warn > .01) tagPill(c, 'حلقة مغلقة!', 1355, 480, { s: 30, bg: C.red, col: '#fff', a: warn });
    c.restore();
  }

  /* ================= Phase D: cut the web steel (beats 11–12) ================= */
  const da = at(11, .45);
  if (da > .01) {
    c.save(); c.globalAlpha = da;
    const x0 = 372, x1 = 1548, yT = 336, dep = 196;
    beamI(c, x0, x1, yT, dep, { tf: 38, flange: '#5E6876', web: '#AEB6BF', lw: 4.5 });
    const xm = (x0 + x1) / 2;
    // cutouts in web
    const cuts = 6, cw = 128, chh = 70;
    for (let i = 0; i < cuts; i++) {
      const p = eOut(clamp((L - q(12) - .2 - i * 0.12) / 0.32));
      if (p <= 0) continue;
      const gx = lerp(500, 1420, i / (cuts - 1)), gy = yT + dep / 2;
      const w = cw * p, h = chh * p;
      c.save(); c.translate(gx, gy);
      glow(c, 0, 0, 110 * p, C.orange, .35 * p);
      rr(c, -w / 2, -h / 2, w, h, 22); c.fillStyle = C.bg; c.fill();
      c.strokeStyle = C.orange; c.lineWidth = 5; c.setLineDash([13, 9]); c.stroke(); c.setLineDash([]);
      // falling steel bits
      const fall = (L * 0.9 + i * 0.37) % 1.25;
      for (let j = 0; j < 2; j++) {
        const fy = 44 + ((fall + j * .5) % 1.25) * 96, al = 1 - clamp((fy - 44) / 96);
        if (p >= 1) { c.save(); c.globalAlpha = da * al * .9; fillRR(c, -24 + (j ? 30 : -12), fy, 24, 13, 4, j ? '#5E6876' : '#7C8794', rgba(C.ink, .45), 2.5); c.restore(); }
      }
      c.restore();
    }
    // titles
    tagPill(c, 'شي مختلف...', 960, 196, { s: 40, bg: C.ink, col: '#fff', a: at(11, .35) * (1 - at(12, .3)), h: 78, w: 330 });
    const q12 = at(12, .35);
    if (q12 > .01) {
      c.save(); c.globalAlpha = q12;
      tagPill(c, 'ليش ما نحذف جزءاً كبيراً من الفولاذ؟', 960, 186, { s: 38, bg: C.orange, col: '#fff', h: 82, w: 760 });
      c.restore();
    }
    // label for middle web before holes
    tagPill(c, 'الجزء الأوسط', 960, 572 + 58, { s: 26, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .2), a: at(11, .4) * (1 - at(12, .35)) });
    c.restore();
  }
};


/* ===== scene_09.js ===== */
/* Scene 9 — المثلثات / سر المثلثات */
DRAW[8] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const X0 = 260, X1 = 1660, yT = 388, yB = 622, CH = 40, iT = yT + CH, iB = yB - CH;
  const STEEL = '#5B6470', WEB = '#AEB6BF';
  const tp = t => smooth(clamp((L - t) / .3));
  const insetA = at(8, .4) * (1 - at(11, .35));
  const tilesA = at(16, .3) * (1 - at(17, .35));

  /* ============ camera (zoom out at beats 18–19) ============ */
  const zoom = 1 - 0.38 * eIO(seg(L, q(18), q(18) + 1.3));
  c.save();
  c.translate(960, 540); c.scale(zoom, zoom); c.translate(-960, -540);

  /* ---------- valley ---------- */
  const valA = at(11, .45) * (1 - at(18, .55));
  if (valA > .02) { c.save(); c.globalAlpha = valA; valley(c, 250, 1670, { rim: 690 }); c.restore(); }
  const valB = at(18, .55);
  if (valB > .02) { c.save(); c.globalAlpha = valB; valley(c, -580, 2500, { rim: 690 }); c.restore(); }
  const pedA = at(11, .45) * (1 - at(18, .5));
  if (pedA > .02) {
    c.save(); c.globalAlpha = pedA;
    for (const px of [X0, X1]) fillRR(c, px - 26, yB, 52, 72, 6, '#3A4350', C.ink, 4);
    c.restore();
  }
  const pierA = at(18, .5);
  if (pierA > .02) {
    c.save(); c.globalAlpha = pierA;
    for (const px of [X0, X1]) { fillRR(c, px - 24, yB, 48, 980, 8, '#434C58', C.ink, 4); fillRR(c, px - 36, yB - 4, 72, 18, 5, '#20242A'); }
    c.restore();
    const rise = eIO(seg(L, q(19) + .05, q(19) + .72));
    if (rise > .01) {
      const py = lerp(1630, 612, rise);
      pylon(c, 960, 1630, py, 156, { col: '#3A4350', col2: '#55606D', lw: 4.5 });
      fillRR(c, 960 - 58, py - 14, 116, 22, 6, '#20242A', C.ink, 4);
    }
  }

  /* ---------- truss parameters ---------- */
  const shear = 92 * eIO(seg(L, q(5) + .12, q(5) + 1.15)) * (1 - .5 * at(6, .55) - .5 * at(7, .45));
  const m = 5 + eIO(seg(L, q(11) + .05, q(11) + .85)) + eIO(seg(L, q(15), q(15) + .65));
  const nPan = Math.ceil(m - 1e-6);
  const bd = i => X0 + (X1 - X0) * Math.min(1, i / m);
  const xt = i => bd(i) + shear, xb = i => bd(i);
  const webA = 1 - at(2, .75);
  const diagP = at(6, .7) * .62 + at(7, .5) * .38;
  const tA = at(12, .45), cA = at(13, .45);
  const bz = at(14, .45) * (1 - at(15, .65));
  const fB = smooth(clamp((L - q(15) - .85) / .45));
  const fC = smooth(clamp((L - q(15) - 1.75) / .45));
  const dimT = clamp(1 - .76 * insetA - .7 * tilesA, .16, 1);

  c.save();
  /* ============ truss ============ */
  // diagonals
  for (let i = 0; i < nPan; i++) {
    const da = i < 5 ? eOut(clamp(diagP * 5.2 - i)) : at(11, .6);
    if (da <= .01) continue;
    const even = i % 2 === 0;
    const x1 = even ? xb(i) : xt(i), y1 = even ? iB : iT;
    const x2 = even ? xt(i + 1) : xb(i + 1), y2 = even ? iT : iB;
    const col = even ? mixHex('#7C8794', C.teal, tA) : mixHex('#7C8794', C.red, cA);
    c.save(); c.globalAlpha = dimT * da;
    if (i === 3 && bz > .05) {
      // buckled long compression member
      const wg = 38 * bz * (1 + .16 * Math.sin(L * 9));
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
      const nx = -dy / len, ny = dx / len;
      const cx = mx - nx * 2 * wg, cy = my - ny * 2 * wg;
      glow(c, cx, cy, 130, C.red, .38);
      line(c, x1, y1, x2, y2, rgba(C.red, .35), 3, [9, 8]);
      curveQ(c, x1, y1, cx, cy, x2, y2, C.ink, 22, 'round');
      curveQ(c, x1, y1, cx, cy, x2, y2, C.red, 14, 'round');
      curveQ(c, x1, y1, cx, cy, x2, y2, 'rgba(255,255,255,.25)', 3, 'round');
    } else if (i === 3 && fB > .01) {
      // stronger boxed section
      line(c, x1, y1, x2, y2, C.ink, 30);
      line(c, x1, y1, x2, y2, mixHex('#5B6470', '#3A4350', fB), 21);
      line(c, x1, y1, x2, y2, 'rgba(255,255,255,.22)', 4);
      const mang = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
      for (const [qx, qy] of [[x1, y1], [x2, y2]]) { c.save(); c.translate(qx, qy); c.rotate(mang); fillRR(c, -22, -7, 44, 14, 4, '#20242A', C.ink, 3); c.restore(); }
    } else {
      line(c, x1, y1, x2, y2, C.ink, 18);
      line(c, x1, y1, x2, y2, col, 10);
    }
    c.restore();
  }
  // verticals
  for (let i = 0; i <= nPan; i++) {
    line(c, xt(i), iT, xb(i), iB, C.ink, 17);
    line(c, xt(i), iT, xb(i), iB, '#7C8794', 9);
  }
  // solid web (beats 0–2)
  if (webA > .02) {
    c.save(); c.globalAlpha = dimT * webA;
    rr(c, X0, iT, X1 - X0, iB - iT, 0); c.fillStyle = WEB; c.fill();
    c.strokeStyle = C.ink; c.lineWidth = 4; c.stroke();
    c.restore();
  }
  // chords
  c.save(); c.globalAlpha = dimT;
  ribbon(c, X0 + shear, X1 + shear, () => yT, () => iT, STEEL, C.ink, 4.5, 30);
  ribbon(c, X0, X1, () => iB, () => yB, STEEL, C.ink, 4.5, 30);
  line(c, X0 + shear + 10, yT + 6, X1 + shear - 10, yT + 6, 'rgba(255,255,255,.22)', 3);
  c.restore();

  // flange highlight (beat 1)
  const hlA = at(1, .45) * off(2, .35);
  if (hlA > .02) {
    c.save(); c.globalAlpha = dimT * hlA; c.strokeStyle = C.orange; c.lineWidth = 5; c.setLineDash([16, 10]);
    rr(c, X0 - 8, yT - 8, X1 - X0 + 16, CH + 16, 12); c.stroke();
    rr(c, X0 - 8, yB - CH - 8, X1 - X0 + 16, CH + 16, 12); c.stroke();
    c.restore();
  }
  // rectangle outlines (beat 3)
  const rA = win(3, 4, .35);
  if (rA > .02) {
    c.save(); c.globalAlpha = dimT * rA; c.strokeStyle = C.orange; c.lineWidth = 5; c.setLineDash([15, 10]);
    for (let i = 0; i < nPan; i++) { rr(c, bd(i) + 8, iT + 5, bd(i + 1) - bd(i) - 16, iB - iT - 10, 12); c.stroke(); }
    c.restore();
  }
  // joints
  const jA = at(3, .45);
  if (jA > .02) {
    c.save(); c.globalAlpha = dimT * jA;
    for (let i = 0; i <= nPan; i++) for (const [jx, jy] of [[xt(i), iT], [xb(i), iB]]) fillRR(c, jx - 11, jy - 11, 22, 22, 11, '#FFFFFF', C.ink, 3.5);
    c.restore();
  }
  // lateral braces (fix C)
  if (fC > .02) {
    c.save(); c.globalAlpha = dimT * fC;
    line(c, xt(1), yT - 26, xt(nPan - 1), yT - 26, rgba(C.teal, .8), 4, [10, 8]);
    for (let i = 1; i < nPan; i++) {
      const x = xt(i), y = yT - 26;
      line(c, x - 11, y - 11, x + 11, y + 11, C.teal, 5); line(c, x - 11, y + 11, x + 11, y - 11, C.teal, 5);
      line(c, x, y + 10, x, y + 4, rgba(C.teal, .8), 3);
    }
    c.restore();
  }
  // truck (beat 11)
  if (L >= q(11) - .05 && L < q(12) + 1.15) {
    const tx = lerp(408, 1520, eIO(seg(L, q(11) + .05, q(12) + 1.0)));
    c.save(); c.globalAlpha = dimT;
    truck(c, tx, yT, 0.56, { spin: tx / 24 });
    c.restore();
  }
  c.restore(); // end truss alpha group
  c.restore(); // end camera
  /* ============ UI: weight card ============ */
  const wA = at(4, .45) * (1 - at(18, .4));
  if (wA > .02) {
    let wv = lerp(0.86, 0.34, eIO(seg(L, q(4), q(4) + .8)));
    wv = lerp(wv, 0.24, at(17, .5));
    const popW = 1 + 0.14 * Math.sin(Math.PI * clamp((L - q(4) - .5) / .35));
    c.save(); c.globalAlpha = wA; c.translate(264, 188); c.scale(popW, popW); c.translate(-264, -188);
    card(c, 84, 130, 360, 116, { r: 24 });
    txt(c, 'وزن الجسر', 420, 160, 24, C.ink, { align: 'right', w: 800 });
    fillRR(c, 108, 188, 312, 26, 13, 'rgba(32,36,42,.10)');
    fillRR(c, 108 + 312 * (1 - wv), 188, 312 * wv, 26, 13, mixHex(C.red, C.teal, clamp((0.86 - wv) / 0.5)));
    c.restore();
  }

  /* ============ UI: beat chips ============ */
  const chip = (text, x, y, a, bg, col = '#fff', s = 30) => { if (a > .01) tagPill(c, text, x, y, { s, bg, col, a, h: s * 1.95 }); };
  chip('عارضة فولاذية عميقة', 960, 170, tp(q(0)) * (1 - tp(q(1))), C.ink, '#fff', 30);
  chip('نحتفظ بالأعلى والأسفل', 960, 170, tp(q(1)) * (1 - tp(q(2))), C.orange, '#fff', 30);
  chip('نستبدل الجدار بقضبان', 960, 170, tp(q(2)) * (1 - tp(q(3))), C.ink, '#fff', 30);
  chip('مجموعة مستطيلات', 960, 170, tp(q(3)) * (1 - tp(q(4))), C.orange, '#fff', 34);
  chip('أخف بكثير!', 960, 170, tp(q(4)) * (1 - tp(q(5))), C.teal, '#fff', 38);
  chip('وصلات مفصلية', 960, 170, tp(q(5)) * (1 - tp(q(5) + .95)), C.ink, '#fff', 30);
  chip('تميل وتتغيّر أشكالها!', 960, 170, tp(q(5) + 1.0) * (1 - tp(q(6))), C.red, '#fff', 32);
  chip('نضيف قضباناً مائلة', 960, 170, tp(q(6)) * (1 - tp(q(7))), C.orange, '#fff', 32);
  chip('صار مثلثين!', 960, 170, tp(q(7)) * (1 - tp(q(8))), C.teal, '#fff', 34);
  chip('بعض القضبان تشد', 560, 170, tp(q(12)) * (1 - tp(q(14))), C.teal, '#fff', 30);
  chip('وبعضها تضغط', 1360, 170, tp(q(13)) * (1 - tp(q(14))), C.red, '#fff', 30);
  chip('خطر الانبعاج!', 960, 170, tp(q(14)) * (1 - tp(q(15))), C.red, '#fff', 38);
  const fixes = [['أطوال أقصر', 1220, 0], ['مقطع أقوى', 960, .85], ['روابط جانبية', 700, 1.75]];
  fixes.forEach(([lb, fx, dt]) => chip(lb, fx, 170, tp(q(15) + dt) * (1 - tp(q(16))), C.teal, '#fff', 27));
  chip('أخف وأكثر كفاءة', 960, 170, tp(q(17)) * (1 - tp(q(18))), C.teal, '#fff', 36);
  chip('الوادي بعده طويل!', 960, 150, tp(q(18)) * (1 - tp(q(19))), C.ink, '#fff', 36);
  chip('ليش ما نحط دعامة بالنص؟', 960, 150, tp(q(19)), C.orange, '#fff', 36);

  /* ============ UI: applications tiles (beat 16) ============ */
  if (tilesA > .02) {
    const apps = [['جسر', 1530], ['رافعة', 1150], ['برج كهرباء', 770], ['طائرة', 390]];
    apps.forEach(([lb, ax], k) => {
      const a = tilesA * eOut(clamp((L - q(16) - .1 - k * .22) / .35));
      if (a <= .01) return;
      c.save(); c.globalAlpha = a; c.translate(ax, 336 + (1 - a) * 16);
      card(c, -150, -100, 300, 196, { r: 26, fill: 'rgba(255,255,255,.96)', bd: rgba(C.ink, .1) });
      const gx = -100, gy = -30, gw = 200, gh = 66, n = 4;
      line(c, gx, gy, gx + gw, gy, C.ink, 7); line(c, gx, gy + gh, gx + gw, gy + gh, C.ink, 7);
      for (let i = 0; i <= n; i++) { const x = gx + gw * i / n; line(c, x, gy, x, gy + gh, rgba(C.ink, .75), 4); }
      for (let i = 0; i < n; i++) { const x0 = gx + gw * i / n, x1 = gx + gw * (i + 1) / n; line(c, i % 2 ? x0 : x1, gy + gh, i % 2 ? x1 : x0, gy, i % 2 ? C.red : C.teal, 6); }
      txt(c, lb, 0, 68, 30, C.ink, { w: 800 });
      c.restore();
    });
  }

  /* ============ UI: inset triangle rigidity demo (beats 8–10) ============ */
  if (insetA > .02) {
    c.save(); c.globalAlpha = insetA;
    card(c, 520, 176, 880, 504, { r: 34, fill: 'rgba(255,255,255,.97)', bd: rgba(C.ink, .08) });
    const Bp = [724, 588], Cp = [1196, 588], Ap = [960, 318];
    const rB = Math.hypot(Ap[0] - Bp[0], Ap[1] - Bp[1]);
    const rC = Math.hypot(Ap[0] - Cp[0], Ap[1] - Cp[1]);
    const aB = Math.atan2(Ap[1] - Bp[1], Ap[0] - Bp[0]);
    const aC = Math.atan2(Ap[1] - Cp[1], Ap[0] - Cp[0]);
    c.save(); c.strokeStyle = rgba(C.orange, .8); c.lineWidth = 4; c.setLineDash([12, 10]);
    c.beginPath(); c.arc(Bp[0], Bp[1], rB, aB - .34, aB + .34); c.stroke();
    c.beginPath(); c.arc(Cp[0], Cp[1], rC, aC - .34, aC + .34); c.stroke();
    c.restore();
    // ghost attempt
    const tryA = at(8, .35) * (1 - at(9, .35));
    if (tryA > .02) {
      const phi = 0.115 * Math.sin((L - q(8)) * 3.3) * tryA;
      const A2 = [Bp[0] + rB * Math.cos(aB + phi), Bp[1] + rB * Math.sin(aB + phi)];
      c.save(); c.globalAlpha = insetA * tryA;
      line(c, Bp[0], Bp[1], A2[0], A2[1], rgba(C.red, .8), 4, [10, 8]);
      line(c, Cp[0], Cp[1], A2[0], A2[1], rgba(C.red, .8), 4, [10, 8]);
      const d2 = Math.hypot(A2[0] - Cp[0], A2[1] - Cp[1]);
      if (Math.abs(d2 - rC) > 14) tagPill(c, d2 > rC ? 'الضلع يطول!' : 'الضلع يقصر!', 1166, 500 + (1 - phi * 30), { s: 23, bg: C.red, col: '#fff', h: 44 });
      glow(c, A2[0], A2[1], 38, C.orange, .6);
      fillRR(c, A2[0] - 12, A2[1] - 12, 24, 24, 12, C.orange, C.ink, 3.5);
      c.restore();
    }
    // fixed bars
    const bar = (P, Q) => { line(c, P[0], P[1], Q[0], Q[1], C.ink, 22); line(c, P[0], P[1], Q[0], Q[1], '#6C7683', 13); line(c, P[0], P[1], Q[0], Q[1], 'rgba(255,255,255,.2)', 3); };
    bar(Bp, Cp); bar(Bp, Ap); bar(Cp, Ap);
    const lockA = at(9, .35);
    if (lockA > .02) glow(c, Ap[0], Ap[1], 80, C.teal, .42 * lockA);
    for (const P of [Bp, Cp, Ap]) fillRR(c, P[0] - 14, P[1] - 14, 28, 28, 14, '#FFFFFF', C.ink, 4);
    // status texts
    const t8 = win(8, 9, .35);
    if (t8 > .02) txt(c, 'حاول تغيّر الشكل... بدون تطويل أو تقصير الأضلاع', 960, 644, 25, C.muted, { w: 700, a: t8 });
    const nA = at(9, .3) * (1 - at(10, .3));
    if (nA > .02) { c.save(); c.globalAlpha = insetA * nA; txt(c, 'ما تگدر!', 960, 232, 60, C.red, { w: 800 }); c.restore(); }
    const okA = at(10, .35);
    if (okA > .02) {
      c.save(); c.globalAlpha = insetA * okA;
      badge(c, 852, 236, 27, true, 1);
      tagPill(c, 'مستقر!', 986, 236, { s: 36, bg: C.teal, col: '#fff', h: 66, r: 33 });
      txt(c, 'المثلث أساس كل الهياكل', 960, 644, 28, '#0F766E', { w: 800 });
      c.restore();
    }
    c.restore();
  }
};


/* ===== scene_10.js ===== */
// A consistent river elevation for the second half of the film.
function riverStage(c,L,level=660){
  valley(c,290,1630,{rim:512,land:'#dec5a6'});
  water(c,290,1630,level,L);
}
function weight(c,x,y){
  line(c,x,y,x,y+60,C.ink,7);
  fillRR(c,x-57,y+45,114,75,12,C.orange,C.ink,5);
  txt(c,'٣٠ طن',x,y+82,26,C.ink);
}
DRAW[9]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L), scour=win(8,14,1.6), sink=win(7,13,.9)*28;
  const level=790-165*at(3,1.5);
  riverStage(c,L,level);
  ribbon(c,290,1630,x=>710+scour*100*Math.exp(-((x-960)**2)/20000),()=>1080,C.sand,C.wood,5,70);
  if(L>q(5))for(let i=0;i<6;i++){
    const x=340+((i*208+L*160)%1120);arrow(c,x,667,x+95,667,'#2589ad',5,14);
  }
  const h=at(0,.8)*(1-at(18,.8));
  if(h>.01){
    fillRR(c,921,702+sink-165*h,78,165*h,4,C.concrete,C.ink,5);
    fillRR(c,876,680+sink,168,38,6,C.steel,C.ink,4);
    for(const x of [900,960,1020])if(at(13))fillRR(c,x-12,717,24,200*at(13),3,C.dark,C.ink,3);
    for(let i=0;i<14;i++)if(at(14))fillRR(c,800+i*23,700-rnd(i)*14,28,24,12,C.steel,C.dark,3);
  }
  deckSide(c,285,1635,500,50,sink);
  if(win(1,3)>.01){dimH(c,290,940,360,'نصف البحر',C.ink,{a:win(1,3)});dimH(c,980,1630,360,'نصف البحر',C.ink,{a:win(1,3)});}
  if(L>q(8)&&L<q(15)){
    const x=1120+60*scour;arrow(c,x,340,1010,656,C.red,6,22);label(c,L<q(13)?'النحر حول الأساس':'خوازيق عميقة',x,307,{s:36});
  }
  if(L>q(15)){
    const x=lerp(380,732,at(15,1.8))+680*at(18,2.4);
    c.save();c.translate(x,level+Math.sin(L*4)*4);fillRR(c,-70,-53,95,48,5,'white',C.ink,4);
    for(let i=0;i<3;i++)fillRR(c,-60+i*27,-43,18,14,2,C.dark);
    fillRR(c,-112,-20,224,40,19,C.orange,C.ink,4);c.restore();
  }
};


/* ===== scene_11.js ===== */
DRAW[10]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L);riverStage(c,L,745);
  const flip=at(12,1.1), slip=win(8,10)*56;
  const y=x=>576+(1-2*flip)*(148*((x-960)/670)**2-122)+slip;
  for(let i=0;i<26;i++){
    const x=290+i*1340/26;
    c.save();c.translate(0,220*(1-at(2,1.3)));c.globalAlpha=.28+.72*at(2);
    ribbon(c,x,x+51.5,y,u=>y(u)+58,i%2?'#d9bb94':'#eccfa4',C.ink,4,6);c.restore();
    if(i%3===1&&at(2)>.98&&flip<.1)line(c,x+20,440,x+20,y(x+20),C.dark,10);
  }
  if(flip<.98){
    for(const x of [230,1630])fillRR(c,x,432,60,178,4,C.concrete,C.ink,4);
    deckSide(c,230,1690,398,44,slip);
  }
  if(L>q(3)&&L<q(12)){
    truck(c,960,394+slip,1.1);arrow(c,960,151,960,246,C.orange,9,30);
    for(const d of [-1,1]){
      for(let j=0;j<4;j++){const x=960+d*(40+j*140+L*50%60);arrow(c,x,y(x)+28,x+d*94,y(x+d*94)+28,C.red,7,21);}
      if(at(6))arrow(c,960+d*659,645,960+d*(663+at(7)*220),645,C.red,12,30);
    }
    label(c,L<q(6)?'ضغط':'دفع جانبي',1300,280,{s:36});
  }
};


/* ===== scene_12.js ===== */
// Shared cable-stayed bridge, with optional construction and deflection.
function stayed(c,{top=186,span=1,rise=1,sag=0,stress=0,join=true,visible=1}={}){
  for(const x of [625,1295]){
    pylon(c,x,755,755-(755-top)*rise,57);
    fillRR(c,x-88,706,176,46,6,C.dark,C.ink,4);
    for(const d of [-1,1])for(let j=1;j<=7;j++){
      const r=j*46;if(r>335*span)continue;
      const xx=x+r*d;
      line(c,x,top+14+(7-j)*22,xx,496+sag*(1-((xx-960)/670)**2),mixHex('#ce7026','#ed3131',stress),5);
    }
    if(!join&&span>.03)deckSide(c,x-335*span,x+335*span,500,55,0);
  }
  if(join&&visible>.01){c.save();c.globalAlpha=visible;deckSide(c,288,1632,500,54,sag);c.restore();}
}
DRAW[11]=(c,L,S,sc)=>{
  const {q,at}=cues(sc,L);riverStage(c,L,685);
  if(L>=q(17)){stayed(c);label(c,'جسر مدعوم بالكوابل',960,226,{s:31});return;}
  const lift=at(6,1.4), y=320-lift*140, drop=155*at(2)+42*at(10);
  const cable=x=>y+drop*(1-((x-960)/520)**2);
  for(const x of [440,1480]){
    pylon(c,x,765,y,55);
    if(at(6))line(c,x,y,x===440?155:1765,500,C.dark,10);
    if(L>=q(11))fillRR(c,x===440?95:1700,473,132,80,9,C.steel,C.ink,4);
  }
  ribbon(c,440,1480,cable,x=>cable(x)+10,L<q(5)?C.wood:C.steel,C.ink,3,72);
  if(L<q(7))weight(c,960,cable(960));
  else{
    for(let x=470;x<1480;x+=70)line(c,x,cable(x)+10,x,500,C.orange,4);
    deckSide(c,285,1635,500,50,0);
  }
  if(L>=q(12)){
    fillRR(c,806,115,308,100,30,'white',C.line,3);
    const n=L<q(15)?1:9;
    for(let i=0;i<n;i++)line(c,840,165+(i-(n-1)/2)*8,1080,165+(i-(n-1)/2)*8,C.steel,n===1?55:5);
  }
};


/* ===== scene_13.js ===== */
DRAW[12]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L);riverStage(c,L,715);
  const top=206+231*at(1,4)+48*at(5)-337*at(6,2)+72*at(9);
  if(L>=q(10)){stayed(c,{top});return;}
  const tension=clamp(43/Math.max(5,500-top)+.12);
  for(const x of [625,1295]){
    pylon(c,x,760,top,58);line(c,x,top,960,500,mixHex(C.teal,C.red,tension),9);
    arrow(c,960,500,lerp(960,x,.42),lerp(500,top,.42),C.ink,5,22);
  }
  weight(c,960,500);gauge(c,1570,190,54,268,tension,{label:'الشد',ls:32});
  txt(c,ar(Math.round(Math.atan((500-top)/335)*180/Math.PI))+'°',960,376,54,C.ink);
};


/* ===== scene_14.js ===== */
DRAW[13]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L);riverStage(c,L);
  const progress=[1,3,5,7,9,11,12].reduce((a,i)=>a+at(i,.8),0)/7;
  stayed(c,{span:progress*.94,rise:at(0,1),join:L>=q(16)});
  if(L>=q(14)&&L<q(16)){
    const y=660-160*at(14,1.4);
    deckSide(c,939,981,y,54,0);
    for(const x of [945,975])line(c,x,230,x,y,C.dark,3);
    arrow(c,960,405,960,310,C.teal,7,22);
  }
  if(L>q(17))truck(c,215+740*at(17,2),496,.86,{spin:L*6});
  if(at(19))sun(c,1590,242,72,L,at(19));
};


/* ===== scene_15.js ===== */
DRAW[14]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L), expand=at(1,2), gap=110-92*expand+40*at(6);
  sun(c,1500,220,80,L,1);valley(c,350,1570,{rim:512});
  for(const d of [-1,1]){
    const edge=960+d*gap/2;
    deckSide(c,d<0?340:edge,d<0?edge:1580,500,80,0);
    const x=960+d*525;
    fillRR(c,x-100,628,200,125,4,C.concrete,C.ink,4);
    for(let j=-1;j<=1;j++)fillRR(c,x+j*52-21-d*at(5)*20,582,44,44,22,C.steel,C.ink,4);
    arrow(c,x,420,x-d*(80+110*expand),420,C.orange,9,22);
    if(at(4)&&L<q(5))xmark(c,x,602,66,C.red,10);
  }
  dimH(c,740,1180,336,'≈ ٥٠ سم لكل كيلومتر',C.ink,{a:win(2,6),s:32});
  if(L>=q(6)){
    fillRR(c,922,496,76,48,4,C.dark,C.ink,4);
    for(let i=0;i<6;i++)line(c,930+i*12,505,930+i*12,535,C.orange,5);
    const x=lerp(465,1460,seg(L,q(7),q(10)));
    truck(c,x,495-6*Math.exp(-(((Math.abs(x-960)-62)/14)**2)),1,{spin:x/25});
    if(win(8,9))label(c,'تك ... تك',960,264,{s:40});
  }
};


/* ===== scene_16.js ===== */
DRAW[15]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L), strength=(.18+.82*at(2,3))*(1-.92*at(7,2));
  for(let i=0;i<9;i++){
    const y=234+i*59;
    for(let j=0;j<4;j++){
      const x=((L*370+520*j+43*i)%2100)-180;
      const dy=(i<4?-1:1)*120*Math.exp(-(((x-910)/400)**2));
      arrow(c,x,y+dy,x+132,y+dy+Math.sin(L*3+i)*13,'#77bbd3',5,16);
    }
  }
  c.save();c.translate(960,460+Math.cos(5*L)*45*strength);c.rotate(Math.sin(5*L)*.32*strength);
  const taper=at(7)*134;
  ribbon(c,-460,460,()=>-53,x=>60-100*clamp((Math.abs(x)-460+taper)/Math.max(1,taper)),C.steel,C.ink,6,60);
  line(c,-450,-50,450,-50,C.ink,16);
  for(let x=-300;x<300;x+=100){line(c,x,-42,x+50,45,C.concrete,8);line(c,x+50,45,x+100,-42,C.concrete,8);}
  if(L>=q(10))fillRR(c,-95,60,190,58,12,C.teal,C.ink,5);
  c.restore();
  label(c,L<q(7)?'اهتزاز التوائي':L<q(10)?'مقطع انسيابي':'تخميد الاهتزاز',960,167,{s:32});
  if(at(14))clockFace(c,1580,302,112,L,at(14));
};


/* ===== scene_17.js ===== */
DRAW[16]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L);
  if(L<q(8)){
    const bend=(.8*at(1)-1.4*at(3)+1.4*at(4)+at(5)*Math.sin(10*L)*.58)*(1-at(6));
    for(const d of [-1,1]){
      c.save();c.translate(960+d*60*at(6),460+100*at(6));c.rotate(d*bend);
      line(c,0,0,d*315,0,C.dark,30);line(c,0,-5,d*315,-5,C.line,9);c.restore();
    }
    if(at(6))xmark(c,960,490,60,C.red,10);
    label(c,'التعب المعدني',960,218,{s:36});return;
  }
  beamI(c,300,1620,446,181);truck(c,365+L*224%1170,445,1.25,{spin:L*9});
  const damage=at(9,3)*(1-at(12));
  for(let j=0;j<7;j++)line(c,960+(j%2)*20,620-j*21*damage,960+(1-j%2)*20,620-(j+1)*21*damage,rgba(C.red,damage),7);
  if(L>=q(12))line(c,300,637,1620,637,C.teal,12);
  if(L>=q(14)){
    const x=500+850*at(14,4);c.beginPath();c.arc(x,545,84,0,Math.PI*2);c.strokeStyle=C.orange;c.lineWidth=9;c.stroke();line(c,x+60,605,x+130,675,C.dark,19);
  }
  label(c,L<q(12)?'شقوق متنامية':L<q(14)?'طبقة حماية':'الفحص الدوري',960,182,{s:35});
};


/* ===== scene_18.js ===== */
DRAW[17]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L);riverStage(c,L);
  const x=200+746*seg(L,q(1),q(3))+790*seg(L,q(10),q(13));
  const sag=14*win(3,13,1.2),u=clamp((x-288)/1344);
  stayed(c,{sag,stress:.8*win(5,10)});
  truck(c,x,496+4*u*(1-u)*sag,1,{spin:x/25});
  if(L<q(2))label(c,'٣٠ طن',x,332,{s:28});
  if(win(2,5))arrow(c,x,286,x,367,C.orange,8,26);
  if(win(3,6))arrow(c,x,504,x,580,C.orange,8,20);
  for(const d of [-1,1]){
    const tower=960+d*335;
    if(win(5,6))arrow(c,960+d*50,480,tower,220,C.red,9,26);
    if(win(6,8))arrow(c,tower,380,tower,690,C.orange,10,28);
  }
  if(at(13)){badge(c,960,310,56,true,at(13));label(c,'نجح الاختبار!',960,411,{s:32});}
};


/* ===== scene_19.js ===== */
DRAW[18]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L), vanish=at(3,.8),wings=at(4,1),flight=at(6,3);
  riverStage(c,L);if(vanish<1){c.save();c.translate(0,660*vanish);stayed(c);c.restore();}
  if(L<q(8)){
    c.save();c.translate(1750-790*at(1,2)-1190*flight,0);c.scale(-1,1);
    truck(c,0,495+109*vanish-170*wings-200*flight,1+.3*wings,{wings,prop:at(5)*L*35,spin:L*3,shadow:!vanish,rot:-.14*flight});
    c.restore();
    txt(c,'؟',960,278,112,C.orange,{a:1-wings});
  }else{
    const end=at(14);
    txt(c,L<q(10)?'شكراً للمشاهدة':L<q(12)?'الركيزة':L<q(15)?'مهدي':'من الصفر',960,300,124,C.ink,{w:900});
    fillRR(c,748,422,424,12,6,C.orange);
    txt(c,'Builder Studio',960,190,35,C.dark,{dir:'ltr'});
    sheet(c,960,566,350,178,-.08*end,{});
  }
};


/* ===== engine.js ===== */
/* ---------------- Frame dispatch, canvas targets, captions ---------------- */
const LOGIC_W = W, LOGIC_H = H;


function normT(t) { return clamp(t, 0, TOTAL - 0.001); }
function activeBeat(t) {
  t = normT(t);
  const b = beatAt(t);
  return { sc: b.scene, bi: b.idx, beat: b.beat, pre: t < b.scene.beats[0].start };
}
function drawFrame(c, t) {
  t = normT(t);
  const idx = sceneAt(t), sc = scenes[idx];
  const L = t - sc.start, S = sc.end - sc.start;
  backdrop(c, t, {});
  c.save();
  if (typeof DRAW[idx] === 'function') DRAW[idx](c, L, S, sc);
  c.restore();
  let fa = 0;
  if (idx > 0) fa = Math.max(fa, 1 - smooth(clamp(L / 0.3)));
  if (idx < N_SCENES - 1) fa = Math.max(fa, smooth(clamp((L - (S - 0.24)) / 0.24)));
  if (fa > 0.002) { c.fillStyle = rgba(C.bg, fa); c.fillRect(0, 0, W, H); }
}
function renderTo(target, t) {
  const g = target.getContext('2d');
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = C.bg; g.fillRect(0, 0, target.width, target.height);
  const scale = Math.min(target.width / LOGIC_W, target.height / LOGIC_H);
  g.save(); g.translate((target.width - LOGIC_W * scale) / 2, (target.height - LOGIC_H * scale) / 2); g.scale(scale, scale);
  drawFrame(g, t); g.restore();
}
/* ---------------- DOM caption overlay ---------------- */
const capTag = document.getElementById('cap-tag');
const capTitle = document.getElementById('cap-title');
const capSub = document.getElementById('cap-sub');
const captionEl = document.getElementById('caption');

function updateCaption(t) {
  t = normT(t);
  const info = activeBeat(t), sc = info.sc, b = info.beat;
  capTag.textContent = `المشهد ${ar(sc.i + 1)} / ${ar(N_SCENES)} · ${sc.tag}`;
  capTitle.textContent = sc.title;
  const silent = b.text.startsWith('[');
  capSub.textContent = silent ? '' : b.text;
  let a = 0;
  if (!info.pre && !silent) {
    const fi = smooth(clamp((t - b.start) / 0.24));
    const fo = 1 - smooth(clamp((t - (b.end - 0.15)) / 0.15));
    a = clamp(fi * fo);
  }
  captionEl.style.opacity = a.toFixed(3);
  captionEl.style.transform = `translateY(${((1 - (info.pre ? 0 : smooth(clamp((t - b.start) / 0.24)))) * 10).toFixed(1)}px)`;
}
function renderAt(t, extraTarget = null) {
  renderTo(cvs, t);
  if (extraTarget) renderTo(extraTarget, t);
  updateCaption(t);
}


/* ===== player.js ===== */
/* ---------------- Player UI ---------------- */
const cvs = document.getElementById("film");
const ctx = cvs.getContext("2d");
const $ = id => document.getElementById(id);
const bar = $('bar'), playBtn = $('play'), soundBtn = $('sound'), clockEl = $('clock');
const chapterBtn = $('chapter'), speedBtn = $('speed'), restartBtn = $('restart');
const chaptersPop = $('chapters'), speedsPop = $('speeds'), voicesPop = $('voices');
const reader = $('reader'), noticeEl = $('notice'), saveBtn = $('save');

const icons = {
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  play: 'M8 5v14l11-7z',
  pause: 'M7 5h4v14H7zM13 5h4v14h-4z',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5',
  volume: 'M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8M19 5q7 7 0 14',
  mute: 'M3 9v6h4l5 4V5L7 9ZM16 9l6 6m0-6-6 6',
  full: 'M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3'
};
function svgIcon(name, size = 22) {
  const filled = name === 'play' || name === 'pause';
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${filled ? 'currentColor' : 'none'}" stroke="${filled ? 'none' : 'currentColor'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', svgIcon(el.dataset.icon)));
soundBtn.innerHTML = svgIcon('volume');
playBtn.innerHTML = svgIcon('play');

const beatsFlat = script.flatMap(row => row.slice(2));

// segmented scrub bar + chapters popup
const ticks = script.map((row, i) => {
  const segEl = document.createElement('i'); segEl.innerHTML = '<b></b>'; segEl.style.flex = String(scenes[i].end - scenes[i].start); bar.appendChild(segEl);
  const b = document.createElement('button');
  b.innerHTML = `<span>${i + 1}. ${row[0]} — ${row[1]}</span><small>${fmt(scenes[i].start)}</small>`;
  b.onclick = () => { seek(scenes[i].start + 0.4); closePopups(); run(true); };
  chaptersPop.appendChild(b);
  return segEl.querySelector('b');
});
const chapterButtons = [...chaptersPop.children];
bar.setAttribute('aria-valuemax', String(TOTAL));

for (const sp of [0.5, 0.75, 1, 1.25, 1.5, 2]) {
  const b = document.createElement('button'); b.textContent = sp + '×';
  b.onclick = () => { speed = sp; speedBtn.textContent = sp + '×'; anchor = position; started = performance.now(); closePopups(); syncNarration(); };
  $('speeds').appendChild(b);
}

function closePopups() { document.querySelectorAll('.popup').forEach(p => p.hidden = true); }
for (const [btn, pop] of [[chapterBtn, chaptersPop], [speedBtn, speedsPop], [$('narrator'), voicesPop]]) {
  btn.onclick = e => {
    e.stopPropagation();
    const wasOpen = !pop.hidden; closePopups();
    pop.hidden = wasOpen;
    if (!pop.hidden && pop === chaptersPop) chapterButtons[lastChapter]?.scrollIntoView({ block: 'nearest' });
  };
}
document.addEventListener('click', e => { if (!e.target.closest('.popup,#chapter,#speed,#narrator')) closePopups(); });

let noticeTimer;
function message(text, keep = false) {
  clearTimeout(noticeTimer); noticeEl.hidden = false; noticeEl.textContent = text;
  if (!keep) noticeTimer = setTimeout(() => noticeEl.hidden = true, 4600);
}

/* ---------------- Narration (preview only) ---------------- */
const synth = window.speechSynthesis;
let spokenKey = -1, activeSpeech = null, voiceTrack = null, voiceSource = null, hasWarnedVoice = false;
function updateVoices() {
  const prev = reader.value || 'auto';
  reader.innerHTML = '';
  reader.add(new Option('صوت عربي تلقائي · معاينة', 'auto'));
  if (synth) synth.getVoices().filter(v => /^ar/i.test(v.lang)).forEach(v => reader.add(new Option(v.name, v.voiceURI)));
  if (voiceTrack) reader.add(new Option('تسجيل مستورد · ' + fmt(voiceTrack.duration), 'file'));
  reader.add(new Option('بدون تعليق صوتي', 'off'));
  reader.value = [...reader.options].some(o => o.value === prev) ? prev : 'auto';
  $('narrator').classList.toggle('off', reader.value === 'off');
  updateVoiceInfo();
}
function updateVoiceInfo() {
  const el = $('voiceinfo'); if (!el) return;
  el.textContent = reader.value === 'file'
    ? 'سيُدمج التسجيل في الفيديو بدءاً من الثانية صفر.'
    : `صوت الجهاز للمعاينة فقط. لدمج التعليق في الفيديو استورد تسجيلاً مطابقاً للتوقيت (${ar(fmt(TOTAL))}).`;
}
updateVoices(); synth?.addEventListener('voiceschanged', updateVoices);
reader.onchange = () => { $('narrator').classList.toggle('off', reader.value === 'off'); updateVoiceInfo(); hasWarnedVoice = false; stopSpeech(); stopVoiceSource(); if (playing) syncNarration(); };
function stopSpeech() { spokenKey = -1; activeSpeech = null; try { synth?.cancel(); } catch {} }
function stopVoiceSource() {
  if (!voiceSource) return;
  try { voiceSource.onended = null; voiceSource.stop(); } catch {}
  try { voiceSource.disconnect(); } catch {}
  voiceSource = null;
}
function speakCurrent(t) {
  if (!playing || muted || recording || reader.value === 'off' || reader.value === 'file' || !synth || typeof SpeechSynthesisUtterance === 'undefined') return;
  const ab = activeBeat(t); if (ab.pre || ab.beat.text.startsWith('[')) return;
  const key = ab.sc.i * 100 + ab.bi;
  if (key === spokenKey) return;
  spokenKey = key;
  const text = ab.beat.text;
  try {
    synth.cancel();
    const vs = synth.getVoices();
    const voice = vs.find(v => v.voiceURI === reader.value) || vs.find(v => /^ar[-_]IQ/i.test(v.lang)) || vs.find(v => /^ar/i.test(v.lang));
    const u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = voice?.lang || 'ar-IQ'; u.rate = clamp(0.96 * speed, 0.6, 2);
    activeSpeech = u;
    u.onend = () => { if (activeSpeech === u) activeSpeech = null; };
    u.onerror = () => { if (activeSpeech !== u) return; activeSpeech = null; if (!hasWarnedVoice) { message('تعذّر تشغيل الصوت العربي على هذا الجهاز. جرّب استيراد تسجيل صوتي.'); hasWarnedVoice = true; } };
    synth.speak(u);
  } catch { /* narration is optional */ }
}
function syncNarration() {
  stopVoiceSource(); stopSpeech();
  if (!playing || muted || !ac) return;
  if (reader.value === 'file' && voiceTrack) {
    if (position >= voiceTrack.duration - 0.02) return;
    try {
      const src = ac.createBufferSource(); src.buffer = voiceTrack; src.playbackRate.value = speed;
      src.connect(ac.destination); if (dest) src.connect(dest);
      src.start(0, Math.min(position, Math.max(0, voiceTrack.duration - 0.02)));
      voiceSource = src;
    } catch { /* ignore */ }
  }
}
$('loadVoice').onclick = () => $('track').click();
$('track').onchange = async e => {
  const f = e.target.files && e.target.files[0]; if (!f) return;
  run(false); initAudio();
  if (!ac) { message('تعذّر تهيئة الصوت في هذا المتصفح.'); e.target.value = ''; return; }
  try {
    voiceTrack = await ac.decodeAudioData(await f.arrayBuffer());
    updateVoices(); reader.value = 'file'; reader.onchange();
    message(Math.abs(voiceTrack.duration - TOTAL) > 1.5
      ? 'مدة التسجيل مختلفة عن الفيلم. سيبدأ من الصفر ويُقصّ أو ينتهي قبل النهاية.'
      : 'التسجيل جاهز للمعاينة والتصدير.');
  } catch { message('تعذّر قراءة الملف الصوتي. جرّب WAV أو MP3.'); }
  e.target.value = '';
};
function saveText(text, ext) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\uFEFF', text], { type: 'text/plain;charset=utf-8' }));
  a.download = 'EP001-ar.' + ext; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
$('srt').onclick = () => {
  const stamp = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = Math.floor(s % 60), ms = Math.round((s - Math.floor(s)) * 1000); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')},${String(ms).padStart(3, '0')}`; };
  const cues = [];
  scenes.forEach(sc => sc.beats.forEach(b => { if (b.text.startsWith('[')) return; cues.push(`${cues.length + 1}\n${stamp(b.start)} --> ${stamp(b.end)}\n${b.text}\n`); }));
  saveText(cues.join('\n'), 'srt');
};
$('script').onclick = () => saveText(scenes.map(sc => `${fmt(sc.start)} — ${sc.title}\n${sc.beats.filter(b => !b.text.startsWith('[')).map(b => b.text).join('\n')}`).join('\n\n'), 'txt');

/* ---------------- Ambient sound bed ---------------- */
let ac = null, bus = null, dest = null;
function initAudio() {
  if (!window.AudioContext) return;
  if (ac) { ac.resume(); return; }
  try {
    ac = new AudioContext();
    try { ac.resume(); } catch {}
    bus = ac.createGain(); bus.gain.value = 0; bus.connect(ac.destination);
    dest = ac.createMediaStreamDestination(); bus.connect(dest);
    [130.81, 196, 261.63, 329.63].forEach((freq, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), d = ac.createGain();
      o.frequency.value = freq; g.gain.value = 0.018 / (1 + i * 0.35);
      lfo.frequency.value = 0.05 + i * 0.017; d.gain.value = g.gain.value * 0.85;
      lfo.connect(d).connect(g.gain); o.connect(g).connect(bus); lfo.start(); o.start();
    });
  } catch { ac = null; }
}
function sound() {
  if (bus && ac) bus.gain.setTargetAtTime(playing && !muted ? 0.5 : 0, ac.currentTime, 0.08);
  soundBtn.innerHTML = svgIcon(muted ? 'mute' : 'volume');
  soundBtn.classList.toggle('off', muted);
  if (!playing || muted) { stopVoiceSource(); stopSpeech(); }
  else syncNarration();
}
soundBtn.onclick = () => { muted = !muted; sound(); };

/* ---------------- Playback core ---------------- */
let position = 0, playing = false, speed = 1, muted = false;
let anchor = 0, started = 0, raf = 0, lastFrame = 0, lastChapter = -1;
let recording = false, recorder = null, recordChunks = [], outputCanvas = null, recordingCanceled = false;

function refreshCover(t) {
  document.body.classList.toggle('opening', !playing && !recording && t === 0 && !params.has('t') && !document.body.classList.contains('clean'));
}
function updateChrome(t) {
  refreshCover(t);
  const index = sceneAt(t), sc = scenes[index];
  const local = clamp(t - sc.start, 0, sc.end - sc.start - 1e-6);
  clockEl.innerHTML = fmt(t) + '<span>/ ' + fmt(TOTAL) + '</span>';
  bar.style.setProperty('--pos', (t / TOTAL * 100).toFixed(3) + '%');
  bar.setAttribute('aria-valuenow', String(Math.floor(t)));
  ticks.forEach((b, i) => { b.style.width = i < index ? '100%' : i === index ? (local / (sc.end - sc.start) * 100) + '%' : '0%'; });
  if (index !== lastChapter) {
    lastChapter = index;
    chapterButtons.forEach((b, i) => b.classList.toggle('current', i === index));
  }
}
function paint(t, alsoOutput = false) {
  renderAt(t, alsoOutput ? outputCanvas : null);
  updateChrome(t);
  speakCurrent(t);
}
function seek(t) {
  position = normT(t); anchor = position; started = performance.now();
  stopSpeech();
  if (playing) syncNarration();
  paint(position);
}
function updatePlayButton() {
  refreshCover(position);
  document.body.classList.toggle('playing', playing);
  playBtn.innerHTML = svgIcon(playing ? 'pause' : 'play');
  playBtn.setAttribute('aria-label', playing ? 'إيقاف مؤقت' : 'تشغيل');
}
function run(v) {
  playing = v;
  cancelAnimationFrame(raf);
  if (v) {
    if (position >= TOTAL - 0.02) position = 0;
    initAudio();
    anchor = position; started = performance.now(); lastFrame = 0;
    stopSpeech();
    raf = requestAnimationFrame(tick);
  } else {
    stopSpeech();
  }
  updatePlayButton(); sound(); showUI();
}
function tick(ts) {
  if (!playing) return;
  if (ts - lastFrame >= 28) {
    lastFrame = ts;
    position = anchor + Math.max(0, ts - started) * speed / 1000;
    if (position >= TOTAL - 0.001) {
      position = TOTAL - 0.001;
      paint(position, recording);
      run(false);
      if (recording) finishRecording(false);
      return;
    }
    if (recording && speed !== 1) { // recording always runs at 1x
      anchor = position; started = ts;
    }
    paint(position, recording);
  }
  raf = requestAnimationFrame(tick);
}

playBtn.onclick = () => run(!playing);
restartBtn.onclick = () => { seek(0); if (!playing) run(true); };
cvs.addEventListener('click', () => {
  if (recording || document.querySelector('.popup:not([hidden])')) return;
  if (document.body.classList.contains('idle')) showUI(); else run(!playing);
});

let idleTimer = 0;
function showUI() {
  document.body.classList.remove('idle');
  clearTimeout(idleTimer);
  if (playing && !recording) idleTimer = setTimeout(() => { if (playing && !document.querySelector('.popup:not([hidden])')) document.body.classList.add('idle'); }, 3200);
}
window.addEventListener('pointermove', () => { if (playing && !recording) showUI(); });

/* keyboard */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePopups(); return; }
  if (recording) return;
  if (e.code === 'Space') { e.preventDefault(); run(!playing); }
  if (e.key === 'ArrowRight') { e.preventDefault(); seek(position + 4); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); seek(position - 4); }
  if (e.key === 'Home') { e.preventDefault(); seek(0); }
});

/* scrub bar */
const fromEvent = e => { const r = bar.getBoundingClientRect(); return clamp((e.clientX - r.left) / r.width) * TOTAL; };
let resumeAfterScrub = false;
bar.addEventListener('pointerdown', e => {
  if (recording) return;
  resumeAfterScrub = playing; run(false);
  bar.setPointerCapture(e.pointerId); seek(fromEvent(e));
});
bar.addEventListener('pointermove', e => {
  if (recording) return;
  const t = fromEvent(e);
  if (bar.hasPointerCapture(e.pointerId)) seek(t);
  const hint = $('hint');
  const idx = sceneAt(t);
  hint.hidden = false; hint.textContent = fmt(t) + ' · ' + scenes[idx].tag;
  hint.style.setProperty('--pos', clamp(t / TOTAL, 0.12, 0.88) * 100 + '%');
});
bar.addEventListener('pointerleave', () => $('hint').hidden = true);
bar.addEventListener('lostpointercapture', () => {
  $('hint').hidden = true;
  if (resumeAfterScrub && position < TOTAL - 0.05) { anchor = position; run(true); }
  resumeAfterScrub = false;
});

/* ---------------- In-browser export (MediaRecorder) ---------------- */
function chooseMime() {
  if (!window.MediaRecorder) return null;
  return ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)) || null;
}
function finishRecording(cancel) {
  recordingCanceled = cancel; recording = false;
  document.body.classList.remove('recording');
  $('save').querySelector('span').textContent = 'تصدير الفيديو';
  if (recorder && recorder.state !== 'inactive') recorder.stop();
  run(false);
  if (cancel) message('تم إلغاء التصدير.');
}
function startRecording() {
  const mime = chooseMime();
  if (!mime) { message('التصدير من المتصفح غير مدعوم هنا. جرّب Chrome أو Edge على الكمبيوتر.'); return; }
  closePopups(); run(false); initAudio();
  outputCanvas = document.createElement('canvas'); outputCanvas.width = 1920; outputCanvas.height = 1080;
  const stream = outputCanvas.captureStream(30);
  if (dest && dest.stream.getAudioTracks().length) stream.addTrack(dest.stream.getAudioTracks()[0].clone());
  recordChunks = []; recordingCanceled = false;
  try {
    recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 9_000_000 });
  } catch {
    try { recorder = new MediaRecorder(stream, { mimeType: mime }); } catch { message('تعذّر بدء التصدير من المتصفح.'); return; }
  }
  recorder.ondataavailable = e => { if (e.data && e.data.size) recordChunks.push(e.data); };
  recorder.onstop = () => {
    stream.getTracks().forEach(tr => tr.stop());
    if (recordingCanceled) return;
    if (!recordChunks.length) { message('لم يُسجَّل أي إطار. جرّب مرة ثانية.'); return; }
    const blob = new Blob(recordChunks, { type: mime.split(';')[0] });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'EP001-How-to-Build-a-Bridge.' + (mime.includes('mp4') ? 'mp4' : 'webm');
    a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
    message('انتهى التصدير. الفيديو محفوظ في التنزيلات — راجعه قبل النشر.');
  };
  recorder.onerror = () => { finishRecording(true); message('صار خطأ أثناء التسجيل. جرّب مرة ثانية.'); };
  speed = 1; speedBtn.textContent = '1×';
  recording = true;
  document.body.classList.add('recording');
  $('save').querySelector('span').textContent = 'إلغاء التصدير';
  position = 0; anchor = 0; started = performance.now();
  paint(0, true);
  recorder.start(1000);
  run(true);
  message(`جارٍ تصدير الفيديو بدقّة 1080p داخل المتصفح. أبقِ الصفحة مفتوحة حتى نهاية الفيلم (${ar(fmt(TOTAL))}).`, true);
}
saveBtn.addEventListener('click', () => {
  if (recording) { finishRecording(true); return; }
  if (reader.value !== 'file') {
    const ok = confirm('صوت الجهاز للمعاينة فقط ولا يُدمج في الفيديو. لدمج التعليق اختر إلغاء ثم استورد تسجيلاً من زر الميكروفون. هل تريد تصدير الفيديو مع الموسيقى فقط؟');
    if (!ok) return;
  }
  startRecording();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && recording) { finishRecording(true); message('توقّف التصدير لأن الصفحة لم تعد نشطة.'); }
});
window.addEventListener('pagehide', () => { stopSpeech(); stopVoiceSource(); if (recording) finishRecording(true); });
$('full').onclick = async () => {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch { message('وضع ملء الشاشة غير متاح في هذا المتصفح.'); }
};

/* ---------------- Resize, init, test hooks ---------------- */
const params = new URLSearchParams(location.search);
if (params.get('chrome') === '0') document.body.classList.add('clean');

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  const q = Math.min(2, window.devicePixelRatio || 1, 1920 / Math.max(1, w));
  cvs.width = Math.max(2, Math.round(w * q));
  cvs.height = Math.max(2, Math.round(h * q));
  paint(position, false);
}
window.addEventListener('resize', resize);

window.__film = {
  durationSeconds: TOTAL,
  get time() { return position; },
  renderAt: t => { seek(t); },
  frame(t) { seek(t); }
};

if (params.has('t')) position = normT(parseFloat(params.get('t')) || 0);
resize();
paint(position);
updatePlayButton();
sound();
$('cover').onclick = () => { if (!document.querySelector('.popup:not([hidden])')) run(true); };
document.fonts.ready.then(() => { if (!playing) paint(position); });

