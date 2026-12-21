(()=>{
const script = [
  ["التحدي","عندك مشكلة","أنت هسّه عندك شاحنة وزنها 30 طن، وتريد توصلها للجهة الثانية من هذا الوادي.","بس الوادي عرضه 12 متر، وعمقه تقريباً 50 متر.","تنزل الشاحنة لجوه؟","ما أعتقد فكرة زينة.","فتجيب قطعة خشب طويلة وتحطها بين الطرفين.","بس من تطلع الشاحنة عليها، الخشب ينكسر.","فتستبدله بقطعة فولاذ.","أقوى بكثير.","بس هسّه من توصل الشاحنة للنص، الفولاذ ينحني، والشاحنة تصير أقرب لقاع الوادي مما خططنا.","فتزيد سماكة الفولاذ.","الانحناء يقل.","فتزيد السماكة أكثر.","بس هسّه صار عندك جسر ثقيل لدرجة أن جزءاً كبيراً من قوته يروح حتى يحمل نفسه.","يعني أنت دا تضيف وزن حتى تحل مشكلة الوزن.","لازم نلكى طريقة أذكى.","والمفاجأة أن الحل الأول موجود بهذي الورقة."],
  ["القناة","مقدمة القناة","أنا مهدي، وبهذي القناة نكتشف شلون يشتغل العالم من خلال محاولة بنائه بأنفسنا.","واليوم راح نبني جسر يحمل عشرات الأطنان، ابتداءً من ورقة ما تگدر تحمل حتى كتاب.","خلّينا نبدأ من الصفر."],
  ["الفكرة","اختراع القوة من دون إضافة مادة","عندك ورقة، دعامتين، وكتاب.","تمد الورقة بين الدعامتين، تحط الكتاب فوقها...","وتنهار.","فتجيب ورقتين.","بس أنت هسّه استخدمت ضعف كمية المادة.","واحنا نريد نخلي الورقة أقوى من دون ما نضيف إلها أي شي.","فتاخذ نفس الورقة، وتطويها للأعلى، وللأسفل، وللأعلى، وللأسفل.","وترجع تحطها بين الدعامتين.","نفس الورقة.","نفس الوزن.","نفس الكتاب.","بس هالمرة، بتجربتنا، الكتاب يبقى بمكانه.","ما غيّرنا المادة اللي مصنوعة منها الورقة.","غيّرنا مكان وجود المادة.","وهذا الفرق وحده ممكن يوفر علينا أطناناً من الفولاذ.","بس حتى تعرف ليش، خلّينا نسوي شي ما تگدر تسويه بالحقيقة.","ندخل لجوه الجسر."],
  ["الميكانيكا","داخل الفولاذ","من تطلع الشاحنة فوق الجسر، الجسر ينحني للأسفل.","بس الفولاذ الموجود بالأعلى دا ينضغط ويقصر.","والفولاذ الموجود بالأسفل دا يتمدد ويطول.","وبيناتهم، أكو طبقة تقريباً لا تطول ولا تقصر بسبب الانحناء.","نسميها المحور المحايد.","يعني عدنا فولاذ بالنص يساهم بمقاومة الانحناء أقل بكثير من الفولاذ الموجود بعيد عنه.","فليش نخلي كل هذي الكمية بالنص؟","ناخذ جزءاً منها ونحركه للأعلى.","وجزءاً ثاني نحركه للأسفل.","ونخلي جداراً رفيعاً يربط الاثنين.","مبروك.","أنت هسّه اخترعت واحداً من أكثر الأشكال استخداماً بالهندسة الإنشائية.","الـ I-Beam.","وباستخدام كمية فولاذ متقاربة، حصلنا على مقاومة أكبر بكثير للانحناء.","بس إذا إبعاد الفولاذ عن المنتصف يخلي العارضة أصلب، ليش ما نستمر بإبعاده؟","نخليها أعمق.","وأعمق.","وأعمق.","هسّه ظهرت مشكلة ثانية."],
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

/* ---------------- Timeline (synced to real narration parts) ---------------- */
const BEAT_LEAD = EP001_NARRATION.lead;
const scenes = EP001_NARRATION.scenes.map((sn, i) => ({
  i, tag: sn.tag, title: sn.title, start: sn.start, end: sn.end,
  cues: sn.cues, parts: sn.parts,
  beats: sn.beats.map((b, j) => ({ ...b, i: j, dur: b.end - b.start }))
}));
const TOTAL = EP001_NARRATION.total, N_SCENES = scenes.length;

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
  const e = eOut(w), span = 128 * e;
  c.save();
  c.lineJoin = 'round'; c.lineCap = 'round';
  /* tail fin + stabilizer */
  c.fillStyle = '#B7C2CC'; c.strokeStyle = C.ink; c.lineWidth = 4;
  poly(c, [[-104, -112], [-92, -154 * e - 112 * (1 - e)], [-70, -112]], '#B7C2CC', C.ink, 4);
  fillRR(c, -124, -118, 58, 9, 4, '#B7C2CC', C.ink, 3);
  /* one clean high wing */
  c.beginPath();
  c.moveTo(-span, -114);
  c.quadraticCurveTo(-span * .55, -130, 0, -128);
  c.quadraticCurveTo(span * .55, -130, span, -114);
  c.quadraticCurveTo(span * .72, -102, 0, -104);
  c.quadraticCurveTo(-span * .72, -102, -span, -114);
  c.closePath();
  c.fillStyle = '#C7D0D7'; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 5; c.stroke();
  /* orange leading-edge stripe */
  c.save(); c.globalAlpha = .9;
  c.beginPath(); c.moveTo(-span * .92, -116); c.quadraticCurveTo(0, -134, span * .92, -116);
  c.strokeStyle = C.orange; c.lineWidth = 7; c.stroke(); c.restore();
  for (const tx of [-span, span]) { c.fillStyle = C.orange; c.beginPath(); c.arc(tx, -114, 8, 0, 7); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 3; c.stroke(); }
  /* engine nacelles and props */
  for (const px of [-span * .5, span * .5]) {
    c.save(); c.translate(px, -118);
    fillRR(c, -16, -14, 32, 30, 9, '#3A4350', C.ink, 4);
    fillRR(c, -11, -9, 22, 10, 4, '#C9D1DA', null, 0);
    c.translate(0, 22); c.rotate(prop);
    c.fillStyle = 'rgba(32,36,42,.16)';
    c.beginPath(); c.ellipse(0, 0, 36 * e, 8, 0, 0, 7); c.fill();
    c.strokeStyle = C.ink; c.lineWidth = 5; c.lineCap = 'round';
    for (let k = 0; k < 2; k++) { const aa = k * Math.PI / 2; c.beginPath(); c.moveTo(Math.cos(aa) * 22, Math.sin(aa) * 22); c.lineTo(-Math.cos(aa) * 22, -Math.sin(aa) * 22); c.stroke(); }
    c.fillStyle = C.orange; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill();
    c.restore();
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
  const has = k => sc.cues && Object.prototype.hasOwnProperty.call(sc.cues, String(k));
  const q = k => {
    if (has(k)) return sc.cues[String(k)] - sc.start;
    if (sc.cues && Object.prototype.hasOwnProperty.call(sc.cues, 'end')) return sc.cues.end - sc.start;
    return sc.beats[Math.max(0, Math.min(sc.beats.length - 1, k))].start - sc.start;
  };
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

/* Scene 1 — التحدي / عندك مشكلة */
DRAW[0] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const brkAt = q('break');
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
  const th3 = eIO(seg(L, q(11) + 1.84, q(11) + 2.44));
  const th = lerp(lerp(lerp(16, 30, at(9, 0.6)), 38, at(11, 0.6)), 46, th3);
  let sag = 0;
  if (L >= q(8)) {
    sag = 46 * eIO(seg(L, q(8), q(8) + 1.7));
    sag = lerp(sag, 26, eIO(seg(L, q(9), q(9) + 0.8)));
    sag = lerp(sag, 17, eIO(seg(L, q(11), q(11) + 0.8)));
    sag = lerp(sag, 13, th3);
    sag = lerp(sag, 34, eIO(seg(L, q(12), q(12) + 1.6)));
    sag = lerp(sag, 42, eIO(seg(L, q(13), q(13) + 1.0)));
  }
  const yc = x => { const u = clamp((x - xL) / (xR - xL), 0, 1); return rim + sag * 4 * u * (1 - u); };

  // ---- wood plank (beat 4–5) ----
  const brk = eIO(seg(L, brkAt, brkAt + 0.5));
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
  const brkL = win('break', 6, 0.25) * eOut(seg(L, brkAt + 0.05, brkAt + 0.35));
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
    const p = eIO(seg(L, q(5), Math.max(q(5) + 0.05, brkAt))); tX = lerp(590, 772, p);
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

/* Scene 2 — القناة / مقدمة القناة */
DRAW[1] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const e1 = eOut(seg(L, q(0), q(0) + 0.5));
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
    sagP = 9 + 176 * col; bookY = sY + sagP - 34; bookRot = 0.2 * col;
  } else {
    const settle = eOut(seg(L, q(3), q(3) + 0.7));
    const lower = eIO(seg(L, q(7) + 0.4, q(7) + 0.92));
    bookY = lerp(lerp(sY + 185 - 34, sY - 34 + 5, settle), 442, lower) + (L > q(7) ? 1.5 * Math.sin(L * 2.4) * at(11, 0.5) : 0);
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
  book(c, 960, bookY, 1.0, { rot: bookRot });
  // ---- labels (base coords, inside camera) ----
  const L1 = (txt, x, y, a, o = {}) => tagPill(c, txt, x, y, Object.assign({ s: 26, a, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .16) }, o));
  if (at(0, 0.4) * off(2, 0.2) > 0.01) L1('كتاب', 1100, 360, at(0, 0.4) * off(2, 0.2));
  const t4 = win(4, 5, 0.3);
  if (t4 > 0.01) L1('٢ ورقة = ضعف المادة', 960, 248, t4, { bg: C.orange, col: '#fff' });
  const t5 = win(5, 6, 0.3);
  if (t5 > 0.01) L1('بدون إضافة أي مادة', 960, 210, t5, { bg: C.ink, col: '#fff' });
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

DRAW[3] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const x0 = 220, x1 = 1700, axisY = 566;
  const sag = lerp(0, 42, eOut(seg(L, q(0) + 0.3, q(0) + 1.5))) * (1 - 0.6 * smooth(seg(L, q(13), q(13) + 0.8)));
  const dep = 130 + 48 * eOut(seg(L, q(15), q(15) + 0.7)) + 44 * eOut(seg(L, q(16), q(16) + 0.7)) + 42 * eOut(seg(L, q(17), q(17) + 0.6));
  const tf = lerp(Math.min(56, dep * .44), Math.min(30, dep * .15), at(13, .8));
  const webB = at('web', .5);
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
  // chunk relocations (beats 9–10): move a small piece of web steel to the flanges
  for (const [k, dir] of [[7, -1], [9, 1]]) {
    const pRaw = seg(L, q(k), q(k) + 0.95);
    if (pRaw <= 0) continue;
    const p = clamp(pRaw, 0, 1), e = eIO(p);
    const a = at(k, .08) * (1 - smooth(seg(L, q(k) + 1.25, q(k) + 1.55)));
    if (a <= .01) continue;
    const w = 320, h = 38;
    const startY = dir < 0 ? axisY - h / 2 : axisY + h / 2;
    const targetY = dir < 0 ? topY(960) - h / 2 : botY(960) + h / 2;
    const cy = lerp(startY, targetY, e);
    const col = pRaw < .82 ? C.orange : '#5B6470';
    // dotted travel guide
    c.save(); c.globalAlpha = a * .4;
    line(c, 960, dir < 0 ? axisY - 18 : axisY + 18, 960, targetY, dir < 0 ? C.orange : C.teal, 3, [10, 9]);
    c.restore();
    // motion trail
    if (pRaw < 1) {
      const cy2 = lerp(startY, targetY, eIO(Math.max(0, pRaw - .22)));
      c.save(); c.globalAlpha = a * .22;
      fillRR(c, 960 - w / 2, cy2 - h / 2, w, h, 8, col, null, 0);
      c.restore();
    }
    c.save(); c.globalAlpha = a;
    fillRR(c, 960 - w / 2, cy - h / 2, w, h, 8, col, C.ink, 4);
    if (pRaw < .82) {
      c.globalAlpha = a * .8; c.strokeStyle = '#fff'; c.lineWidth = 3; c.setLineDash([10, 9]);
      c.strokeRect(960 - w / 2 + 8, cy - h / 2 + 8, w - 16, h - 16);
    }
    c.restore();
  }
  // thin remaining web (beat 11)
  const thinA = at('web', .3) * off(10, .3);
  if (thinA > .02) {
    c.save(); c.globalAlpha = thinA;
    ribbon(c, x0 + 26, x1 - 26, x => axisY + curve(x) - 9, x => axisY + curve(x) + 9, '#F6F7F8', C.ink, 3, 30);
    c.restore();
    tagPill(c, 'الجدار الرفيع', 1470, 690, { s: 27, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: thinA });
    c.save(); c.globalAlpha = thinA; line(c, 1470, 662, 1470, axisY + curve(1470) + 14, C.orange, 3); c.restore();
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
    const iy = topY(470) - 108;
    tagPill(c, 'فولاذ شبه عاطل', 470, iy, { s: 25, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: midA });
    c.save(); c.globalAlpha = midA; line(c, 470, iy + 24, 470, axisY + curve(470) - 22, C.orange, 3); c.fillStyle = C.orange; c.beginPath(); c.arc(470, axisY + curve(470) - 22, 6, 0, 7); c.fill(); c.restore();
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
  // direct compression / tension labels on the beam (beats 1–6)
  const sideLabA = at(1, .4) * off(7, .4);
  if (sideLabA > .02) {
    tagPill(c, 'ينضغط', 320, topY(320) - 38, { s: 23, bg: C.red, col: '#fff', a: sideLabA, h: 46 });
    tagPill(c, 'يتمدد', 320, botY(320) + 38, { s: 23, bg: C.teal, col: '#fff', a: sideLabA, h: 46 });
  }
  // stress distribution explainer (beats 1–6)
  const stressA = at(1, .4) * off(7, .35);
  if (stressA > .02) {
    c.save(); c.globalAlpha = stressA;
    card(c, 1450, 128, 390, 252, { r: 24, fill: 'rgba(255,255,255,.95)' });
    txt(c, 'كيف يتوزع الإجهاد؟', 1812, 164, 23, C.ink, { align: 'right', w: 800 });
    const sx = 1490, sy = 198, sw = 112, sh = 132;
    const sg = c.createLinearGradient(0, sy, 0, sy + sh);
    sg.addColorStop(0, 'rgba(239,68,68,.92)');
    sg.addColorStop(.48, 'rgba(244,243,239,.18)');
    sg.addColorStop(1, 'rgba(20,184,166,.92)');
    fillRR(c, sx, sy, sw, sh, 9, sg, C.ink, 3.5);
    line(c, sx - 12, sy + sh / 2, sx + sw + 8, sy + sh / 2, C.orange, 3, [9, 7]);
    txt(c, 'ضغط', 1616, sy + 25, 25, C.red, { align: 'left', w: 800 });
    txt(c, 'محور محايد', 1616, sy + sh / 2 + 17, 20, '#B35F00', { align: 'left', w: 800 });
    txt(c, 'شد', 1616, sy + sh - 23, 25, C.teal, { align: 'left', w: 800 });
    arrow(c, sx - 24, sy + 12, sx - 24, sy + 50, C.red, 4, 12);
    arrow(c, sx - 24, sy + sh - 12, sx - 24, sy + sh - 50, C.teal, 4, 12);
    c.restore();
  }
  // success pop
  const mub = smooth(seg(L, q(10), q(10) + .45)) * (1 - smooth(seg(L, q(11) + 4.1, q(11) + 4.5)));
  if (mub > 0.02) {
    c.save(); c.globalAlpha = mub;
    for (let i = 0; i < 14; i++) { const a = i * .449 + L; const r1 = 150 + 30 * Math.sin(L * 5 + i), r2 = r1 + 36; line(c, 960 + Math.cos(a) * r1, 200 + Math.sin(a) * r1 * .6, 960 + Math.cos(a) * r2, 200 + Math.sin(a) * r2 * .6, i % 2 ? C.orange : C.teal, 5); }
    c.restore();
    tagPill(c, 'مبروك!', 960, 200, { s: 52, bg: C.orange, col: '#fff', a: mub, h: 92, w: 260 });
  }
  // I-Beam title
  const ibA = smooth(seg(L, q(11) + 4.7, q(11) + 5.2)) * off(14, .35);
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
    tagPill(c, 'الجدار ينبعج!', 960, 236, { s: 38, bg: C.red, col: '#fff', a: bkA, h: 70, w: 420 });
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

DRAW[4] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const bx0 = 96, bx1 = 1010, bTop = 360, bBot = 728, tf = 44;
  // ---------- left: 3/4 view of the plate girder ----------
  const leftA = 1 - at(15, .9); // (no beat 15; stays 1)
  const wv = at(0, .5) * (1 - at(6, .8));
  // axonometric depth so the beam reads as a deep plate, not a flat strip
  const ddx = 58, ddy = -38;
  poly(c, [[bx0, bTop], [bx0 + ddx, bTop + ddy], [bx1 + ddx, bTop + ddy], [bx1, bTop]], '#4A5360', C.ink, 4);
  poly(c, [[bx1, bTop], [bx1 + ddx, bTop + ddy], [bx1 + ddx, bBot + ddy], [bx1, bBot]], '#303842', C.ink, 4);
  line(c, bx0 + 12, bTop + ddy + 9, bx1 + ddx - 12, bTop + ddy + 9, 'rgba(255,255,255,.18)', 3);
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
    tagPill(c, 'قوى القص', 1480, 250, { s: 28, bg: C.orange, col: '#fff', a: shA });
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
    c.save(); c.globalAlpha = bk; line(c, 700, 760, 690, 690, C.red, 3.5, [9, 8]); arrow(c, 700, 768, 690, 700, C.red, 4, 12); c.restore();
    tagPill(c, 'انبعاج!', 700, 790, { s: 40, bg: C.red, col: '#fff', a: bk, h: 72, w: 190 });
  }
  // truck small on top (left panel)
  truck(c, 315, bTop, 0.5, { spin: L * 0.4 });

  // ---------- top view: the thin web bows sideways (beats 0–3) ----------
  const tvA = at(0, .45) * (1 - at(3, .45));
  if (tvA > .02) {
    c.save(); c.globalAlpha = tvA;
    card(c, 740, 16, 610, 300, { r: 28, fill: 'rgba(255,255,255,.95)' });
    txt(c, 'منظر من فوق', 1316, 56, 23, C.ink, { align: 'right', w: 800 });
    txt(c, 'الغطاء العلوي شفاف', 1316, 82, 18, C.muted, { align: 'right', w: 700 });
    // deck outline (transparent top flange)
    fillRR(c, 770, 108, 536, 150, 12, 'rgba(198,194,183,.22)', null);
    c.save(); c.strokeStyle = 'rgba(32,36,42,.35)'; c.lineWidth = 3; c.setLineDash([12, 9]);
    rr(c, 770, 108, 536, 150, 12); c.stroke(); c.restore();
    // supports
    fillRR(c, 762, 118, 22, 130, 5, '#20242A');
    fillRR(c, 1292, 118, 22, 130, 5, '#20242A');
    // straight ghost + bowed web
    const wx0 = 788, wx1 = 1288, wy = 183;
    line(c, wx0, wy, wx1, wy, 'rgba(32,36,42,.25)', 3, [10, 8]);
    const bow = 52 * eIO(seg(L, q(2), q(2) + .9)) * (0.85 + 0.15 * Math.sin(L * 5));
    const webPath = () => {
      c.beginPath();
      for (let i = 0; i <= 30; i++) {
        const u = i / 30, x = lerp(wx0, wx1, u), y = wy + bow * Math.sin(Math.PI * u);
        i ? c.lineTo(x, y) : c.moveTo(x, y);
      }
    };
    webPath(); c.strokeStyle = C.ink; c.lineWidth = 15; c.lineCap = 'round'; c.stroke();
    webPath(); c.strokeStyle = '#AEB6BF'; c.lineWidth = 8; c.lineCap = 'round'; c.stroke();
    // truck marker on the deck
    fillRR(c, 820, 130, 74, 28, 7, C.orange, C.ink, 3.5);
    fillRR(c, 826, 122, 28, 14, 4, '#FFF3C4', C.ink, 2.5);
    c.fillStyle = C.ink; c.beginPath(); c.arc(838, 160, 6, 0, 7); c.arc(876, 160, 6, 0, 7); c.fill();
    // labels
    const bowA = at(2, .45);
    if (bowA > .02) {
      arrow(c, 1038, wy + bow + 34, 1038, wy + bow + 2, C.orange, 5, 14);
      tagPill(c, 'الجدار يخرج عن مستواه', 1038, 288, { s: 24, bg: C.red, col: '#fff', a: bowA, h: 48 });
    } else {
      tagPill(c, 'الجدار بين الجناحين', 1038, 288, { s: 24, bg: '#FFFFFF', col: C.ink, bd: rgba(C.ink, .18), h: 48 });
    }
    c.restore();
  }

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
  if (okL > .02) { badge(c, 430, 158, 34, true, okL); tagPill(c, 'جدار مستقر', 560, 158, { s: 30, bg: C.teal, col: '#fff', a: okL }); }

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
      c.fillStyle = 'rgba(239,68,68,.10)'; c.fillRect(wx - 28, SY + 34, 56, 118);
      c.strokeStyle = 'rgba(239,68,68,.55)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.strokeRect(wx - 28, SY + 34, 56, 118); c.setLineDash([]);
      c.restore();
      c.save(); c.globalAlpha = mA * fa;
      fillRR(c, wx - 46, SY + 50, 92, 92, 24, C.red, C.ink, 4);
      txt(c, '؟', wx, SY + 96, 62, '#fff', { w: 900, dir: 'rtl' });
      c.restore();
      tagPill(c, 'ماكو شي تحتها!', cx, 206, { s: 34, bg: C.red, col: '#fff', a: mA * fa, h: 62, w: 320 });
    }
    c.restore();
  }
};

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
  // ---------- top-view inset: four parallel girders ----------
  const insA = at(0, .45) * off(8, .35);
  if (insA > .02) {
    card(c, 76, 112, 540, 276, { r: 24, fill: 'rgba(255,255,255,.94)' });
    c.save(); c.globalAlpha = insA;
    txt(c, 'منظر من فوق', 588, 146, 23, C.ink, { align: 'right', w: 800 });
    txt(c, slabA > .02 ? 'بلاطة خرسانية فوق ٤ عوارض' : '٤ عوارض متوازية', 588, 176, 20, C.muted, { align: 'right', w: 700 });
    const gy = [214, 254, 294, 334];
    for (let j = 0; j < 4; j++) {
      const yy = gy[j], hi = j === 0 ? at(4, .5) : 0;
      line(c, 142, yy, 566, yy, hi > .02 ? mixHex('#20242A', C.orange, hi) : '#20242A', hi > .02 ? 10 : 7);
      line(c, 142, yy - 10, 142, yy + 10, '#5B6470', 4);
      line(c, 566, yy - 10, 566, yy + 10, '#5B6470', 4);
      txt(c, ['١', '٢', '٣', '٤'][j], 120, yy + 1, 20, j === 0 ? C.orange : C.muted, { align: 'right', w: 800 });
    }
    // cross braces
    const brA = at(6, .7);
    if (brA > .02) {
      c.save(); c.globalAlpha = brA; c.strokeStyle = C.teal; c.lineWidth = 4; c.lineCap = 'round';
      for (const bx of [196, 334, 470]) for (let j = 0; j < 3; j++) { const y0 = gy[j], y1 = gy[j + 1]; c.beginPath(); c.moveTo(bx - 26, y1); c.lineTo(bx + 26, y0); c.moveTo(bx - 26, y0); c.lineTo(bx + 26, y1); c.stroke(); }
      c.restore();
    }
    if (slabA > .02) {
      c.save(); c.globalAlpha = slabA * .9;
      fillRR(c, 132, 198, 444, 154, 10, 'rgba(198,194,183,.62)', C.ink, 3.5);
      fillRR(c, 132, 198, 444, 16, 4, '#A9A496', C.ink, 2.5);
      fillRR(c, 132, 336, 444, 16, 4, '#A9A496', C.ink, 2.5);
      c.save(); c.strokeStyle = 'rgba(255,255,255,.92)'; c.lineWidth = 4; c.setLineDash([18, 14]); line(c, 150, 275, 558, 275, 'rgba(255,255,255,.92)', 4, [18, 14]); c.restore();
      c.restore();
    }
    // truck marker (on the slab once it exists)
    const ma = at(4, .5);
    if (ma > .02) {
      const mx = 180 + clamp((tX - 330) / 800, 0, 1) * 260;
      const my = slabA > .02 ? 275 : gy[0];
      if (slabA > .02) {
        c.save(); c.globalAlpha = insA * slabA * .85;
        for (const dx of [-18, 18]) arrow(c, mx + dx, my + 12, mx + dx, my + 46, C.orange, 4, 11);
        c.restore();
      }
      fillRR(c, mx - 30, my - 25, 60, 20, 6, C.orange, C.ink, 3.5);
      c.fillStyle = C.ink; c.beginPath(); c.arc(mx - 16, my - 3, 5, 0, 7); c.arc(mx + 16, my - 3, 5, 0, 7); c.fill();
    }
    if (at(4, .5) < .6) txt(c, 'الأكثر تحميلاً', 566, 370, 18, C.orange, { align: 'right', w: 800 });
    c.restore();
  }
  // ---------- sky labels ----------
  tagPill(c, '٤ عوارض متوازية', 940, 430, { s: 32, bg: C.ink, col: '#fff', a: win(2, 4, .35), h: 64, w: 320 });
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
    tagPill(c, 'انزلاق بين الخرسانة والفولاذ!', 1350, 380, { s: 32, bg: C.red, col: '#fff', a: slA, h: 64, w: 500 });
  }
    tagPill(c, 'مسامير القص تنقل القص بينهما', 1350, 380, { s: 29, bg: C.teal, col: '#fff', a: win(16, 18, .35), h: 60, w: 480 });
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
  // ---------- composite interface inset (beats 15–18) ----------
  const compA = at(15, .45) * (1 - at(18, .55));
  if (compA > .02) {
    c.save(); c.globalAlpha = compA;
    card(c, 76, 96, 800, 450, { r: 28, fill: 'rgba(255,255,255,.96)' });
    txt(c, 'مقطع مركّب', 842, 140, 30, C.ink, { align: 'right', w: 800 });
    txt(c, 'الخرسانة فوق · الفولاذ تحت', 842, 176, 21, C.muted, { align: 'right', w: 700 });
    const insSlip = 34 * (at(15, .5) - at(16, .5));
    // concrete slab
    c.save(); c.translate(insSlip, 0);
    fillRR(c, 126, 208, 700, 98, 10, C.concrete, C.ink, 5);
    c.fillStyle = 'rgba(32,36,42,.22)';
    for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(154 + (i * 83) % 640, 226 + (i * 47) % 62, 3.2, 0, 7); c.fill(); }
    c.restore();
    // steel girder top flange + web
    fillRR(c, 164, 320, 624, 36, 6, '#5B6470', C.ink, 5);
    fillRR(c, 448, 356, 56, 68, 4, '#AEB6BF', C.ink, 4.5);
    fillRR(c, 164, 424, 624, 28, 6, '#5B6470', C.ink, 5);
    // shear studs
    const stA = at(16, .55);
    if (stA > .02) {
      c.save(); c.globalAlpha = stA;
      for (let i = 0; i < 8; i++) {
        const x = 194 + i * 82;
        line(c, x, 320, x, 290, C.ink, 13); line(c, x, 320, x, 290, '#C6CCD4', 6.5);
        c.fillStyle = C.ink; c.beginPath(); c.arc(x, 286, 10, 0, 7); c.fill();
      }
      c.restore();
    }
    // slip arrows at the interface
    const slipA = at(15, .5) * (1 - at(16, .55));
    if (slipA > .02 && stA < .05) {
      c.save(); c.globalAlpha = slipA;
      arrow(c, 290 + insSlip, 310, 400 + insSlip, 310, C.red, 7, 18);
      arrow(c, 690 + insSlip, 315, 580 + insSlip, 315, C.teal, 7, 18);
      c.restore();
      tagPill(c, 'انزلاق بين المادتين', 476, 498, { s: 26, bg: C.red, col: '#fff', a: slipA, h: 48, w: 330 });
    } else if (stA > .02) {
      tagPill(c, 'المسامير تمنع الانزلاق', 476, 498, { s: 26, bg: C.teal, col: '#fff', a: stA, h: 48, w: 330 });
    }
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

