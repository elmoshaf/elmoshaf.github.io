/* ============================================================
   أدوات — متعقب الصلوات · التسبيح · التقويم · الأسماء · الصيام · الشهادة
   ============================================================ */
(function () {
  'use strict';
  var NAMES = [{"n": "الرَّحْمن", "m": "كثير الرحمة وهو اسم مقصور على الله عز وجل ولا يجوز أن يقال رحمن لغير الله، وذلك لأن رحمته وسعت كل شيء وهو أرحم الراحمين."}, {"n": "الرَّحِيم", "m": "هو المنعم أبدا، المتفضل دوما، فرحمته لا تنتهي."}, {"n": "المَلِك", "m": "هو الله، ملك الملوك، له الملك، وهو مالك يوم الدين، ومليك الخلق فهو المالك المطلق."}, {"n": "الْقُدُّوس", "m": "هو الطاهر المنزه عن العيوب والنقائص وعن كل ما تحيط به العقول."}, {"n": "السَّلَام", "m": "هو ناشر السلام بين الأنام وهو الذي سلمت ذاته من النقص والعيب والفناء."}, {"n": "المُؤْمِن", "m": "هو الذي سلم أولياءه من عذابه، والذي يصدق عباده ما وعدهم."}, {"n": "الْمُهَيْمِن", "m": "هو الرقيب الحافظ لكل شيء، القائم على خلقه بأعمالهم، وأرزاقهم وآجالهم، والمطلع على خفايا الأمور وخبايا الصدور."}, {"n": "الْعَزِيز", "m": "هو المنفرد بالعزة، الظاهر الذي لا يقهر، القوي الممتنع فلا يغلبه شيء وهو غالب كل شيء."}, {"n": "الْجَبَّار", "m": "هو الذي تنفذ مشيئته، ولا يخرج أحد عن تقديره، وهو القاهر لخلقه على ما أراد."}, {"n": "الْمُتَكَبِّر", "m": "هو المتعالي عن صفات الخلق المنفرد بالعظمة والكبرياء."}, {"n": "الْخَالِق", "m": "هوالفاطرالمبدع لكل شيء، والمقدر له والموجد للأشياء من العدم، فهو خالق كل صانع وصنعته."}, {"n": "الْبَارِئ", "m": "هو الذي خلق الخلق بقدرته لا عن مثال سابق، القادر على إبراز ما قدره إلى الوجود."}, {"n": "الْمُصَوِّر", "m": "هو الذي صور جميع الموجودات، ورتبها فأعطى كل شيء منها صورة خاصة، وهيئة منفردة، يتميز بها على اختلافها وكثرتها."}, {"n": "اَلْغَفَّار", "m": "هو وحده الذي يغفر الذنوب ويستر العيوب في الدنيا والآخرة."}, {"n": "الْقَهَّار", "m": "هو الغالب الذي قهر خلقه بسلطانه وقدرته، وخضعت له الرقاب وذلت له الجبابرة، وصرف خلقه على ما أراد طوعا وكرها، وعنت الوجوه له."}, {"n": "الْوَهَّاب", "m": "هو المنعم على العباد، الذي يهب بغير عوض ويعطي الحاجة بغير سؤال، كثير النعم، دائم العطاء."}, {"n": "الرَّزَّاق", "m": "هو الذي خلق الأرزاق وأعطى كل الخلائق أرزاقها، ويمد كل كائن لما يحتاجه، ويحفظ عليه حياته ويصلحه."}, {"n": "الْفَتَّاح", "m": "هو الذي يفتح مغلق الأمور، ويسهل العسير، وبيده مفاتيح السماوات والأرض."}, {"n": "الْعَلِيم", "m": "هو الذي يعلم تفاصيل الأمور، ودقائق الأشياء وخفايا الضمائر، والنفوس، لا يعزب عنه مثقال ذرة، فعلمه يحيط بجميع الأشياء."}, {"n": "الْقَابِض", "m": "هو الذي يقبض الرزق عمّن يشاء من خلقه بعدله وحكمته"}, {"n": "الْبَاسِط", "m": "هو الذي يبسط الرزق ويوسّعه لمن يشاء من عباده بجوده ورحمته"}, {"n": "الْخَافِض", "m": "هو الذي يخفض كل من طغى وتجبّر وخرج عن شريعته"}, {"n": "الرَّافِع", "m": "هو الذي يرفع عباده المؤمنين بالطاعات ويرفع السماوات السبع"}, {"n": "الْمُعِزّ", "m": "هو الذي يهب القوة والغلبة لمن يشاء فيعزّه"}, {"n": "الْمُذِلّ", "m": "هو الذي ينزع القوة عمّن يشاء فيذلّه بعدله"}, {"n": "السَّمِيعُ", "m": "ومعناه سمعه لجميع الأصوات الظاهرة والباطنة الخفية والجلية"}, {"n": "الْبَصِير", "m": "هو الذي يرى الأشياء كلها ظاهرها وباطنها وهو المحيط بكل شيء علماً."}, {"n": "الْحَكَم", "m": "هو الذي يفصل بين مخلوقاته بما شاء ويفصل بين الحق والباطل لا راد لقضائه ولا معقب لحكمه."}, {"n": "العدل", "m": "هو الذي حرم الظلم على نفسه، وجعله على عباده محرما، فهو المنزه عن الظلم والجور في أحكامه وأفعاله الذي يعطي كل ذي حق حقه."}, {"n": "اللَّطِيفُ", "m": "هو البر الرفيق بعباده، يرزق وييسر ويحسن إليهم، ويرفق بهم ويتفضل عليهم."}, {"n": "الْخَبِيرُ", "m": "هو العليم بدقائق الأمور، لا تخفى عليه خافية، ولا يغيب عن علمه شيء فهو العالم بما كان ويكون."}, {"n": "الْحَلِيمُ", "m": "هو الصبور الذي يمهل ولا يهمل، ويستر الذنوب، ويؤخر العقوبة، فيرزق العاصي كما يرزق المطيع."}, {"n": "الْعَظِيمُ", "m": "هو العظيم في كل شيء"}, {"n": "الْغَفُورُ", "m": "هو الساتر لذنوب عباده المتجاوز عن خطاياهم وذنوبهم"}, {"n": "الشَّكُورُ", "m": "هو الذي يزكو عنده القليل من أعمال العباد، فيتقبلها ويضاعف أجرها."}, {"n": "الْعَلِيُّ", "m": "هو الرفيع القدر فلا يحيط به وصف الواصفين المتعالي عن الأنداد والأضداد، فكل معاني العلو ثابتة له ذاتا وقهرا وشأنا."}, {"n": "الْكَبِيرُ", "m": "هو العظيم الجليل ذو الكبرياء في صفاته وأفعاله فلا يحتاج إلى شيء ولا يعجزه شيء (ليس كمثله شيء)."}, {"n": "الْحَفِيظُ", "m": "هو الذي لا يعزب عن حفظه شيء ولو كمثقال الذر فحفظه لا يتبدل ولا يزول ولا يعتريه التبديل."}, {"n": "المُقِيت", "m": "هو المتكفل بإيصال أقوات الخلق إليهم وهو الحفيظ والمقتدر والقدير والمقدر."}, {"n": "الْحَسِيبُ", "m": "هو الكافي الذي منه كفاية العباد وهو الذي عليه الاعتماد يكفي العباد بفضله."}, {"n": "الجليل", "m": "هو العظيم المطلق المتصف بجميع صفات الكمال والمنعوت بكمالها المنزه عن كل نقص."}, {"n": "الْكَرِيمُ", "m": "هو الكثير الخير الجواد المعطي الذي لا ينفد عطاؤه وهو الكريم المطلق الجامع لأنواع الخير والشرف والفضائل المحمود بفعاله."}, {"n": "الرَّقِيبُ", "m": "هو الرقيب الذي يراقب أحوال العباد ويعلم أقوالهم ويحصي أعمالهم وهو الحافظ الذي لا يغيب عنه شيء."}, {"n": "الْمُجِيبُ", "m": "هو الذي يجيب دعاء من دعاه، وسؤال من سأله، ويقابله بالعطاء والقبول، ولا يُسأل أحد سواه."}, {"n": "الْوَاسِعُ", "m": "هو الذي وسع رزقه جميع خلقه، وسعت رحمته كل شيء المحيط بكل شيء."}, {"n": "اَلْحَكِيمُ", "m": "هو المحق في تدبيره اللطيف في تقديره الخبير بحقائق الأمور العليم بحكمه المقدور فجميع خلقه وقضاه خير وحكمة وعدل."}, {"n": "الْوَدُودُ", "m": "هو المحب لعباده، والمحبوب في قلوب أوليائه."}, {"n": "الْمَجِيدُ", "m": "هو الله تمجَّد بفعاله"}, {"n": "الباعث", "m": "هو باعث الخلق يوم القيامة، وباعث رسله إلى العباد، وباعث المعونة إلى العبد."}, {"n": "الشَّهِيدُ", "m": "هو الحاضر الذي لا يغيب عنه شيء، فهو المطلع على كل شيء مشاهد له عليم بتفاصيله."}, {"n": "الْحَقُّ", "m": "هو الذي يحق الحق بكلماته ويؤيد أولياءه فهو المستحق للعبادة."}, {"n": "الْوَكِيلُ", "m": "هو الكفيل بالخلق القائم بأمورهم فمن توكل عليه تولاه وكفاه، ومن استغنى به أغناه وأرضاه."}, {"n": "الْقَوِيّ", "m": "هو صاحب القدرة التامة البالغة الكمال غالب لا يُغلب فقوته فوق كل قوة"}, {"n": "الْمَتِينُ", "m": "هو الشديد الذي لا يحتاج في إمضاء حكمه إلى جند أو مدد ولا إلى معين، فهو المتناهي في القوة، التي لا تلحق أفعاله مشقة، ولا يمسه…"}, {"n": "الْوَلِيُّ", "m": "هو المحب الناصر لمن أطاعه، ينصر أولياءه، ويقهر أعداءه، والمتولي أمور الخلائق ويحفظهم."}, {"n": "الْحَمِيدُ", "m": "هو المستحق للحمد والثناء له منتهى الحمد وأطيبه على ذاته وصفاته وعلى نعمه التي لا تحصى."}, {"n": "الْمُحصِي", "m": "هو الذي أحصى كل شيء بعلمه، فلا يفوته منها دقيق ولا جليل."}, {"n": "المبدئ", "m": "هو الذي أنشأ الأشياء، واخترعها ابتداء من غير سابق مثال."}, {"n": "المعيد", "m": "هو الذي يعيد الخلق بعد الحياة إلى الممات في الدنيا، وبعد الممات إلى الحياة يوم القيامة."}, {"n": "المُحيي", "m": "هو خالق الحياة ومعطيها لمن شاء، يحيي الخلق من العدم ثم يحييهم بعد الموت."}, {"n": "المميت", "m": "هو مقدر الموت على كل من أماته ولا مميت سواه، قهر عباده بالموت متى شاء وكيف شاء."}, {"n": "الْحَيُّ", "m": "هو المتصف بالحياة الأبدية التي لا بداية لها ولا نهاية فهو الباقي أزلا وأبدا وهو الحي الذي لا يموت."}, {"n": "الْقَيُّومُ", "m": "هو القائم بنفسه، الغني عن غيره، وهو القائم بتدبير أمر خلقه في إنشائهم ورزقهم."}, {"n": "الواجد", "m": "هو الذي لا يعوزه شيء ولا يعجزه شيء يجد كل ما يطلبه، ويدرك كل ما يريده."}, {"n": "الماجد", "m": "هو الذي له الكمال المتناهي والعز الباهي، له العز في الأوصاف والأفعال الذي يعامل العباد بالجود والرحمة."}, {"n": "الْوَاحِدُ", "m": "هو الفرد المتفرد في ذاته وصفاته وأفعاله، واحد في ملكه لا ينازعه أحد، لا شريك له سبحانه."}, {"n": "الصَّمَدُ", "m": "هو المطاع الذي لا يقضى دونه أمر، الذي يقصد إليه في الحوائج فهو مقصد عباده في مهمات دينهم ودنياهم."}, {"n": "الْقَادِرُ", "m": "هو الذي يقدر على إيجاد المعدوم وإعدام الموجود على قدر ما تقتضي الحكمة، لا زائدا عليه ولا ناقصا عنه."}, {"n": "الْمُقْتَدِرُ", "m": "هو الذي يقدر على إصلاح الخلائق على وجه لا يقدر عليه غيره."}, {"n": "الْمُقَدِّمُ", "m": "هو الذي يقدم الأشياء ويضعها في مواضعها، فمن استحق التقديم قدمه."}, {"n": "الْمُؤَخِّرُ", "m": "هو الذي يؤخر الأشياء فيضعها في مواضعها المؤخر لمن شاء من الفجار والكفار وكل من يستحق التأخير."}, {"n": "الْأَوَّلُ", "m": "هو الذي لم يسبقه في الوجود شيء فهو الأول ليس قبله شيء."}, {"n": "الْآخِرُ", "m": "هو الباقي بعد فناء خلقه، البقاء الأبدي يفنى الكل وله البقاء وحده، فليس بعده شيء."}, {"n": "الظَّاهِرُ", "m": "هو الذي ظهر فوق كل شيء وعلا عليه، الظاهر وجوده لكثرة دلائله."}, {"n": "الْبَاطِنُ", "m": "هو العالم ببواطن الأمور وخفاياها، وهو أقرب إلينا من حبل الوريد."}, {"n": "الوالي", "m": "هو المالك للأشياء المتصرف فيها بمشيئته وحكمته، ينفذ فيها أمره، ويجري عليها حكمه."}, {"n": "الْمُتَعَالِ", "m": "هو الذي جل عن إفك المفترين، وتنزه عن وساوس المتحيرين."}, {"n": "الْبَرُّ", "m": "هو العطوف على عباده ببره ولطفه، ومن على السائلين بحسن عطائه، وهو الصدق فيما وعد."}, {"n": "التَّوَّابُ", "m": "هو الذي يوفق عباده للتوبة حتى يتوب عليهم ويقبل توبتهم فيقابل الدعاء بالعطاء، والتوبة بغفران الذنوب."}, {"n": "الْمُنْتَقِمُ", "m": "هو الذي يقصم ظهور الطغاة، ويشدد العقوبة على العصاة، وذلك بعد الإعذار والإنذار."}, {"n": "العَفُو", "m": "هو الذي يترك المؤاخذة على الذنوب ولا يذكرك بالعيوب فهو يمحو السيئات ويتجاوز عن المعاصي."}, {"n": "الرَّؤُوفُ", "m": "هو المتعطف على المذنبين بالتوبة، الذي جاد بلطفه ومَنَّ بتعطفه، يستر العيوب ثم يعفو عنها."}, {"n": "مَالِكُ الْمُلْكِ", "m": "هو المتصرف في ملكه كيف يشاء لا راد لحكمه، ولا معقب لأمره."}, {"n": "ذُو الْجَلَالِ وَالْإِكْرَامِ", "m": "هو المنفرد بصفات الجلال والكمال والعظمة، المختص بالإكرام والكرامة وهو أهل أن يُجلّ ويُكرَم."}, {"n": "المقسط", "m": "هو العادل في حكمه، الذي ينتصف للمظلوم من الظالم، ثم يكمل عدله فيرضي الظالم بعد إرضاء المظلوم."}, {"n": "الْجَامِعُ", "m": "هو الذي جمع الكمالات كلها، ذاتا ووصفا وفعلا، الذي يجمع بين الخلائق المتماثلة والمتباينة، والذي يجمع الأولين والآخرين."}, {"n": "الْغَنِيُّ", "m": "هو الذي لا يحتاج إلى شيء، وهو المستغني عن كل ما سواه، المفتقر إليه كل من عاداه."}, {"n": "المغني", "m": "هو معطي الغنى لعباده، يغني من يشاء غناه، وهو الكافي لمن شاء من عباده."}, {"n": "الْمُعْطِي", "m": "هو الذي يعطي من يشاء بفضله ويعطي الحاجة بغير سؤال"}, {"n": "الْمَانِع", "m": "هو الذي يمنع بعلمه وحكمته ما لو أعطاه لكان فتنة"}, {"n": "الضَّارّ", "m": "هو الذي يقدر الضر ابتلاءً وحكمة، ولا يقع ضر إلا بإذنه"}, {"n": "النَّافِع", "m": "هو الذي ينفع من يشاء بفضله ورحمته، والخير بيده وحده"}, {"n": "النُّورُ", "m": "هو الهادي الرشيد الذي يرشد بهدايته من يشاء فيبين له الحق، ويلهمه اتباعه، الظاهر في ذاته، المظهر لغيره."}, {"n": "الْهَادِي", "m": "هو المبين للخلق طريق الحق بكلامه يهدي القلوب إلى معرفته، والنفوس إلى طاعته."}, {"n": "الْبَدِيعُ", "m": "هو الذي لا يماثله أحد في صفاته ولا في حكم من أحكامه، أو أمر من أموره، فهو المحدث الموجد على غير مثال."}, {"n": "الباقي", "m": "هو وحده له البقاء، الدائم الوجود الموصوف بالبقاء الأزلي، غير قابل للفناء فهو الباقي بلا انتهاء."}, {"n": "الْوَارِثُ", "m": "هو الأبقى الدائم الذي يرث الخلائق بعد فناء الخلق، وهو يرث الأرض ومن عليها."}, {"n": "الرشيد", "m": "هو الذي أسعد من شاء بإرشاده، وأشقى من شاء بإبعاده، عظيم الحكمة بالغ الرشاد."}, {"n": "الصبور", "m": "هو الحليم الذي لا يعاجل العصاة بالنقمة، بل يعفو ويؤخر، ولا يسرع بالفعل قبل أوانه."}];
  var ARD = '٠١٢٣٤٥٦٧٨٩';
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return ARD[+d]; }); }
  function $(id) { return document.getElementById(id); }
  function get(k, d) { try { var v = localStorage.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function getJ(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v || d; } catch (e) { return d; } }
  function setJ(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  var tT = null;
  function toast(msg) {
    var el = document.querySelector('.mini-toast');
    if (!el) { el = document.createElement('div'); el.className = 'mini-toast'; document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('on');
    clearTimeout(tT); tT = setTimeout(function () { el.classList.remove('on'); }, 2200);
  }
  function dayStr(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  /* ================= متعقب الصلوات ================= */
  var TRK = [['fajr', 'الفجر'], ['dhuhr', 'الظهر'], ['asr', 'العصر'], ['maghrib', 'المغرب'], ['isha', 'العشاء']];
  var TRKL = ['في وقتها', 'متأخرة', 'فايتة'];
  function trkRec(d) { return getJ('moshaf.trk.' + dayStr(d), {}); }
  function renderTracker() {
    var box = $('trkList'); if (!box) return;
    var rec = trkRec(new Date());
    box.innerHTML = TRK.map(function (p) {
      var v = rec[p[0]] || 0;
      var chips = TRKL.map(function (t, k) {
        return '<button class="trk-c' + (v === k + 1 ? ' on' : '') + '" data-trk="' + p[0] + '" data-v="' + (k + 1) + '">' + t + '</button>';
      }).join('');
      return '<div class="trk-row"><span class="trk-n">' + p[1] + '</span><span class="trk-cs">' + chips + '</span></div>';
    }).join('');
    var ok = 0, tot = 0;
    for (var i = 0; i < 7; i++) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var r = trkRec(d);
      TRK.forEach(function (p) { tot++; if (r[p[0]] === 1) ok++; });
    }
    var wk = $('trkWeek');
    if (wk) wk.textContent = 'الأسبوع: ' + ar(ok) + ' من ' + ar(tot);
  }

  /* ================= التسبيح ================= */
  var DHIKR = [
    'سبحان الله',
    'سبحان الله وبحمده',
    'سبحان الله والحمد لله',
    'سبحان الله العظيم وبحمده',
    'سبحان الله وبحمده سبحان الله العظيم',
    'سبحان الله والحمد لله ولا إله إلا الله والله أكبر',
    'لا إله إلا الله وحده لا شريك له له الملك وله الحمد وهو على كل شيء قدير',
    'لا حول ولا قوة إلا بالله',
    'لا إله إلا الله وحده لا شريك له، له الملك، وله الحمد، وهو على كل شيء قدير',
    'اللهم اغفر لي، وارحمني، واهدني، وعافني، وارزقني',
    'أستغفر الله العظيم الذي لا إله إلا هو الحي القيوم وأتوب إليه',
    'أستغفر الله'
  ];
  var TGT = parseInt(get('moshaf.ts.target', '33'), 10) || 33;
  var TS = {
    i: parseInt(get('moshaf.ts.i', '0'), 10) || 0,
    beads: get('moshaf.ts.beads', 'black'),
    mode: get('moshaf.ts.mode', 'beads'),
    counts: getJ('moshaf.ts.counts', {}),
    rounds: getJ('moshaf.ts.rounds', {})
  };
  function customList() { return getJ('moshaf.ts.custom', []); }
  function allDhikr() { return DHIKR.concat(customList()); }
  function tsCount() { return TS.counts[TS.i] || 0; }
  function tsRounds() { return TS.rounds[TS.i] || 1; }
  function saveTS() { set('moshaf.ts.i', TS.i); setJ('moshaf.ts.counts', TS.counts); setJ('moshaf.ts.rounds', TS.rounds); }

  /* ================= السبحة (v155) ================= */
  var BEADS_N = 12, BEAD_SP = 52, BEAD_R = 23, SW_ = 390, SH_ = 152;
  var S_CY = 82, S_AMP = 16;
  var beadPhase = 0, beadRun = true, beadRaf = null, beadLast = 0, beadT0 = 0;
  var lpTimer = null, lpFired = false;

  function strandY(x) { return S_CY + S_AMP * Math.sin((x / SW_) * 5.6 + 0.9); }
  function strandPath() {
    var d = 'M-20 ' + strandY(-20).toFixed(1), x;
    for (x = -10; x <= SW_ + 20; x += 10) d += ' L' + x + ' ' + strandY(x).toFixed(1);
    return d;
  }
  function strandSVG() {
    var beads = '', i, my = strandY(SW_ / 2);
    for (i = 0; i < BEADS_N; i++) {
      beads += '<g class="ts-bd" data-i="' + i + '">' +
        '<ellipse class="shadow" cy="' + (BEAD_R * 1.04).toFixed(1) + '" rx="' + (BEAD_R * 0.98).toFixed(1) + '" ry="' + (BEAD_R * 0.28).toFixed(1) + '"/>' +
        '<g class="in">' +
          '<circle class="body" r="' + BEAD_R + '"/>' +
          '<ellipse class="spec" cx="' + (-BEAD_R * 0.34).toFixed(1) + '" cy="' + (-BEAD_R * 0.44).toFixed(1) + '" rx="' + (BEAD_R * 0.34).toFixed(1) + '" ry="' + (BEAD_R * 0.21).toFixed(1) + '" transform="rotate(-32)"/>' +
          '<circle class="dot" cx="' + (-BEAD_R * 0.52).toFixed(1) + '" cy="' + (-BEAD_R * 0.58).toFixed(1) + '" r="' + (BEAD_R * 0.105).toFixed(1) + '"/>' +
          '<path class="rim" d="M' + (-BEAD_R * 0.72).toFixed(1) + ' ' + (BEAD_R * 0.54).toFixed(1) + ' A ' + BEAD_R + ' ' + BEAD_R + ' 0 0 0 ' + (BEAD_R * 0.72).toFixed(1) + ' ' + (BEAD_R * 0.54).toFixed(1) + '"/>' +
        '</g></g>';
    }
    var g = '<radialGradient id="tsBeadG" cx="34%" cy="26%" r="76%">' +
        '<stop offset="0" stop-color="#9C9C9C"/><stop offset=".40" stop-color="#242424"/><stop offset="1" stop-color="#000000"/></radialGradient>' +
      '<radialGradient id="tsBeadGold" cx="34%" cy="26%" r="76%">' +
        '<stop offset="0" stop-color="#FFF4D6"/><stop offset=".42" stop-color="#CFA45A"/><stop offset="1" stop-color="#6B4915"/></radialGradient>' +
      '<radialGradient id="tsBeadGreen" cx="34%" cy="26%" r="76%">' +
        '<stop offset="0" stop-color="#B9F2DA"/><stop offset=".42" stop-color="#2FAE80"/><stop offset="1" stop-color="#06503A"/></radialGradient>' +
      '<radialGradient id="tsBeadIvory" cx="34%" cy="26%" r="76%">' +
        '<stop offset="0" stop-color="#FFFFFF"/><stop offset=".48" stop-color="#F0E7D3"/><stop offset="1" stop-color="#BDB197"/></radialGradient>' +
      '<radialGradient id="tsBeadSilver" cx="34%" cy="24%" r="76%">' +
        '<stop offset="0" stop-color="#FFFFFF"/><stop offset=".46" stop-color="#EFEBE2"/><stop offset="1" stop-color="#9C9991"/></radialGradient>';
    return '<svg class="ts-strand" viewBox="0 0 ' + SW_ + ' ' + SH_ + '" preserveAspectRatio="xMidYMid meet">' +
      '<defs>' + g + '</defs>' +
      '<path class="ts-string" d="' + strandPath() + '"/>' + beads +
      '<g class="ts-marker" transform="translate(' + (SW_ / 2) + ' ' + my.toFixed(1) + ')">' +
        '<ellipse class="mshadow" cy="' + (BEAD_R * 1.04).toFixed(1) + '" rx="' + (BEAD_R * 0.9).toFixed(1) + '" ry="' + (BEAD_R * 0.26).toFixed(1) + '"/>' +
        '<circle class="mring" r="' + (BEAD_R + 1.5) + '"/>' +
        '<circle class="mbody" r="' + (BEAD_R - 1.5) + '"/>' +
        '<ellipse class="mspec" cx="' + (-BEAD_R * 0.32).toFixed(1) + '" cy="' + (-BEAD_R * 0.42).toFixed(1) + '" rx="' + (BEAD_R * 0.30).toFixed(1) + '" ry="' + (BEAD_R * 0.18).toFixed(1) + '" transform="rotate(-32)"/>' +
      '</g></svg>';
  }
  function layoutBeads() {
    var box = $('tsBeads'); if (!box) return;
    var gs = box.querySelectorAll('.ts-bd'); if (!gs.length) return;
    var mid = SW_ / 2, c = tsCount();
    for (var i = 0; i < gs.length; i++) {
      var kf = ((i + beadPhase) % BEADS_N + BEADS_N) % BEADS_N;
      var x = mid + (kf - (BEADS_N - 1) / 2) * BEAD_SP;
      gs[i].setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + strandY(x).toFixed(1) + ')');
      gs[i].classList.remove('done');
      gs[i].style.opacity = Math.abs(x - mid) < BEAD_SP * 0.86 ? 0 : 1;
    }
  }
  function paintBeads(pop) {
    var box = $('tsBeads'); if (!box) return;
    if (pop) {
      var g = box.querySelector('.ts-bd.done .in');
      if (g) { g.classList.remove('pop'); void g.offsetWidth; g.classList.add('pop'); }
    }
    layoutBeads();
  }
  function startBeads() { layoutBeads(); }
  function stopBeads() {}
  function tsHintText() {
    if (TS.mode === 'button') return 'اضغط الزر للعد';
    return 'اضغط أو اسحب للعد';
  }
  function markTgt() {
    var box = document.getElementById('tsRoundsOpts');
    if (!box) return;
    var bs = box.querySelectorAll('[data-tgt]');
    for (var i = 0; i < bs.length; i++) bs[i].classList.toggle('on', parseInt(bs[i].getAttribute('data-tgt'), 10) === TGT);
  }

  function paintTasbih() {
    var list = allDhikr();
    if (TS.i >= list.length) TS.i = 0;
    var t = $('tsText'); if (t) t.textContent = list[TS.i] || '';
    var n = $('tsNum'); if (n) n.innerHTML = '<b>' + ar(tsCount()) + '</b><small>/' + ar(TGT) + '</small>';
    var r = $('tsRounds'); if (r) r.textContent = 'الجولات: ' + ar(tsRounds());
    var b = $('tsBeads');
    if (b) {
      if (TS.mode === 'button') {
        b.innerHTML = '<button class="ts-big" id="tsBig">' + ar(tsCount()) + '</button>';
        var big = $('tsBig');
        if (big) big.addEventListener('click', count);
      } else {
        if (!b.querySelector('.ts-strand') || b.getAttribute('data-beads') !== TS.beads) {
          b.setAttribute('data-beads', TS.beads);
          b.innerHTML = strandSVG();
        }
        layoutBeads();
        if (beadRun) startBeads();
      }
    }
    var h = $('tsHint');
    if (h) h.textContent = tsHintText();
    if (window.__app && window.__app.setTop) window.__app.setTop('التسبيح', 'الذكر ' + ar(TS.i + 1) + ' من ' + ar(list.length));
  }
  function count(auto) {
    TS.counts[TS.i] = tsCount() + 1;
    var rolled = false;
    if (TS.counts[TS.i] >= TGT) { TS.counts[TS.i] = 0; TS.rounds[TS.i] = tsRounds() + 1; rolled = true; }
    saveTS();
    if (!auto && navigator.vibrate) { try { navigator.vibrate(12); } catch (e) {} }
    var n = $('tsNum');
    if (n) n.innerHTML = '<b>' + ar(tsCount()) + '</b><small>/' + ar(TGT) + '</small>';
    var r = $('tsRounds');
    if (r) r.textContent = 'الجولات: ' + tsRounds();
    if (n) {
      var f = document.createElement('span');
      f.className = 'ts-plus'; f.textContent = '+١';
      n.parentNode.appendChild(f);
      setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 640);
    }
    paintBeads(!rolled);
  }
  document.addEventListener('pointerdown', function (e) {
    var t = e.target;
    if (!t || !t.closest || !t.closest('#tsBeads') || t.closest('#tsBig')) return;
    var sx = e.clientX, sy = e.clientY;
    var up = function (ev) {
      document.removeEventListener('pointerup', up, true);
      if (TS.mode !== 'beads') return;
      count(false);
      beadPhase += 1; layoutBeads();
    };
    document.addEventListener('pointerup', up, true);
  }, true);

  /* ================= التقويم الهجري ================= */
  var HM = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة',
    'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  var EVENTS = [
    [1, 1, 'رأس السنة الهجرية'], [1, 10, 'يوم عاشوراء'], [7, 27, 'الإسراء والمعراج'],
    [8, 15, 'ليلة النصف من شعبان'], [9, 1, 'بداية رمضان'], [9, 27, 'ليلة القدر (ترجيح)'],
    [10, 1, 'عيد الفطر'], [12, 9, 'يوم عرفة'], [12, 10, 'عيد الأضحى']
  ];
  var calShift = 0;
  function hijri(d) {
    try {
      var p = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d);
      var o = {};
      p.forEach(function (x) { if (x.type !== 'literal') o[x.type] = parseInt(x.value, 10); });
      return { d: o.day, m: o.month, y: o.year };
    } catch (e) { return { d: 0, m: 1, y: 0 }; }
  }
  function renderCalendar() {
    var base = new Date(); base.setDate(1); base.setMonth(base.getMonth() + calShift);
    var y = base.getFullYear(), m = base.getMonth();
    var first = new Date(y, m, 1), last = new Date(y, m + 1, 0);
    var hMid = hijri(new Date(y, m, 15));
    var title = $('calTitle');
    if (title) title.textContent = HM[hMid.m - 1] + ' ' + ar(hMid.y) + ' هـ';
    var grid = $('calGrid');
    if (!grid) return;
    var lead = (first.getDay() + 1) % 7;
    var cells = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'].map(function (d) { return '<span class="cal-dow">' + d + '</span>'; }).join('');
    for (var i = 0; i < lead; i++) cells += '<span class="cal-cell empty"></span>';
    var todayS = dayStr(new Date());
    for (var d = 1; d <= last.getDate(); d++) {
      var dt = new Date(y, m, d), h = hijri(dt), ev = null;
      EVENTS.forEach(function (e) { if (e[0] === h.m && e[1] === h.d) ev = e[2]; });
      cells += '<span class="cal-cell' + (dayStr(dt) === todayS ? ' today' : '') + (ev ? ' has-ev' : '') + '">' +
        '<b>' + ar(d) + '</b><em>' + ar(h.d) + '</em></span>';
    }
    grid.innerHTML = cells;
    var evBox = $('calEvents');
    if (evBox) {
      var up = [], probe = new Date();
      for (var k = 0; k < 400 && up.length < 5; k++) {
        var dd = new Date(probe.getTime() + k * 86400000), hh = hijri(dd);
        EVENTS.forEach(function (e) {
          if (e[0] === hh.m && e[1] === hh.d && up.length < 5) {
            up.push({ t: e[2], g: dd.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }), h: ar(hh.d) + ' ' + HM[hh.m - 1] });
          }
        });
      }
      evBox.innerHTML = up.map(function (u) {
        return '<div class="cal-ev"><b>' + u.t + '</b><span>' + u.h + ' · ' + u.g + '</span></div>';
      }).join('');
    }
  }

  /* ================= أسماء الله الحسنى ================= */
  function renderNames() {
    var g = $('nmGrid'); if (!g) return;
    g.innerHTML = NAMES.map(function (x, k) {
      return '<button class="nm-c" data-nm="' + k + '"><b>' + esc(x.n) + '</b><em>' + ar(k + 1) + '</em></button>';
    }).join('');
  }

  /* ================= متعقب الصيام ================= */
  function fastRec() { return getJ('moshaf.fast', {}); }
  function renderFasting() {
    var box = $('fstList'); if (!box) return;
    var rec = fastRec(), rows = [];
    for (var i = 0; i < 21; i++) {
      var d = new Date(); d.setDate(d.getDate() - i);
      var k = dayStr(d), v = rec[k] || 0;
      var g = d.toLocaleDateString('ar-EG', { weekday: 'short', day: 'numeric', month: 'short' });
      rows.push('<div class="fst-row' + (v ? ' on' : '') + '"><span class="fst-d">' + (i === 0 ? 'اليوم' : g) + '</span>' +
        '<span class="fst-cs">' +
        '<button class="fst-c' + (v === 1 ? ' on' : '') + '" data-fst="' + k + '" data-v="1">قضاء</button>' +
        '<button class="fst-c' + (v === 2 ? ' on' : '') + '" data-fst="' + k + '" data-v="2">تطوع</button>' +
        '</span></div>');
    }
    box.innerHTML = rows.join('');
    var q = 0, n = 0;
    Object.keys(rec).forEach(function (k) { if (rec[k] === 1) q++; else if (rec[k] === 2) n++; });
    var qe = $('fstQada'), ne = $('fstNafl'), qn = $('fstQadaNote'), nn = $('fstNaflNote');
    if (qe) { qe.textContent = q ? ar(q) : 'صفر'; qe.classList.toggle('word', !q); }
    if (ne) { ne.textContent = n ? ar(n) : 'صفر'; ne.classList.toggle('word', !n); }
    if (qn) { qn.textContent = q ? 'مسجّل' : 'لسه ما سجّلتش'; qn.classList.toggle('dim', !q); }
    if (nn) { nn.textContent = n ? 'مسجّل' : 'لسه ما سجّلتش'; nn.classList.toggle('dim', !n); }
  }

  /* ================= التشغيل ================= */
  var CUR = '';
  var TITLES = {
    tracker: ['متعقب الصلوات', 'صلوات اليوم والأسبوع'],
    tasbih: ['التسبيح', ''],
    calendar: ['التقويم الهجري', 'المناسبات'],
    names: ['أسماء الله الحسنى', '٩٩ اسمًا'],
    fasting: ['متعقب الصيام', 'قضاء وتطوع'],
    shahada: ['الشهادة', 'كلمة التوحيد']
  };
  function paint() {
    document.querySelectorAll('#tabTools .tool').forEach(function (s) {
      s.hidden = s.getAttribute('data-tool') !== CUR;
    });
    if (CUR === 'tracker') renderTracker();
    if (CUR === 'tasbih') paintTasbih();
    if (CUR === 'calendar') renderCalendar();
    if (CUR === 'names') renderNames();
    if (CUR === 'fasting') renderFasting();
    var t = TITLES[CUR] || ['', ''];
    if (window.__app && window.__app.setTop) window.__app.setTop(t[0], t[1] || '');
  }
  function markBeadCards() {
    document.querySelectorAll('#tsSheet .ts-bcard').forEach(function (c) {
      var v = c.getAttribute('data-beads');
      var on = (v === 'button') ? TS.mode === 'button' : (TS.mode === 'beads' && v === TS.beads);
      c.classList.toggle('on', on);
      var btn = c.querySelector('.ts-use');
      if (btn) btn.textContent = on ? 'مختار' : 'استخدم';
    });
  }
  function openSheet(id) {
    closeSheets();
    var el = $(id); if (el) el.hidden = false;
    if (id === 'tsSheet') markBeadCards();
    document.body.classList.add('sheet-open');
  }
  function closeSheets() {
    ['tsSheet', 'tsAddSheet'].forEach(function (id) { var el = $(id); if (el) el.hidden = true; });
    document.body.classList.remove('sheet-open');
  }
  window.__tools = {
    open: function (key) {
      CUR = key;
      if (window.__app && window.__app.showTab) window.__app.showTab('tools');
      paint(); window.scrollTo(0, 0);
    },
    close: function () { if (window.__app && window.__app.showTab) window.__app.showTab('moshaf'); },
    repaint: paint
  };

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var tc = t.closest('[data-trk]');
    if (tc) {
      var rec = trkRec(new Date()), k = tc.getAttribute('data-trk'), v = parseInt(tc.getAttribute('data-v'), 10);
      rec[k] = rec[k] === v ? 0 : v;
      setJ('moshaf.trk.' + dayStr(new Date()), rec); renderTracker(); return;
    }
    var fc = t.closest('[data-fst]');
    if (fc) {
      var rec2 = fastRec(), kk = fc.getAttribute('data-fst'), vv = parseInt(fc.getAttribute('data-v'), 10);
      rec2[kk] = rec2[kk] === vv ? 0 : vv;
      setJ('moshaf.fast', rec2); renderFasting(); return;
    }
    var nm = t.closest('[data-nm]');
    if (nm) {
      var x = NAMES[parseInt(nm.getAttribute('data-nm'), 10)];
      toast(x.n + ' — ' + x.m);
      return;
    }
    if (t.closest('#tsPrev') || t.closest('#tsNext')) {
      var list = allDhikr();
      TS.i = (TS.i + (t.closest('#tsNext') ? 1 : -1) + list.length) % list.length;
      saveTS(); paintTasbih(); return;
    }
    if (t.closest('#calPrev')) { calShift--; renderCalendar(); return; }
    if (t.closest('#calNext')) { calShift++; renderCalendar(); return; }
    if (t.closest('#tsStyleBtn')) { openSheet('tsSheet'); return; }
    if (t.closest('#tsAddBtn')) { openSheet('tsRoundsSheet'); markTgt(); return; }
    if (t.closest('#tsRoundsClose')) { closeSheets(); return; }
    var tg = t.closest('[data-tgt]');
    if (tg) {
      TGT = parseInt(tg.getAttribute('data-tgt'), 10) || 33;
      set('moshaf.ts.target', TGT);
      TS.counts = {}; TS.rounds = {}; saveTS(); markTgt(); closeSheets(); paintTasbih();
      toast('الهدف بقى ' + ar(TGT)); return;
    }
    if (t.closest('#tsTgtSave')) {
      var ti = $('tsTgtInput'), v2 = ti ? parseInt(ti.value, 10) : 0;
      if (!v2 || v2 < 1) { toast('اكتب رقم صحيح'); return; }
      TGT = Math.min(9999, v2); set('moshaf.ts.target', TGT);
      TS.counts = {}; TS.rounds = {}; saveTS(); if (ti) ti.value = '';
      markTgt(); closeSheets(); paintTasbih(); toast('الهدف بقى ' + ar(TGT)); return;
    }
    if (t.closest('#tsAddOpen')) { closeSheets(); openSheet('tsAddSheet'); return; }
    if (t.closest('#tsShClose') || t.closest('#tsAddClose')) { closeSheets(); return; }

    var shTab = t.closest('[data-sh]');
    if (shTab) {
      var which = shTab.getAttribute('data-sh');
      document.querySelectorAll('#tsSheet .ts-sh-tab').forEach(function (b) { b.classList.toggle('on', b === shTab); });
      var bd = $('tsShBeads'), bt = $('tsShButton');
      if (bd) bd.hidden = which !== 'beads';
      if (bt) bt.hidden = which !== 'button';
      return;
    }
    var use = t.closest('[data-use]');
    if (use) {
      var val = use.getAttribute('data-use');
      if (val === 'button') { TS.mode = 'button'; }
      else { TS.mode = 'beads'; TS.beads = val; set('moshaf.ts.beads', val); }
      set('moshaf.ts.mode', TS.mode);
      closeSheets(); paintTasbih(); toast('تم'); return;
    }
    if (t.closest('#tsAddSave')) {
      var inp = $('tsAddInput');
      var v = inp ? inp.value.trim() : '';
      if (!v) { toast('اكتب الذكر الأول'); return; }
      var arr = customList(); arr.push(v); setJ('moshaf.ts.custom', arr);
      TS.i = DHIKR.length + arr.length - 1; saveTS();
      if (inp) inp.value = '';
      closeSheets(); paintTasbih(); toast('اتضاف'); return;
    }
  });

})();