DRAW[6] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const RIM = 640, xL = 520, MSG = 268;
  const sp = (a, b, from, to) => lerp(from, to, eIO(seg(L, a, b)));
  const lw = (a, b, f = .35) => smooth(clamp((L - a) / f)) * (1 - smooth(clamp((L - b) / f)));
  let span = 12; span = sp(q(10), q(10) + .55, 12, 24); span = sp(q(11), q(11) + .55, span, 48); span = sp(q(12), q(12) + .55, span, 100);
  // Keep the bridge large: extend the far side of the valley instead of shrinking the deck.
  const grow = 1 - Math.exp(-(span - 12) / 35);
  const width = 800 + 470 * grow;
  const xR = xL + width;
  const f = width / 800;
  valley(c, xL, xR, { rim: RIM });
  const cx0 = xL, cx1 = xR;
  const depth = 58, slab = 22;
  const sagS = clamp(9 * Math.pow(span / 12, 1.65), 0, 168) * (at(10, .6) > 0 ? 1 : 0.92) + 3 * Math.sin(L * 2.2) * (span > 20 ? 1 : 0);
  // supports
  for (const px of [cx0, cx1]) {
    const sw = 54;
    fillRR(c, px - sw / 2, RIM + depth, sw, 22, 4, '#20242A', C.ink, 3.5);
  }
  // deck
  const curve = deckSide(c, cx0, cx1, RIM, depth, sagS, { slab, flange: '#5E6876', web: '#7C8794', lw: Math.max(2, 3.6 * Math.sqrt(f)), road: true });
  // load path cues (only at 12 m)
  if (span < 13) {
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
    const w4 = lw(11.45, 14.35, .35);
    badge(c, 836, MSG, 42, true, w4);
    tagPill(c, 'وصلت!', 984, MSG, { s: 44, bg: C.teal, col: '#fff', a: w4, h: 78, w: 190 });
    // 5 excellent
    const w5 = lw(14.45, 15.68, .3);
    if (w5 > .02) {
      tagPill(c, 'ممتاز!', 960, MSG, { s: 52, bg: C.teal, col: '#fff', a: w5, h: 86, w: 240 });
      c.save(); c.globalAlpha = w5; for (let i = 0; i < 10; i++) { const a = i * .628 + L * 2; line(c, 960 + Math.cos(a) * 170, MSG + Math.sin(a) * 60, 960 + Math.cos(a) * 200, MSG + Math.sin(a) * 74, C.teal, 5); } c.restore();
    }
  }
  // truck (kept legible while the span grows)
  let tx;
  if (L < q(10)) tx = lerp(330, 1380, eIO(seg(L, q(0), q(4) + 0.55)));
  else tx = cx1 + 44;
  const ts = 0.66;
  const tScale = ts;
  const sagAtTx = tx > cx0 && tx < cx1 ? sagS * 4 * ((tx - cx0) / (cx1 - cx0)) * (1 - (tx - cx0) / (cx1 - cx0)) : 0;
  truck(c, tx, RIM + sagAtTx, tScale, { spin: (L < q(4) + 1 ? (tx - 330) * 0.05 : 0) });
  // pause cards
  const w6 = lw(15.53, 16.73, .3);
  if (w6 > .02) tagPill(c, 'خلص الفيديو؟', 960, MSG, { s: 40, bg: C.ink, col: '#fff', a: w6, h: 76, w: 290 });
  const w7 = lw(16.63, 18.1, .3);
  if (w7 > .02) tagPill(c, 'لا.', 960, 350, { s: 54, bg: C.red, col: '#fff', a: w7, h: 92, w: 150 });
  const w8 = lw(16.9, 21.4, .35);
  if (w8 > .02) tagPill(c, 'الجسر يعبر ١٢ متر فقط!', 960, MSG, { s: 36, bg: C.red, col: '#fff', a: w8, h: 68, w: 370 });
  const w9 = lw(21.43, 26.1, .35);
  if (w9 > .02) tagPill(c, 'نحرّك الجهة الثانية...', 960, MSG + 72, { s: 30, bg: C.ink, col: '#fff', a: w9, h: 58, w: 320 });
  // span dim + counter
  const anySpan = at(3, .4);
  if (anySpan > .02) {
    dimH(c, xL, xR, RIM + 96, '', C.ink, { a: anySpan * .9 });
    tagPill(c, ar(Math.round(span)) + ' متر', 960, 150, { s: 46, bg: '#FFFFFF', col: C.ink, bd: C.orange, a: anySpan * (L > q(9) ? 1 : .5) * off(13, .3), h: 78, w: 230 });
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
    card(c, 340, 210, 1070, 520, { r: 30, fill: 'rgba(255,255,255,.88)' });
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
  const la = at(7, .4) * (1 - smooth(seg(L, q(14) - .4, q(14) - .05)));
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
  const da = at(14, .45);
  if (da > .01) {
    c.save(); c.globalAlpha = da;
    const x0 = 372, x1 = 1548, yT = 336, dep = 196;
    beamI(c, x0, x1, yT, dep, { tf: 38, flange: '#5E6876', web: '#AEB6BF', lw: 4.5 });
    const xm = (x0 + x1) / 2;
    // cutouts in web
    const cuts = 6, cw = 128, chh = 70;
    for (let i = 0; i < cuts; i++) {
      const p = eOut(clamp((L - q(14) - .2 - i * 0.12) / 0.32));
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
    tagPill(c, 'شي مختلف...', 960, 196, { s: 40, bg: C.ink, col: '#fff', a: at(14, .35) * (1 - at(15, .3)), h: 78, w: 330 });
    const q12 = smooth(seg(L, q(14) + .4, q(14) + .9));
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

/* Scene 9 — المثلثات / سر المثلثات */
DRAW[8] = (c, L, S, sc) => {
  const { q, at, off, win } = cues(sc, L);
  const X0 = 260, X1 = 1660, yT = 330, yB = 690, CH = 50, iT = yT + CH, iB = yB - CH;
  const STEEL = '#5B6470', WEB = '#AEB6BF';
  const tp = t => smooth(clamp((L - t) / .14));
  const insetA = at(8, .4) * (1 - at(11, .35));
  const tilesA = at(16, .3) * (1 - at(17, .35));

  /* ============ camera (zoom out at beats 18–19) ============ */
  const zoom = 1 - 0.28 * eIO(seg(L, q(18), q(18) + 1.3));
  c.save();
  c.translate(960, 540); c.scale(zoom, zoom); c.translate(-960, -540);
  c.translate(0, 120);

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
    for (const px of [X0, X1]) {
      fillRR(c, px - 30, yB, 60, 980, 8, '#BDB6A6', C.ink, 4);
      fillRR(c, px - 40, yB - 4, 80, 20, 6, '#8E8779', C.ink, 4);
    }
    c.restore();
    const rise = eIO(seg(L, q(19) + .45, q(19) + 1.55));
    if (rise > .01) {
      const py = lerp(1630, 706, rise);
      pylon(c, 960, 1630, py, 156, { col: '#3A4350', col2: '#55606D', lw: 4.5 });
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
  // chords + a light 3/4 top surface so the truss reads as a real bridge
  c.save(); c.globalAlpha = dimT;
  const TDX = 30, TDY = -20;
  poly(c, [[X0 + shear, yT], [X1 + shear, yT], [X1 + shear + TDX, yT + TDY], [X0 + shear + TDX, yT + TDY]], '#89939F', C.ink, 4);
  poly(c, [[X1 + shear, yT], [X1 + shear, yT + CH], [X1 + shear + TDX, yT + CH + TDY], [X1 + shear + TDX, yT + TDY]], '#4A525D', C.ink, 4);
  line(c, X0 + shear + 26, yT - 10, X1 + shear - 22, yT - 10, 'rgba(255,255,255,.62)', 3, [24, 18]);
  line(c, X0 + shear + 26, yT - 4, X1 + shear - 22, yT - 4, 'rgba(32,36,42,.18)', 2);
  poly(c, [[X0, yB], [X1, yB], [X1 + TDX, yB + 12], [X0 + TDX, yB + 12]], '#4A525D', C.ink, 4);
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
    for (let i = 0; i <= nPan; i++) for (const [jx, jy] of [[xt(i), iT], [xb(i), iB]]) {
      fillRR(c, jx - 18, jy - 18, 36, 36, 9, '#3A4350', C.ink, 3);
      fillRR(c, jx - 11, jy - 11, 22, 22, 11, '#FFFFFF', C.ink, 3.5);
    }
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
  const netA = win(11, 14, .4);
  if (netA > .02) {
    c.save(); c.globalAlpha = netA;
    line(c, 1570, 278, 1622, 302, rgba(C.teal, .7), 3, [10, 8]);
    c.restore();
    tagPill(c, 'الجسر الشبكي', 1702, 252, { s: 32, bg: C.teal, col: '#fff', a: netA, bd: 'rgba(255,255,255,.55)' });
  }
  const riseG = eIO(seg(L, q(19) + .45, q(19) + 1.55));
  const midA = smooth(seg(L, q(19), q(19) + .45)) * (1 - riseG);
  if (midA > .01) {
    c.save(); c.globalAlpha = midA;
    fillRR(c, 928, yB + 8, 64, 460, 9, 'rgba(67,76,88,.16)', C.ink, 4);
    line(c, 960, yB + 12, 960, 1100, rgba(C.orange, .75), 5, [18, 14]);
    for (let yy = yB + 60; yy < 980; yy += 70) line(c, 944, yy, 976, yy, rgba(C.ink, .28), 3);
    c.restore();
    line(c, 1004, 770, 1078, 770, rgba(C.ink, .35), 3, [8, 6]);
    tagPill(c, 'دعامة في المنتصف؟', 1244, 770, { s: 32, bg: C.orange, col: '#fff', a: midA });
  }
  c.restore(); // end camera
  /* ============ UI: weight card ============ */
  const wA = at(2, .45) * (1 - at(18, .4));
  if (wA > .02) {
    let wv = lerp(0.86, 0.34, eIO(seg(L, q(2) + .3, q(3) + .3)));
    wv = lerp(wv, 0.24, at(17, .5));
    const popW = 1 + 0.14 * Math.sin(Math.PI * clamp((L - q(4) - .5) / .35));
    c.save(); c.globalAlpha = wA; c.translate(1675, 151); c.scale(popW, popW); c.translate(-1675, -151);
    card(c, 1500, 96, 350, 110, { r: 24 });
    txt(c, 'وزن الجسر', 1826, 124, 24, C.ink, { align: 'right', w: 800 });
    fillRR(c, 1524, 152, 302, 26, 13, 'rgba(32,36,42,.10)');
    fillRR(c, 1524 + 302 * (1 - wv), 152, 302 * wv, 26, 13, mixHex(C.red, C.teal, clamp((0.86 - wv) / 0.5)));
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
  chip('بعض القضبان تشد', 470, 170, tp(q(12)) * (1 - tp(q(14))), C.teal, '#fff', 30);
  chip('وبعضها تضغط', 1320, 170, tp(q(13)) * (1 - tp(q(14))), C.red, '#fff', 30);
  chip('خطر الانبعاج!', 960, 170, tp(q(14)) * (1 - tp(q(15))), C.red, '#fff', 38);
  const fixes = [['أطوال أقصر', 1220, 0], ['مقطع أقوى', 960, .85], ['روابط جانبية', 700, 1.75]];
  fixes.forEach(([lb, fx, dt]) => chip(lb, fx, 170, tp(q(15) + dt) * (1 - tp(q(16))), C.teal, '#fff', 27));
  chip('أخف وأكثر كفاءة', 960, 170, tp(q(17)) * (1 - tp(q(18))), C.teal, '#fff', 36);
  chip('الوادي بعده طويل!', 960, 150, tp(q(18)) * (1 - tp(q(19))), C.ink, '#fff', 36);
  chip('ليش ما نحط دعامة بالنص؟', 960, 150, tp(q(19)), C.orange, '#fff', 36);
  const removedA = at(2, .4) * off(4, .45);
  if (removedA > .02) txt(c, 'اختفى الجدار ← وزن أقل', 960, 238, 27, C.muted, { w: 800, a: removedA });

  /* ============ UI: applications blueprint (beat 16) ============ */
  if (tilesA > .02) {
    const bx = 300, by = 232, bw = 1320, bh = 506;
    c.save(); c.globalAlpha = tilesA;
    card(c, bx, by, bw, bh, { r: 34, fill: 'rgba(247,250,252,.98)', bd: rgba(C.ink, .1) });
    c.save(); rr(c, bx + 4, by + 4, bw - 8, bh - 8, 30); c.clip();
    c.strokeStyle = 'rgba(37,137,173,.13)'; c.lineWidth = 2;
    for (let gx = bx; gx <= bx + bw; gx += 40) { c.beginPath(); c.moveTo(gx, by); c.lineTo(gx, by + bh); c.stroke(); }
    for (let gy = by; gy <= by + bh; gy += 40) { c.beginPath(); c.moveTo(bx, gy); c.lineTo(bx + bw, gy); c.stroke(); }
    c.restore();
    tagPill(c, 'أين نجد المثلثات؟', 960, by + 2, { s: 30, bg: C.ink, col: '#fff', h: 56 });
    c.save(); c.strokeStyle = rgba(C.ink, .14); c.lineWidth = 3; c.setLineDash([10, 10]);
    for (const dx of [642.5, 957.5, 1272.5]) { c.beginPath(); c.moveTo(dx, by + 54); c.lineTo(dx, by + bh - 26); c.stroke(); }
    c.restore();
    const cells = [['جسر', 485], ['رافعة', 800], ['برج كهرباء', 1115], ['طائرة', 1430]];
    const cellsY = 498;
    cells.forEach(([lb, cx], k) => {
      const a = eOut(clamp((L - q(16) - .1 - k * .22) / .35));
      if (a <= .01) return;
      c.save(); c.globalAlpha = tilesA * a; c.translate(cx, cellsY); c.scale(.94 + .06 * a, .94 + .06 * a); c.translate(-cx, -cellsY);
      if (k === 0) {
        // truss bridge elevation
        line(c, cx - 118, 470, cx + 118, 470, C.ink, 10);
        line(c, cx - 110, 408, cx + 110, 408, C.ink, 6);
        for (let i = 0; i <= 4; i++) { const x = cx - 110 + i * 55; line(c, x, 408, x, 470, rgba(C.ink, .7), 4); }
        for (let i = 0; i < 4; i++) { const x0 = cx - 110 + i * 55, x1 = x0 + 55; line(c, i % 2 ? x0 : x1, 470, i % 2 ? x1 : x0, 408, i % 2 ? C.red : C.teal, 6); }
        fillRR(c, cx - 112, 474, 26, 86, 4, '#B9B2A3', C.ink, 3.5);
        fillRR(c, cx + 86, 474, 26, 86, 4, '#B9B2A3', C.ink, 3.5);
        c.save(); c.strokeStyle = '#6FAFC6'; c.lineWidth = 4; c.lineCap = 'round';
        c.beginPath(); c.moveTo(cx - 118, 584); for (let i = 0; i <= 12; i++) c.lineTo(cx - 118 + i * 20, 584 + Math.sin(i * 1.1) * 5); c.stroke(); c.restore();
      } else if (k === 1) {
        // tower crane
        const mx = cx - 46;
        line(c, mx - 14, 604, mx - 14, 356, C.ink, 6); line(c, mx + 14, 604, mx + 14, 356, C.ink, 6);
        for (let i = 0; i < 6; i++) { const y0 = 356 + i * 42; line(c, mx - 14, y0, mx + 14, y0 + 42, i % 2 ? C.teal : C.red, 5); line(c, mx + 14, y0, mx - 14, y0 + 42, i % 2 ? C.red : C.teal, 5); }
        fillRR(c, mx - 26, 604, 52, 18, 4, '#B9B2A3', C.ink, 3.5);
        line(c, cx - 118, 352, cx + 104, 352, C.ink, 6); line(c, cx - 118, 378, cx + 104, 378, C.ink, 6);
        for (let i = 0; i < 7; i++) { const x0 = cx - 118 + i * 32; line(c, x0, 378, x0 + 32, 352, i % 2 ? C.teal : C.red, 4.5); line(c, x0 + 32, 378, x0, 352, i % 2 ? C.red : C.teal, 4.5); }
        fillRR(c, cx - 126, 380, 34, 28, 4, C.orange, C.ink, 4);
        line(c, mx, 352, cx - 118, 352, rgba(C.ink, .6), 4);
        line(c, cx + 78, 378, cx + 78, 486, C.ink, 4);
        fillRR(c, cx + 62, 486, 32, 24, 4, '#5E6876', C.ink, 4);
      } else if (k === 2) {
        // transmission tower
        const lx = cx - 56, rx = cx + 56, tx = 16;
        line(c, lx, 612, cx - tx, 336, C.ink, 7); line(c, rx, 612, cx + tx, 336, C.ink, 7);
        const yy = [400, 446, 492, 540];
        for (let i = 0; i < 3; i++) {
          const w0 = lerp(24, 96, (i + 1) / 3) / 2, w1 = lerp(24, 96, i / 3) / 2;
          const y0 = yy[i], y1 = yy[i + 1];
          line(c, cx - w0, y0, cx + w1, y1, i % 2 ? C.teal : C.red, 5); line(c, cx + w0, y0, cx - w1, y1, i % 2 ? C.red : C.teal, 5);
          line(c, cx - w1, y1, cx + w1, y1, rgba(C.ink, .7), 4);
        }
        for (const [ay, aw] of [[400, 78], [446, 102], [492, 68]]) {
          line(c, cx - aw, ay, cx + aw, ay, C.ink, 5);
          for (const sx of [-aw, aw]) { line(c, sx + cx, ay, sx + cx, ay + 26, rgba(C.ink, .65), 3.5); fillRR(c, cx + sx - 5, ay + 26, 10, 12, 5, C.teal, C.ink, 2.5); }
        }
        fillRR(c, lx - 12, 610, 30, 14, 3, '#B9B2A3', C.ink, 3.5); fillRR(c, rx - 18, 610, 30, 14, 3, '#B9B2A3', C.ink, 3.5);
      } else {
        // airplane top view with triangular wing spars
        poly(c, [[cx - 13, 590], [cx - 17, 430], [cx - 13, 352], [cx, 336], [cx + 13, 352], [cx + 17, 430], [cx + 13, 590]], '#E7EBEF', C.ink, 5);
        poly(c, [[cx - 15, 446], [cx - 122, 498], [cx - 122, 516], [cx - 15, 500]], '#D5DCE3', C.ink, 5);
        poly(c, [[cx + 15, 446], [cx + 122, 498], [cx + 122, 516], [cx + 15, 500]], '#D5DCE3', C.ink, 5);
        line(c, cx - 16, 452, cx - 118, 507, C.teal, 5); line(c, cx + 16, 452, cx + 118, 507, C.teal, 5);
        line(c, cx - 118, 507, cx - 16, 500, C.red, 5); line(c, cx + 118, 507, cx + 16, 500, C.red, 5);
        poly(c, [[cx - 12, 560], [cx - 56, 588], [cx - 56, 598], [cx - 12, 584]], '#D5DCE3', C.ink, 4.5);
        poly(c, [[cx + 12, 560], [cx + 56, 588], [cx + 56, 598], [cx + 12, 584]], '#D5DCE3', C.ink, 4.5);
        line(c, cx, 356, cx, 428, rgba(C.ink, .35), 3);
        c.save(); c.strokeStyle = C.ink; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(cx, 372, 12, .2, Math.PI - .2); c.stroke(); c.restore();
      }
      c.restore();
      txt(c, lb, cx, by + bh - 44, 30, C.ink, { w: 800, a: tilesA * a });
    });
    c.restore();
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
    const phi = 0.115 * Math.sin((L - q(8)) * 3.3) * tryA;
    const A2 = [Bp[0] + rB * Math.cos(aB + phi), Bp[1] + rB * Math.sin(aB + phi)];
    const d2 = Math.hypot(A2[0] - Cp[0], A2[1] - Cp[1]);
    if (tryA > .02) {
      c.save(); c.globalAlpha = insetA * tryA;
      line(c, Bp[0], Bp[1], A2[0], A2[1], rgba(C.red, .8), 4, [10, 8]);
      line(c, Cp[0], Cp[1], A2[0], A2[1], rgba(C.red, .8), 4, [10, 8]);
      glow(c, A2[0], A2[1], 38, C.orange, .6);
      fillRR(c, A2[0] - 12, A2[1] - 12, 24, 24, 12, C.orange, C.ink, 3.5);
      c.restore();
    }
    // fixed bars
    const bar = (P, Q) => { line(c, P[0], P[1], Q[0], Q[1], C.ink, 22); line(c, P[0], P[1], Q[0], Q[1], '#6C7683', 13); line(c, P[0], P[1], Q[0], Q[1], 'rgba(255,255,255,.2)', 3); };
    bar(Bp, Cp); bar(Bp, Ap); bar(Cp, Ap);
    if (tryA > .02 && Math.abs(d2 - rC) > 14) {
      c.save(); c.globalAlpha = insetA * tryA;
      line(c, 1258, 470, A2[0] + 10, A2[1] + 8, rgba(C.red, .55), 3, [8, 7]);
      tagPill(c, d2 > rC ? 'الضلع يطول!' : 'الضلع يقصر!', 1290, 470, { s: 26, bg: C.red, col: '#fff', h: 50, w: 190 });
      c.restore();
    }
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
  const {at,q,off,win}=cues(sc,L), sink=win(7,13,.9)*28;
  const scour=smooth(seg(L,q(10),q(12)))*off(14,1.6);
  const level=790-165*at(3,1.5);
  const h=at(0,.8);
  riverStage(c,L,level);
  /* riverbed with scour hole */
  ribbon(c,290,1630,x=>730+scour*130*Math.exp(-((x-960)**2)/22000),()=>1080,C.sand,C.wood,5,70);
  line(c,300,870,1620,870,'rgba(120,90,50,.12)',3);
  line(c,300,960,1620,960,'rgba(120,90,50,.12)',3);
  /* flow arrows — skip the pier so none pass through it */
  if(L>q(5)){
    const pierOn=h>.5;
    for(let i=0;i<6;i++){
      const x=340+((i*208+L*160)%1120);
      if(pierOn&&x+110>890&&x<1030)continue;
      arrow(c,x,680,x+95,680,'#2589ad',5,14);
    }
    if(pierOn&&L>q(8)&&L<q(14)){
      arrow(c,846,662,894,662,'#1E7FA3',6,16);
      arrow(c,1026,662,1074,662,'#1E7FA3',6,16);
    }
  }
  /* end abutments */
  fillRR(c,238,496,86,92,6,'#B9B2A3',C.ink,4.5);
  fillRR(c,1596,496,86,92,6,'#B9B2A3',C.ink,4.5);
  /* centre pier: footing, piles, shaft and cap */
  if(h>.01){
    const base=696+sink, top=base-144*h;
    if(at(13)>0.01)for(const x of [900,960,1020])fillRR(c,x-12,base+18,24,215*at(13),4,C.dark,C.ink,3);
    fillRR(c,868,base,184,38,8,'#3A4350',C.ink,4.5);
    fillRR(c,921,top,78,144*h,4,C.concrete,C.ink,4.5);
    line(c,936,top+14,936,base-8,'rgba(255,255,255,.32)',3);
    for(let yy=top+36;yy<base-12;yy+=36)line(c,924,yy,996,yy,'rgba(32,36,42,.14)',2);
    const capA=clamp(h*2);
    fillRR(c,902,top-26,116,30*capA,6,'#A8A399',C.ink,4);
    if(at(14)>0.01)for(let i=0;i<15;i++)fillRR(c,790+i*23,720-rnd(i)*14,28,24,12,'#8E949C',C.dark,3);
  }
  /* bridge deck: abutment bearings, steel girder, concrete slab, asphalt */
  beamI(c,274,1646,484,44,{sag:0,flange:'#5E6876',web:'#7C8794',lw:3.5,tf:10,tw:6});
  fillRR(c,268,466,1384,20,3,C.concrete,C.ink,3.5);
  fillRR(c,274,462,1372,8,2,'#3A3F47',null,0);
  if(win(1,3)>.01){dimH(c,290,940,360,'نصف البحر',C.ink,{a:win(1,3)});dimH(c,980,1630,360,'نصف البحر',C.ink,{a:win(1,3)});}
  if(L>q(8)&&L<q(15)){
    const x=1120+60*scour;
    arrow(c,x,340,1012,L<q(10)?652:696+sink+8,C.red,6,22);
    label(c,L<q(10)?'تيار أسرع حول الدعامة':'النحر حول الأساس',x,307,{s:36});
  }
  if(L>q(15)){
    const x=lerp(380,732,at(15,1.8))+680*at(18,2.4);
    c.save();c.translate(x,level+Math.sin(L*4)*4);fillRR(c,-70,-53,95,48,5,'white',C.ink,4);
    for(let i=0;i<3;i++)fillRR(c,-60+i*27,-43,18,14,2,C.dark);
    fillRR(c,-112,-20,224,40,19,C.orange,C.ink,4);c.restore();
  }
};

DRAW[10]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L);
  riverStage(c,L,745);

  const X0=250, X1=1670, CX=960, SPR=775, RX=660, RY=276, TH=54;
  const N=17, dA=Math.PI/N;
  const pt=(a,rx=RX,ry=RY)=>[CX+rx*Math.cos(a), SPR-ry*Math.sin(a)];

  /* cue 1 (635.95): "what if we made it curved from the start" -> arch grows 636.05..638.95 */
  const build = smooth(clamp((L-(q(1)+.1))/2.9));
  /* cue 2 (639.0): the curve is assembled from stone blocks */
  const stoneMix = smooth(clamp((L-q(2))/1.5));
  /* the straight steel girder belongs to cue 0 only */
  const straight = 1-smooth(clamp((L-(q(1)+.15))/1.35));
  const archA = 1-at(11,.75);
  const open = at(8,.9);
  const cabA = at(12,.9);
  /* the deck bends with the arch, then straightens when the new idea starts */
  const deckOpen = open*(1-smooth(clamp((L-q(12))/.9)));

  /* ---------- abutments ---------- */
  for (const [ax,dir] of [[214,-1],[1646,1]]) {
    c.save(); c.translate(dir*open*15,0);
    fillRR(c, ax, 520, 74, 400, 4, '#C8B896', C.ink, 5);
    for (let yy=548; yy<900; yy+=46) line(c, ax+3, yy, ax+71, yy, 'rgba(90,78,62,.32)', 3);
    for (let xx=ax+18; xx<ax+74; xx+=25) line(c, xx, 524, xx, 920, 'rgba(90,78,62,.2)', 2);
    c.restore();
  }

  /* ---------- straight girder bridge (cue 0) ---------- */
  if (straight>.01) {
    c.save(); c.globalAlpha=straight;
    beamI(c, X0+18, X1-18, 508, 132, {lw:4});
    for (let x=X0+60; x<X1-40; x+=92) line(c, x, 556, x+54, 622, 'rgba(255,255,255,.28)', 4);
    arrow(c, CX, 266, CX, 332, C.ink, 9, 26);
    c.restore();
    if (L<q(2)) tagPill(c, 'جسر مستقيم', CX, 240, {s:34, bg:C.ink, col:'#fff', a:straight});
  }

  /* ---------- deck (it sags with the arch once the supports give way) ---------- */
  const deckHalf=(x0,x1,piv,dir)=>{
    c.save();
    if (deckOpen>.02) { c.translate(piv,508); c.rotate(dir*.03*deckOpen); c.translate(-piv,-508); }
    ribbon(c, x0, x1, ()=>442, ()=>508, '#D8D0BF', C.ink, 5, 40);
    ribbon(c, x0, x1, ()=>436, ()=>444, '#3A3F47', null, 0, 40);
    line(c, x0, 475, x1, 475, 'rgba(255,255,255,.26)', 3);
    c.restore();
  };
  if (deckOpen<.02) deckHalf(X0, X1, X0, 0);
  else { deckHalf(X0, CX-9, X0, 1); deckHalf(CX+9, X1, X1, -1); }

  /* ---------- wooden centering under the ring while it closes ---------- */
  const scafA = smooth(clamp((L-q(1))/.3))*(1-smooth(clamp((L-(q(2)-.35))/.55)));
  if (scafA>.01) {
    c.save(); c.globalAlpha=scafA;
    for (const rr of [28, 78]) {
      c.beginPath();
      for (let i=0;i<=N*2;i++){ const p=pt(i*dA/2, RX-rr, RY-rr); i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]); }
      c.strokeStyle='#8B6B43'; c.lineWidth=9; c.lineCap='round'; c.stroke();
    }
    for (let i=1;i<N;i+=2) {
      const p=pt(i*dA, RX-6, RY-6), qq=pt(i*dA, RX-84, RY-84);
      line(c, p[0],p[1], qq[0],qq[1], '#8B6B43', 6);
    }
    for (const x of [430,1490]) {
      const u=clamp((x-CX)/RX,-1,1), yy=SPR-(RY-84)*Math.sqrt(Math.max(0,1-u*u));
      line(c, x, yy, x, 814, '#8B6B43', 10);
      line(c, x-5, yy, x-5, 814, 'rgba(255,255,255,.18)', 3);
    }
    tagPill(c, 'سقالات مؤقتة', 960, 776, {s:25, bg:'#8B6B43', col:'#fff', a:scafA});
    c.restore();
  }

  /* ---------- arch: wall, then voussoirs ---------- */
  if (archA>.01) {
    c.save(); c.globalAlpha=archA;

    const wallA = smooth(clamp((build-.22)/.46))*(1-open);
    if (wallA>.01) {
      c.save(); c.globalAlpha=wallA;
      c.beginPath(); c.moveTo(X1,508); c.lineTo(X0,508);
      for (let i=N;i>=0;i--){ const p=pt(i*dA, RX+TH, RY+TH); c.lineTo(p[0], Math.max(508,p[1])); }
      c.closePath();
      c.fillStyle='#D8C5A3'; c.fill();
      c.strokeStyle=C.ink; c.lineWidth=4; c.stroke();
      c.save(); c.clip();
      for (let yy=544; yy<812; yy+=32) line(c, 200, yy, 1720, yy, 'rgba(107,93,74,.2)', 2.5);
      for (let i=1;i<N;i++){ const p=pt(i*dA, RX+TH, RY+TH); line(c, p[0], 508, p[0], Math.max(508,p[1]), 'rgba(107,93,74,.26)', 2.5); }
      c.restore(); c.restore();
    }

    for (let i=0;i<N;i++) {
      const a0=i*dA, a1=(i+1)*dA;
      const e = eOut(clamp((build - i*.026)/.5));
      if (e<=.01) continue;
      const p0=pt(a0), p1=pt(a1), o0=pt(a0,RX+TH,RY+TH), o1=pt(a1,RX+TH,RY+TH);
      const m=[(p0[0]+p1[0]+o0[0]+o1[0])/4, (p0[1]+p1[1]+o0[1]+o1[1])/4];
      c.save();
      c.globalAlpha=e;
      /* when the supports give way the two halves hinge down about their springings
         and the crown drops, opening a V at the top of the arch */
      const leftHalf = m[0] < CX;
      c.translate(leftHalf?300:1620, SPR);
      c.rotate((leftHalf?1:-1)*.14*open);
      c.translate(leftHalf?-300:-1620, -SPR);
      c.translate(m[0], m[1]+(1-e)*26);
      c.scale(.86+.14*e, .86+.14*e);
      c.translate(-m[0], -m[1]);
      poly(c, [[p0[0],p0[1]],[p1[0],p1[1]],[o1[0],o1[1]],[o0[0],o0[1]]], i%2?'#D3C09D':'#E0CEAE', C.ink, 4);
      line(c,(p0[0]+o0[0])/2,(p0[1]+o0[1])/2,(p1[0]+o1[0])/2,(p1[1]+o1[1])/2,'rgba(107,93,74,.26)',2);
      c.restore();
    }
    /* the hinge crack that opens at the crown */
    if (open>.12) {
      c.save(); c.globalAlpha=clamp((open-.12)/.5);
      c.strokeStyle=C.red; c.lineWidth=7; c.lineCap='round';
      c.beginPath(); c.moveTo(CX-16,475); c.lineTo(CX-3,502); c.lineTo(CX-11,526); c.lineTo(CX+2,556);
      c.moveTo(CX+16,475); c.lineTo(CX+4,506); c.lineTo(CX+13,532); c.lineTo(CX+1,562);
      c.stroke();
      c.restore();
    }
    c.restore();
  }

  /* ---------- load travels through the stones (cue 3-6) ---------- */
  const la = at(3,.55)*(1-at(7,.5));
  if (la>.01) {
    c.save(); c.globalAlpha=la;
    arrow(c, CX, 356, CX, 426, C.orange, 10, 30);
    for (let i=1;i<N;i+=3) {
      const p0=pt(i*dA, RX-24, RY-24), p1=pt((i+1)*dA, RX-24, RY-24);
      arrow(c, p0[0],p0[1],p1[0],p1[1], C.teal, 7, 18);
      const q0=pt((i+1)*dA, RX-24, RY-24), q1=pt((i+2)*dA, RX-24, RY-24);
      arrow(c, q0[0],q0[1],q1[0],q1[1], C.teal, 7, 18);
    }
    tagPill(c,'الحمل ينتقل بالضغط عبر الحجر', CX, 294, {s:33, bg:C.teal, col:'#fff', a:la});
    c.restore();
  }

  /* ---------- outward thrust and the opening of the arch (cue 7-9) ---------- */
  const thA = at(7,.55)*(1-at(8,.5));
  if (thA>.02) {
    c.save(); c.globalAlpha=thA;
    arrow(c, 372, 786, 214, 786, C.red, 11, 34);
    arrow(c, 1548, 786, 1706, 786, C.red, 11, 34);
    tagPill(c,'دفع إلى الخارج', CX, 616, {s:36, bg:C.red, col:'#fff', a:thA});
    c.restore();
  }
  const colA = at(8,.7)*(1-at(10,.5));
  if (colA>.02) {
    c.save(); c.globalAlpha=colA;
    tagPill(c,'ينفتح القوس وينهار', CX, 716, {s:30, bg:C.ink, col:'#fff', a:colA});
    c.restore();
  }

  /* ---------- not right for every site (cue 9-10) ---------- */
  const limA = win(9,11,.45);
  if (limA>.02) tagPill(c,'ليس مناسبًا لكل موقع', CX, 270, {s:34, bg:C.ink, col:'#fff', a:limA});

  /* ---------- flip the idea: compression -> tension (cue 12-13) ---------- */
  if (cabA>.01) {
    c.save(); c.globalAlpha=cabA;
    const topY=250;
    /* two tower piers in the river + clean pylons above deck */
    for (const x of [470,1450]) {
      fillRR(c, x-46, 646, 92, 304, 6, '#C8B896', C.ink, 5);
      for (let yy=678; yy<930; yy+=40) line(c, x-42, yy, x+42, yy, 'rgba(90,78,62,.28)', 3);
      fillRR(c, x-34, topY, 68, 150, 8, '#4A5360', C.ink, 5);
      fillRR(c, x-42, topY-12, 84, 16, 5, '#20242A', C.ink, 3);
      /* stay cables fan down to the deck, both sides */
      for (const d of [-1,1]) for (let j=1;j<=4;j++) {
        const xx=x+d*j*78;
        if (xx<300||xx>1620) continue;
        line(c, x, topY+22, xx, 452, 'rgba(32,36,42,.65)', 3);
      }
    }
    /* continuous deck spanning from abutment to abutment */
    ribbon(c, 214, 1706, ()=>450, ()=>516, '#D8D0BF', C.ink, 5, 40);
    ribbon(c, 214, 1706, ()=>444, ()=>452, '#3A3F47', null, 0, 40);
    line(c, 230, 483, 1690, 483, 'rgba(255,255,255,.55)', 3);
    /* a load sitting on the deck */
    fillRR(c, CX-72, 392, 144, 58, 10, C.orange, C.ink, 5);
    txt(c,'٣٠ طن', CX, 427, 24, C.ink);
    arrow(c, CX, 328, CX, 384, C.ink, 9, 26);
    arrow(c, 400, 483, 256, 483, C.red, 9, 26);
    arrow(c, 1520, 483, 1664, 483, C.red, 9, 26);
    tagPill(c,'شدّ في الكابلات بدل ضغط في الحجر', CX, 610, {s:29, bg:C.ink, col:'#fff', a:cabA, h:56, w:430});
    tagPill(c,'نقلب الفكرة: شد بدل ضغط', CX, 206, {s:33, bg:C.orange, col:'#fff', a:cabA});
    c.restore();
  }
};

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
  const {q,at,win}=cues(sc,L);riverStage(c,L,685);
  if(L>=q(17)){stayed(c);label(c,'جسر مدعوم بالكوابل المائلة',960,226,{s:31});return;}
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

  /* the main cable must end in a massive anchor */
  const anchA=at(12,.7), anchTag=smooth(clamp((L-q(12)-.35)/.55))*(1-at(14,.3));
  if(anchA>.01){
    c.save(); c.globalAlpha=anchA;
    for(const [tx,ax] of [[440,154],[1480,1766]]){
      const dir=tx<960?-1:1;
      curveQ(c,tx,y,tx+dir*168,420,ax,505,C.ink,9,'round');
      curveQ(c,tx,y,tx+dir*168,420,ax,505,C.orange,4,'round');
      fillRR(c,ax-54,480,108,142,10,'#B9AE9A',C.ink,5);
      for(let yy=508;yy<612;yy+=34)line(c,ax-50,yy,ax+50,yy,rgba('#6B5D4A',.28),3);
      arrow(c,ax,632,ax,702,C.red,8,22);
      label(c,'مرساة',ax,742,{s:28,bg:C.red,col:'#fff'});
    }
    c.restore();
    tagPill(c,'المراسي تنقل الشد إلى الأرض',960,274,{s:32,bg:C.red,col:'#fff',a:anchTag});
  }

  /* cable cross-section card: one solid bar -> thousands of wires */
  const cardA=at(14,.55)*(1-at(17,.45));
  if(cardA>.01){
    c.save(); c.globalAlpha=cardA;
    card(c,690,64,540,330,{r:32,fill:'#FFFFFF',bd:rgba(C.ink,.08)});
    txt(c,'مقطع الكابل',960,104,30,C.ink,{w:800});
    const bundle=at(16,.75);
    if(bundle<.5){
      fillRR(c,760,170,400,62,16,'#9AA3AE',C.ink,5);
      xmark(c,960,201,54,C.red,10);
      txt(c,'قطعة فولاذ واحدة؟',960,270,26,C.muted,{w:700});
      txt(c,'التصنيع والنقل صعبان',960,314,25,C.red,{w:700});
    }else{
      const cx=960, cy=196, R=10;
      for(const [dx,dy] of [[0,0],[-18,0],[18,0],[-9,-16],[9,-16],[-9,16],[9,16],[-27,-16],[-27,16],[27,-16],[27,16],[-36,0],[36,0],[-18,-32],[18,-32],[-18,32],[18,32],[0,-32],[0,32]]){
        c.fillStyle='#AEB6C0';c.beginPath();c.arc(cx+dx,cy+dy,R,0,7);c.fill();
        c.strokeStyle=C.ink;c.lineWidth=2;c.stroke();
      }
      c.strokeStyle=C.orange;c.lineWidth=3;c.setLineDash([8,7]);c.beginPath();c.arc(cx-36,cy,24,0,7);c.stroke();c.setLineDash([]);
      txt(c,'آلاف الأسلاك الرفيعة',960,286,27,C.ink,{w:800});
      txt(c,'كل سلك يحمل جزءاً صغيراً من الحمل',960,326,23,C.muted,{w:700});
    }
    c.restore();
    line(c,744,394,818,470,rgba(C.orange,.7),3,[10,8]);
  }
};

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

DRAW[13]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L);riverStage(c,L);
  const progress=[1,3,5,7,9,11,12].reduce((a,i)=>a+at(i,.8),0)/7;
  const span=progress*.94;
  stayed(c,{span,rise:at(0,1),join:L>=q(16)});

  /* deck segments, highlighted as they alternate from side to side */
  const segA=1-at(16,.55);
  if(segA>.02){
    for(const cx of [625,1295]){
      const x0=cx-335*span, x1=cx+335*span, n=Math.max(1,Math.round((x1-x0)/46));
      for(let i=0;i<n;i++){
        const a=x0+(x1-x0)*i/n, b=x0+(x1-x0)*(i+1)/n;
        const hot=(i>=n-2&&Math.floor((L-q(1))/.7)%2===0);
        c.save(); c.globalAlpha=segA;
        fillRR(c,a+2,498,b-a-4,52,2,hot?'#E7B07A':'#D6CCB9',C.ink,3);
        line(c,a+8,510,b-8,510,rgba(C.ink,.18),2);
        c.restore();
      }
    }
  }

  if(L>=q(14)&&L<q(16)){
    const y=660-160*at(14,1.4);
    deckSide(c,939,981,y,54,0);
    for(const x of [945,975])line(c,x,230,x,y,C.dark,3);
    arrow(c,960,405,960,310,C.teal,7,22);
  }
  if(L>q(17))truck(c,215+740*at(17,2),496,.86,{spin:L*6});
  if(at(19))sun(c,1590,242,72,L,at(19));

  /* top view: both construction fronts moving toward the middle */
  const insA=at(0,.45)*(1-at(17,.5));
  if(insA>.02){
    c.save(); c.globalAlpha=insA; c.translate(-40,0);
    card(c,68,102,566,330,{r:30,fill:'rgba(255,255,255,.97)',bd:rgba(C.ink,.08)});
    txt(c,'منظر من فوق',350,140,28,C.ink,{w:800});
    txt(c,'البناء من الجانبين',350,174,22,C.muted,{w:700});
    const y=256, xL=112, xR=590, cL=284, cR=416, frontL=cL+66*progress, frontR=cR-66*progress;
    /* river band */
    fillRR(c,100,230,480,54,26,'rgba(168,213,226,.55)',null);
    line(c,112,238,590,238,rgba('#2589ad',.45),3);
    line(c,112,278,590,278,rgba('#2589ad',.45),3);
    /* completed deck */
    for(const [a,b] of [[xL,frontL],[frontR,xR]]){
      if(b<=a+.5)continue;
      fillRR(c,a,y-13,b-a,26,3,'#D6CCB9',C.ink,3);
      for(let x=a+16;x<b;x+=20)line(c,x,y-9,x,y+9,rgba(C.ink,.22),2);
    }
    /* towers */
    for(const x of [cL,cR]){fillRR(c,x-7,210,14,92,4,'#4A5360',C.ink,3);fillRR(c,x-16,204,32,9,3,'#3A4350',C.ink,2.5);}
    /* open gap */
    const gap=frontR-frontL;
    if(gap>12){
      fillRR(c,frontL+2,238,gap-4,36,8,'rgba(248,247,243,.8)',null);
      txt(c,'الفجوة',(frontL+frontR)/2,220,20,C.orange,{w:800});
      arrow(c,frontL-20,y+30,(frontL+frontR)/2-8,y+30,C.teal,5,15);
      arrow(c,frontR+20,y+30,(frontL+frontR)/2+8,y+30,C.orange,5,15);
    }else{
      fillRR(c,(frontL+frontR)/2-10,y-13,20,26,3,C.teal,C.ink,3);
      txt(c,'اتصل',(frontL+frontR)/2,220,20,C.teal,{w:800});
    }
    txt(c,'١',frontL-16,y-30,18,C.teal,{w:800});
    txt(c,'٢',frontR+16,y-30,18,C.orange,{w:800});
    txt(c,'الضفة',112,318,18,C.muted,{w:700});
    txt(c,'الضفة',590,318,18,C.muted,{w:700});
    c.restore();
  }

  const altA=at(3,.5)*(1-at(12,.45));
  if(altA>.02) tagPill(c,'نركّب قطعة من كل جانب بالتناوب',960,238,{s:30,bg:C.orange,col:'#fff',a:altA});
};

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

DRAW[15]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L);
  const tacA=at(5,.65)*(1-at(7,.5));

  if(L<q(5)){
    drawWindDeck(c,L,q,at,win);
  }else if(tacA>.02){
    drawTacoma(c,L,q,at,tacA);
  }
  if(L>=q(7)&&L<q(11)){
    drawAeroFix(c,L,q,at,win);
  }
  if(L>=q(11)){
    const a=at(11,.6);
    c.save(); c.globalAlpha=a;
    drawAeroFix(c,L,q,at,win,.6,true);
    /* aircraft-like design */
    const px=1400, py=300;
    c.save(); c.translate(px,py); c.rotate(-.08);
    /* clean side-view light aircraft */
    poly(c,[[-170,-8],[-150,-30],[80,-30],[150,-16],[172,0],[150,16],[80,30],[-150,30],[-170,8]],'#DCE3E8',C.ink,4.5);
    poly(c,[[70,-24],[110,-24],[128,-8],[70,-8]],'#A8E6EA',C.ink,3);
    /* swept main wing seen behind the fuselage */
    poly(c,[[30,0],[-40,-62],[-78,-62],[-18,0]],'#C7D0D7',C.ink,4);
    /* tail fin + stabilizer */
    poly(c,[[-138,-10],[-150,-66],[-172,-66],[-164,-10]],'#C7D0D7',C.ink,4);
    poly(c,[[-160,0],[-190,18],[-160,8]],'#C7D0D7',C.ink,3.5);
    /* engine nacelle under the wing */
    fillRR(c,-8,18,62,18,9,'#B7C2CC',C.ink,3.5);
    line(c,30,-2,105,-2,C.orange,4);
    c.restore();
    label(c,'تصميم هوائي مدروس',960,150,{s:34});
    c.restore();
    if (a > .01) {
      c.save(); c.globalAlpha = a;
      card(c, 1662, 54, 208, 300, { r: 30, fill: 'rgba(255,255,255,.97)', bd: rgba(C.ink, .08) });
      clockFace(c, 1766, 172, 72, L, 1);
      txt(c, 'الوقت', 1766, 302, 26, C.ink, { w: 800 });
      c.restore();
    }
  }
  if(L>=q(12)){
    const a=at(12,.7);
    c.save(); c.globalAlpha=a;
    tagPill(c,'العدو الأخير',960,780,{s:38,bg:C.ink,col:'#fff',a});
    c.restore();
  }
};

function drawWindDeck(c,L,q,at,win){
  const strength=(.18+.82*at(2,3))*(1-.92*at(7,2));
  for(let i=0;i<9;i++){
    const y=234+i*59;
    for(let j=0;j<4;j++){
      const x=((L*370+520*j+43*i)%2100)-180;
      const dy=(i<4?-1:1)*120*Math.exp(-(((x-910)/400)**2));
      arrow(c,x,y+dy,x+132,y+dy+Math.sin(L*3+i)*13,'#77bbd3',5,16);
    }
  }
  c.save(); c.translate(960,460+Math.cos(5*L)*45*strength); c.rotate(Math.sin(5*L)*.32*strength);
  const taper=at(7)*134;
  ribbon(c,-460,460,()=>-53,x=>60-100*clamp((Math.abs(x)-460+taper)/Math.max(1,taper)),C.steel,C.ink,6,60);
  line(c,-450,-50,450,-50,C.ink,16);
  for(let x=-300;x<300;x+=100){line(c,x,-42,x+50,45,C.concrete,8);line(c,x+50,45,x+100,-42,C.concrete,8);}
  c.restore();
  label(c,'اهتزاز التوائي',960,167,{s:32});
}

function drawTacoma(c,L,q,at,a){
  riverStage(c,L,760);
  const t=L-q(5);
  const amp=22*eIO(seg(L,q(5)+.35,q(6)+.4));
  const phase=Math.sin(t*6.2);
  const base=486;
  const deckY=x=>base+amp*Math.sin((x-960)/180+t*7)*.55+amp*.45*phase*((x-960)/700);
  const cableY=x=>{
    const u=Math.abs(x-960)/700;
    return 250+230*u*u;
  };
  const fail=eIO(seg(L,q(5)+.8,q(5)+2.4));
  /* cable + hangers */
  for(const [x0,x1] of [[260,520],[520,1400],[1400,1660]]){
    const y0=cableY(x0),y1=cableY(x1);
    if(x0===520&&x1===1400){curveQ(c,x0,y0,960,470,x1,y1,C.ink,10);curveQ(c,x0,y0,960,470,x1,y1,C.orange,4);}
    else{line(c,x0,470,x1,y1,C.ink,9);line(c,x0,470,x1,y1,C.orange,3);}
  }
  if(fail<.4)for(let x=320;x<1640;x+=52)line(c,x,cableY(x),x,deckY(x),C.ink,2.6);
  for(const x of [520,1400])pylon(c,x,760,250,52,{col:'#4A5360'});
  /* deck halves, twisting then falling */
  for(const [x0,x1,piv,dir] of [[260,960,520,-1],[960,1660,1400,1]]){
    c.save();
    if(fail>.01){c.translate(0,220*fail);c.translate(piv,base);c.rotate(dir*.62*fail);c.translate(-piv,-base);}
    ribbon(c,x0,x1,deckY,x=>deckY(x)+44,'#D6CCB9',C.ink,5,48);
    ribbon(c,x0,x1,x=>deckY(x)-5,x=>deckY(x)+1,'#3A3F47',null,0,48);
    c.restore();
  }
  if(fail>.01){
    xmark(c,960,base+18,54,C.red,10);
    for(let i=0;i<5;i++){c.strokeStyle=rgba('#FFFFFF',.85-fail*.1);c.lineWidth=5;c.beginPath();c.arc(960+((i%2)?1:-1)*(120+i*45),760,22+i*13,Math.PI,Math.PI*2);c.stroke();}
  }
  label(c,'تاكوما ناروز',960,180,{s:40,bg:C.red,col:'#fff'});

  /* location map */
  c.save(); c.globalAlpha=a;
  card(c,66,84,500,300,{r:30,fill:'rgba(255,255,255,.97)',bd:rgba(C.ink,.08)});
  txt(c,'أين حدث؟',316,120,26,C.ink,{w:800});
  fillRR(c,96,148,440,190,22,'#EDF3F4',null);
  poly(c,[[132,196],[238,190],[282,204],[336,198],[368,224],[340,258],[292,268],[264,294],[222,300],[190,276],[154,264],[132,236]],'#D5E0E2','#9DB0B4',3);
  fillRR(c,176,198,14,14,7,C.red,null);
  line(c,183,212,183,254,C.red,3);
  txt(c,'واشنطن',222,218,20,'#8C2B1E',{w:800,align:'left'});
  txt(c,'الولايات المتحدة',316,320,19,C.muted,{w:700});
  txt(c,'١٩٤٠',452,168,24,C.red,{w:800});
  c.restore();
  tagPill(c,'انهار بسبب الرياح',960,252,{s:30,bg:C.ink,col:'#fff',a:at(5,.5)});
}

function drawAeroFix(c,L,q,at,win,alpha=1,hold=false){
  const a=alpha*at(7,.55)*(hold?1:(1-at(11,.4)));
  if(a<=.01)return;
  c.save(); c.globalAlpha=a;
  card(c,430,300,1060,340,{r:34,fill:'rgba(255,255,255,.96)',bd:rgba(C.ink,.08)});
  const y=456;
  ribbon(c,540,1380,()=>y,()=>y+74,'#D7DEE4',C.ink,5,40);
  ribbon(c,540,1380,()=>y-6,()=>y+2,'#3A3F47',null,0,40);
  /* tapered fairings */
  poly(c,[[540,y],[470,y+34],[540,y+74]],'#B9C3CB',C.ink,4);
  poly(c,[[1380,y],[1450,y+34],[1380,y+74]],'#B9C3CB',C.ink,4);
  if(!hold && at(8)>.01){
    for(let x=620;x<1320;x+=90){line(c,x,y+8,x+45,y+66,C.orange,5);line(c,x+45,y+66,x+90,y+8,C.orange,5);}
    label(c,'زيادة الصلابة الالتوائية',960,684,{s:28,a:at(8,.5)});
  }
  if(!hold && at(9)>.01){
    c.save();c.strokeStyle=rgba(C.teal,.8);c.lineWidth=4;c.setLineDash([12,9]);c.strokeRect(470,360,1000,220);c.restore();
    for(let i=0;i<7;i++){const yy=390+i*27;curveQ(c,480,yy,700,yy-10,920,yy,C.teal,3);}
    label(c,'اختبار في نفق الرياح',960,706,{s:28,a:at(9,.5)});
  }
  if(!hold && at(10)>.01){
    for(const x of [640,1280]){fillRR(c,x-18,y+82,36,58,10,C.orange,C.ink,4);line(c,x,y+74,x,y+102,C.ink,7);}
    label(c,'مخمّدات',960,642,{s:28,a:at(10,.5)});
  }
  for(let i=0;i<10;i++){const yy=350+i*32;arrow(c,320,yy,430,yy+8,'#77bbd3',4,14);}
  label(c,'حواف انسيابية توجّه الهواء',960,338,{s:30,bg:C.teal,col:'#fff',a:at(7,.4)});
  c.restore();
}

DRAW[16]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L);
  if(L<q(8)){
    const bend=(.8*at(1)-1.4*at(3)+1.4*at(4)+at(5)*Math.sin(10*L)*.58)*(1-at(6));
    for(const d of [-1,1]){
      c.save();c.translate(960+d*60*at(6),460+100*at(6));c.rotate(d*bend);
      line(c,0,0,d*315,0,C.dark,30);line(c,0,-5,d*315,-5,C.line,9);c.restore();
    }
    if(at(6))xmark(c,960,490,60,C.red,10);
    label(c,'التعب المعدني',960,218,{s:36});return;
  }

  /* the beam, its stiffeners and a truck that keeps loading it */
  beamI(c,220,1700,440,184);
  /* bearings and piers so the girder sits on something */
  for(const x of [262,1658]){
    fillRR(c, x-54, 620, 108, 34, 5, '#3F4854', C.ink, 4);
    fillRR(c, x-70, 652, 140, 58, 4, C.concrete, C.ink, 4);
    for(let yy=670; yy<706; yy+=20) line(c, x-66, yy, x+66, yy, rgba('#6B5D4A',.22), 2);
  }
  line(c, 120, 710, 1800, 710, rgba(C.ink,.10), 3);
  for(const x of [700,960,1220]){
    fillRR(c,x-9,458,18,150,3,'#5E6876',C.ink,3);
    for(const yy of [472,598]){c.fillStyle='#2F3742';c.beginPath();c.arc(x,yy,5,0,7);c.fill();}
  }
  for(let x=260;x<1700;x+=46){c.fillStyle='rgba(32,36,42,.35)';c.beginPath();c.arc(x,466,3,0,7);c.fill();c.beginPath();c.arc(x,600,3,0,7);c.fill();}
  line(c,220,437,1700,437,'#3A3F47',9);
  truck(c,350+(L*150)%1260,440,1.12,{spin:L*9,a:1-at(17,.4)});
  glow(c,960,520,150,C.red,.16*at(8,.6)*(1-at(13,.6)));

  /* cyclic loading */
  const cycA=at(8,.5)*(1-at(11,.4));
  if(cycA>.01){
    c.save();c.globalAlpha=cycA;
    arrow(c,1110,350,1110,430,C.orange,8,24);
    arrow(c,1180,430,1180,350,C.orange,8,24);
    txt(c,'ملايين المركبات',1145,322,24,C.muted,{w:800});
    c.restore();
  }

  /* micro-cracks at the detail */
  const crackA=at(9,.8)*(1-at(14,.6));
  if(crackA>.01){
    c.save();c.translate(960,520);c.globalAlpha=crackA;
    c.strokeStyle=C.red;c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
    const cracks=[[[0,0],[-22,-14],[-38,-42],[-55,-36]],[[0,0],[-18,18],[-30,48],[-12,64]],[[0,0],[22,20],[40,10],[32,-24]],[[22,20],[56,34]],[[-22,-14],[-12,-34]]];
    for(const pts of cracks){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();}
    c.restore();
  }

  /* corrosion from water and salt: flat rust stain eating the steel face */
  const corA=win(11,14,.5);
  if(corA>.01){
    c.save();c.globalAlpha=corA;
    /* lighter rust halo */
    c.fillStyle='rgba(166,90,50,.30)';
    c.beginPath();c.ellipse(952,542,74,58,-.18,0,7);c.fill();
    /* irregular eaten patch */
    c.beginPath();
    c.moveTo(892,520);c.bezierCurveTo(906,494,944,486,972,498);
    c.bezierCurveTo(1002,490,1022,514,1014,544);
    c.bezierCurveTo(1020,574,996,594,970,590);
    c.bezierCurveTo(946,604,916,590,910,568);
    c.bezierCurveTo(888,556,882,534,892,520);c.closePath();
    c.fillStyle='#9C5733';c.fill();c.strokeStyle='rgba(74,40,26,.55)';c.lineWidth=2.5;c.stroke();
    /* dark pitted core */
    c.fillStyle='rgba(74,40,26,.55)';
    c.beginPath();c.ellipse(956,544,34,26,.2,0,7);c.fill();
    for(let i=0;i<11;i++){c.fillStyle='rgba(60,32,20,'+(.3+rnd(i)*.4)+')';c.beginPath();c.arc(918+rnd(i)*72,514+rnd(i+3)*58,2.5+rnd(i+4)*4,0,7);c.fill();}
    /* flaking edges */
    for(let i=0;i<5;i++){const x=900+i*26;line(c,x,590+rnd(i)*8,x+8,606+rnd(i)*10,'#A65A32',3);}
    /* rust streaks running down the web */
    for(const x of [918,942,968,992]){line(c,x,588,x+2,640,'rgba(140,72,40,.45)',4);}
    /* water and salt reaching the steel */
    for(let i=0;i<4;i++){const x=820+i*70;line(c,x,430,x,478,'#2589ad',4);fillRR(c,x-4,470,8,12,4,'#2589ad');}
    tagPill(c,'ماء وأملاح ← تآكل',960,700,{s:28,bg:C.red,col:'#fff',a:corA});
    c.save();c.globalAlpha=corA;
    tagPill(c,'منطقة حساسة',1152,556,{s:26,bg:C.red,col:'#fff',h:50,w:210});
    line(c,1082,556,1016,544,rgba(C.red,.8),3.5,[8,7]);
    arrow(c,1022,545,1008,542,C.red,4,10);
    c.restore();
    c.restore();
  }

  /* magnified detail card */
  const coatA=win(12,15,.5);
  const detA=at(9,.5)*(1-at(14,.5));
  if(detA>.01){
    c.save();c.globalAlpha=detA;
    card(c,78,88,520,310,{r:30,fill:'rgba(255,255,255,.97)',bd:rgba(C.ink,.08)});
    txt(c,L<q(11)?'داخل الوصلة':'تآكل الوصلة',338,124,26,C.ink,{w:800});
    fillRR(c,118,158,440,180,12,'#7C8794',C.ink,4);
    for(const [bx,by] of [[150,190],[526,190],[150,306],[526,306]]){c.fillStyle='#2F3742';c.beginPath();c.arc(bx,by,8,0,7);c.fill();}
    c.save();c.translate(340,248);c.strokeStyle=C.red;c.lineWidth=4;c.lineCap='round';
    const cr=[[[0,0],[-30,-20],[-48,-52]],[[0,0],[-18,26],[-34,58]],[[0,0],[30,16],[52,40]],[[30,16],[64,22]]];
    for(const pts of cr){c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();}
    c.restore();
    if(corA>.2){
      c.fillStyle='rgba(166,90,50,.26)';c.beginPath();c.ellipse(450,252,52,40,.2,0,7);c.fill();
      c.beginPath();c.moveTo(416,232);c.bezierCurveTo(430,214,462,212,476,226);c.bezierCurveTo(496,232,500,258,488,276);c.bezierCurveTo(478,294,446,292,432,280);c.bezierCurveTo(412,270,406,246,416,232);c.closePath();c.fillStyle='#9C5733';c.fill();
      c.fillStyle='rgba(74,40,26,.5)';c.beginPath();c.ellipse(452,252,22,17,.2,0,7);c.fill();
    }
    if(coatA>.2)line(c,122,170,554,170,C.teal,10);
    line(c,560,330,900,490,rgba(C.orange,.75),3,[10,8]);
    c.restore();
  }

  /* protective coating and drainage */
  if(coatA>.01){
    c.save();c.globalAlpha=coatA;
    line(c,230,435,1690,435,C.teal,12);
    line(c,230,429,1690,429,'rgba(255,255,255,.45)',3);
    label(c,'طبقة حماية',1280,396,{s:28,bg:C.teal,col:'#fff',a:coatA});
    fillRR(c,1470,416,190,16,8,C.steel,C.ink,3);
    fillRR(c,1650,430,18,238,7,C.steel,C.ink,3);
    for(let i=0;i<3;i++){const x=1510+i*50;arrow(c,x,400,x,428,'#2589ad',5,15);}
    label(c,'تصريف المياه',1585,720,{s:26,bg:'#FFFFFF',a:coatA});
    c.restore();
  }

  /* inspection, sensors and a replaceable part */
  const inspA=win(14,18,.5);
  if(inspA>.01){
    c.save();c.globalAlpha=inspA;
    for(const x of [700,960,1220]){
      fillRR(c,x-24,620,48,18,8,C.orange,C.ink,3);
      c.strokeStyle=rgba(C.teal,.55);c.lineWidth=3;
      for(let r=20;r<=58;r+=19){c.beginPath();c.arc(x,629,r,Math.PI*1.12,Math.PI*1.88);c.stroke();}
    }
    const mx=500+860*seg(L,q(14),q(16));
    c.save();c.translate(mx,500);c.strokeStyle=C.orange;c.lineWidth=8;c.beginPath();c.arc(0,0,82,0,7);c.stroke();line(c,58,58,120,120,C.ink,18);c.restore();
    label(c,'فحص دوري وحساسات',960,720,{s:28,bg:C.teal,col:'#fff',a:inspA});
    tagPill(c,'نقاط حساسة',960,560,{s:26,bg:C.red,col:'#fff',a:inspA,h:50,w:210});
    line(c,960,582,960,614,rgba(C.red,.8),3.5,[8,7]);
    arrow(c,960,618,960,632,C.red,4,10);
    c.restore();
  }
  const repA=win(16,19,.5);
  if(repA>.01){
    c.save();c.globalAlpha=repA;
    fillRR(c,420,620,190,72,8,'#B9AE9A',C.ink,4);
    fillRR(c,440+60*at(16,.8),632,86,28,8,C.orange,C.ink,4);
    arrow(c,560,690,680,690,C.teal,7,22);
    label(c,'قطعة قابلة للاستبدال',560,742,{s:27,bg:C.teal,col:'#fff',a:repA});
    c.restore();
  }

  /* life-cycle timeline */
  const lifeA=at(17,.5);
  if(lifeA>.01){
    c.save();c.globalAlpha=lifeA;
    card(c,340,170,1240,190,{r:30,fill:'rgba(255,255,255,.96)',bd:rgba(C.ink,.08)});
    txt(c,'رحلة الجسر لا تنتهي عند الافتتاح',960,206,28,C.ink,{w:800});
    line(c,420,278,1500,278,C.ink,5);
    for(let i=0;i<6;i++){const x=420+i*216;line(c,x,266,x,290,C.ink,4);txt(c,ar(i*10),x,314,20,C.muted,{w:700});}
    tagPill(c,'فحص وصيانة كل عدة سنوات',960,392,{s:25,bg:C.teal,col:'#fff',a:lifeA});
    c.restore();
  }

  const finA=at(19,.6);
  if(finA>.01) tagPill(c,'الاختبار الأخير',960,118,{s:32,bg:C.orange,col:'#fff',a:finA});

  if(L<q(17)) label(c,L<q(12)?'شقوق متنامية':L<q(14)?'طبقة حماية':'الفحص الدوري',960,182,{s:35});
};

DRAW[17]=(c,L,S,sc)=>{
  const {at,q,win}=cues(sc,L);riverStage(c,L);
  /* riverbed: the foundations have to sit on something solid */
  const bedG=c.createLinearGradient(0,753,0,1080);
  bedG.addColorStop(0,'#D3BF9E');bedG.addColorStop(.30,'#E4D9C7');bedG.addColorStop(1,'#F2EDE3');
  c.save();c.fillStyle=bedG;c.fillRect(250,753,1420,340);c.restore();
  line(c,250,753,1670,753,C.ink,4);
  for(let i=0;i<24;i++){const gx=276+i*58;line(c,gx,762,gx+22,788,rgba('#6B5D4A',.22),3);}
  const x=200+746*seg(L,q(1),q(3))+790*seg(L,q(10),q(13));
  const sag=14*win(3,13,1.2),u=clamp((x-288)/1344);
  stayed(c,{sag,stress:.8*win(5,10)});
  const truckA=(1-smooth(clamp((L-(q(3)-.5))/.7)))+smooth(clamp((L-(q(10)-.4))/.5));
  truck(c,x,496+4*u*(1-u)*sag,.84,{spin:x/25,a:clamp(truckA)});
  if(L<q(2))label(c,'٣٠ طن',x,332,{s:28});

  const tower=x<960?625:1295;
  const step=L<q(2)?0:L<q(3)?1:L<q(4)?2:L<q(5)?3:L<q(6)?4:L<q(7)?5:L<q(8)?6:7;
  const steps=['الإطارات','الطريق','البلاطة','العوارض','الكابلات','الأبراج','الأساسات','الأرض'];
  const bw=126,gp=6,total=steps.length*bw+(steps.length-1)*gp,start=960-total/2;
  for(let i=0;i<steps.length;i++){
    const bx=start+(steps.length-1-i)*(bw+gp),on=i===step&&L<q(8);
    c.save();c.globalAlpha=on?1:.55;
    fillRR(c,bx,92,bw,42,21,on?C.orange:'rgba(255,255,255,.9)',C.ink,2.5);
    txt(c,steps[i],bx+bw/2,113,18,on?'#fff':C.ink,{w:800});
    c.restore();
  }

  if(step===0){
    arrow(c,x-42,496,x-42,540,C.orange,8,20);arrow(c,x+42,496,x+42,540,C.orange,8,20);
  }else if(step===1){
    arrow(c,x-120,486,x+120,486,C.orange,7,20);
  }else if(step===2){
    arrow(c,x-46,506,x-46,548,C.teal,7,18);arrow(c,x+46,506,x+46,548,C.teal,7,18);
  }else if(step===3){
    arrow(c,960,556,700,556,C.teal,7,22);arrow(c,960,556,1220,556,C.teal,7,22);
  }else if(step===4){
    arrow(c,960,500,625,220,C.teal,6,20,[10,8]);
    arrow(c,960,500,1295,220,C.teal,6,20,[10,8]);
  }else if(step===5){
    for(const t of [625,1295])arrow(c,t,220,t,700,C.orange,7,22);
  }else if(step===6){
    for(const t of [625,1295])arrow(c,t,648,t,738,C.red,8,22);
  }else if(step===7){
    for(const t of [625,1295])for(const dx of [-30,0,30]){
      line(c,t+dx,760,t+dx,890,C.red,7);
      arrow(c,t+dx,846,t+dx,886,C.red,7,20);
    }
  }

  /* steel fibres: compression above, tension below */
  const expA=win(8,10,.5);
  if(expA>.01){
    c.save();c.globalAlpha=expA;
    ribbon(c,320,1600,()=>506,()=>518,'rgba(237,49,49,.8)',null,0,40);
    ribbon(c,320,1600,()=>534,()=>546,'rgba(15,118,110,.85)',null,0,40);
    line(c,404,596,470,522,rgba(C.red,.55),2.5,[8,7]);
    line(c,1516,596,1450,540,rgba(C.teal,.55),2.5,[8,7]);
    label(c,'ينضغط',404,610,{s:24,bg:C.red,col:'#fff'});
    label(c,'يتمدد',1516,610,{s:24,bg:C.teal,col:'#fff'});
    c.restore();
  }
  const defA=win(10,12,.5);
  if(defA>.01){
    c.save();c.globalAlpha=defA;
    line(c,300,500,1620,500,rgba(C.ink,.45),3,[14,10]);
    label(c,'انحناء صغير',960,468,{s:26,bg:'#FFFFFF'});
    c.restore();
  }
  if(at(13)){badge(c,960,310,56,true,at(13));label(c,'نجح الاختبار!',960,411,{s:32});}
};

DRAW[18]=(c,L,S,sc)=>{
  const {at,q}=cues(sc,L), vanish=at(3,.8),wings=at(4,1),flight=at(6,3);
  riverStage(c,L);if(vanish<1){c.save();c.translate(0,660*vanish);stayed(c);c.restore();}
  if(L<q(8)){
    c.save();c.translate(1750-790*at(1,2)-1190*flight,0);c.scale(-1,1);
    truck(c,0,495+109*vanish-170*wings-200*flight,1+.55*wings,{wings,prop:at(5)*L*35,spin:L*3,shadow:!vanish,rot:-.14*flight});
    c.restore();
    txt(c,'؟',960,278,112,C.orange,{a:1-wings});
  }else{
    const end=at(14);
    txt(c,L<q(10)?'شكراً للمشاهدة':L<q(12)?'الركيزة':L<q(15)?'مهدي':'من الصفر',960,300,124,C.ink,{w:900});
    fillRR(c,748,422,424,12,6,C.orange);
    sheet(c,960,566,350,178,-.08*end,{});
  }
};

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

window.bridgeFilm={renderTo,scenes};})();