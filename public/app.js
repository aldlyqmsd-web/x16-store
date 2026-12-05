/* X16 STORE configuration: edit these values before publishing. */
const STORE_CONFIG = {
  // The website and its API are served from the same Node.js app.
  apiBaseUrl: "",
  currency: "ر.س",
  products: [
    {id:"ticket-v3",name:"Ticket V3",category:"support",categoryName:"التذاكر والدعم",icon:"🎫",tag:"الأكثر طلبًا",description:"نظام تذاكر احترافي بخيارات متعددة، فئات وسجلات مستقلة، وأدوات متكاملة لفريق الدعم.",features:["تذاكر متعددة","إضافة وحذف أعضاء","سجل محادثة"],price:"6$"},
    {id:"protection",name:"Protection Bot",category:"security",categoryName:"الحماية واللوقات",icon:"🛡️",tag:"حماية السيرفر",description:"راقب الأحداث الإدارية المهمة واضبط قواعد الحماية والعقوبات والقائمة البيضاء من أوامر السلاش.",features:["Anti-Nuke","Anti-Raid","Whitelist"],price:"6$"},
    {id:"full-logger",name:"Full Logger",category:"security",categoryName:"الحماية واللوقات",icon:"📋",tag:"تسجيل شامل",description:"سجّل أحداث الرسائل والأعضاء والرومات والرتب والصوت والإشراف في قنوات لوق منظمة.",features:["Message Logs","Member Logs","Audit Logs"],price:"5$"},
    {id:"points",name:"Points System",category:"engagement",categoryName:"التفاعل والنقاط",icon:"🏆",tag:"نظام مكافآت",description:"احتسب النقاط حسب مدة التواجد الصوتي، أضف بونص، وأدر الأرصدة واعرض أفضل عشرة أعضاء.",features:["نقاط بالساعات","بونص قابل للتعديل","Top 10"],price:"6$"},
    {id:"apply",name:"Apply System",category:"support",categoryName:"التذاكر والدعم",icon:"📝",tag:"طلبات التقديم",description:"لوحة تقديم بأسئلة قابلة للتعديل، حالة فتح وإغلاق، ومراجعة الطلبات بالقبول أو الرفض.",features:["أسئلة مخصصة","APPLY / STATUS","إشعار خاص"],price:"4$"},
    {id:"vacation",name:"Vacation & Resignation",category:"management",categoryName:"الإدارة والتنظيم",icon:"🌴",tag:"إدارة الطلبات",description:"استقبل طلبات الإجازات والاستقالات بنماذج منظمة، وراجعها من روم اللوق مع إشعار النتيجة.",features:["طلب إجازة","طلب استقالة","قبول ورفض"],price:"5$"},
    {id:"attendance",name:"Login & Logout V2",category:"management",categoryName:"الإدارة والتنظيم",icon:"⏱️",tag:"الحضور والانصراف",description:"سجّل دخول وخروج الأعضاء، احسب مجموع الساعات، واعرض المتصدرين مع أدوات تعديل للإدارة.",features:["Login / Logout","Hours","Top 10"],price:"5$"},
    {id:"waiting",name:"Waiting Nickname",category:"utility",categoryName:"أدوات أخرى",icon:"🎧",tag:"ترتيب تلقائي",description:"نظّم قائمة الانتظار الصوتية بترقيم الأعضاء تلقائيًا مع الحفاظ على أسمائهم الأصلية.",features:["ترقيم تلقائي","إعادة ترتيب","اتصال صوتي"],price:"6$"},
    {id:"prayer",name:"Makkah Prayer Bot",category:"utility",categoryName:"أدوات أخرى",icon:"🕌",tag:"تذكير يومي",description:"تنبيهات مواقيت الصلاة بتوقيت مكة، مع نشر الأدعية والأذكار وإمكانية اختبار الرسائل.",features:["الصلوات الخمس","توقيت مكة","أذكار وأدعية"],price:"3$"},
    {id:"broadcast",name:"Broadcast For Room",category:"management",categoryName:"الإدارة والتنظيم",icon:"📢",tag:"الإعلانات",description:"لوحة إرسال إعلانات للأعضاء عبر الرسائل الخاصة مع بنر، معاينة، وتقارير للإرسال.",features:["لوحة BC","بنر PNG","تقرير الإرسال"],price:"5$"},
    {id:"afk-bot",name:"بوت AFK",category:"utility",categoryName:"أدوات أخرى",icon:"💤",tag:"تنظيم ذكي",description:"بوت AFK لمراقبة الرومات الصوتية وتنظيم الأعضاء غير النشطين تلقائيًا.",features:["مراقبة حتى 20 روم صوتي","تنبيه العضو بعد 15 دقيقة","منح العضو 6 دقائق للرد","نقل العضو تلقائيًا عند عدم الرد","تحديد روم AFK للنقل"],price:"3$"},
    {id:"room-presence-check-bot",name:"Room Presence Check Bot",category:"management",categoryName:"الإدارة والتنظيم",icon:"👥",tag:"متابعة الأعضاء",description:"بوت ذكي لمتابعة وجود الأعضاء في الرومات الصوتية، وتنبيه العضو للتأكد من استمراره، ونقل غير المستجيبين إلى روم AFK المحدد.",features:["مراقبة الرومات الصوتية","تحديد الرومات من الإعدادات","تنبيه العضو برسالة خاصة","مهلة 6 دقائق للرد","نقل غير المستجيبين إلى روم AFK"],price:"6$"},
   {id:"ticket-v4",name:"Ticket V4",category:"support",categoryName:"التذاكر والدعم",icon:"🎫",tag:"الأكثر طلبًا",description:"ظام تذاكر احترافي متكامل لسيرفرات الديسكورد، يتيح للأعضاء فتح التذاكر والتواصل مع الإدارة عبر الخاص، مع نظام محادثات ذكي يجعل الإداري يرد على العضو باسم البوت، واستلام التذاكر وإغلاقها وإدارتها، وإضافة وحذف الأعضاء، وسجلات محادثات وتقارير متكاملة لفريق الدعم",features:["تذاكر متعددة","إضافة وحذف أعضاء","سجل محادثة"],price:"6$"},
    {id:"waiting-pull-v1",name:"Waiting Pull V1",category:"management",categoryName:"أنظمة الإدارة",icon:"🎧",tag:"نظام سحب الأعضاء",description:"نظام سحب احترافي لأعضاء سيرفرات الديسكورد، يقوم بإرسال رسالة Embed تلقائيًا عند دخول أحد الأعضاء إلى روم الانتظار، مع منشن رتبة الإدارة وإتاحة زر سحب العضو، والتحقق من وجود الإداري في الرومات الصوتية المحددة قبل تنفيذ السحب، مع تحديث الرسالة تلقائيًا وإظهار اسم الإداري الذي قام بالسحب ومنع تكرار عملية السحب.",features:["تنبيهات دخول الانتظار","سحب الأعضاء بزر واحد","تحديد رومات السحب","منشن رتبة الإدارة","تحديث الإمبد تلقائيًا","إظهار اسم الساحب"],price:"4$"},
    {id:"banner-",name:"Banner ",category:"utility",categoryName:"أدوات أخرى",icon:"🖼️",tag:"الأكثر طلبًا",description:"بوت إرسال بنرات تلقائي واحترافي لسيرفرات الديسكورد، يقوم بإرسال صورة Banner مباشرة بعد كل رسالة يرسلها الأعضاء في الرومات المحددة، مع إمكانية تحديد أكثر من 20 روم باستخدام أوامر Slash، وإضافة وحذف الرومات وعرضها وإدارتها بسهولة، مع حفظ جميع الإعدادات حتى بعد إعادة تشغيل البوت وإمكانية تخصيص لون الإمبد وتغيير صورة البانر حسب رغبتك.",features:["إرسال بنر تلقائي","دعم أكثر من 20 روم","إضافة وحذف الرومات","أوامر Slash","حفظ الإعدادات تلقائيًا","تخصيص لون الإمبد","صورة Banner قابلة للتغيير"],price:"6$"},
    {id:"x16-events-v1",name:"X16 Events V1",category:"management",categoryName:"الفعاليات والألعاب",icon:"🎉",tag:"جديد",description:"بوت فعاليات تفاعلي ومتكامل لسيرفرات الديسكورد، يوفر مجموعة متنوعة من الألعاب والمسابقات مثل الكلمة المعكوسة والحساب السريع والأسئلة العامة وترتيب الحروف، مع نظام مشاركة عن طريق زر مخصص، واحتساب النقاط تلقائيًا لأول شخص يرسل الإجابة الصحيحة، بالإضافة إلى نظام أفضل 20 لاعبًا ولوحة ترتيب يمكن للجميع مشاهدتها، وإمكانية إضافة وخصم وتحديد نقاط الأعضاء من أوامر السلاش، مع نظام فعاليات تلقائي يمكنك تشغيله أو إيقافه وتحديد وقت تكرار الفعاليات ومدة التسجيل واللعب والتحكم بمنشن الجميع عند بداية الفعالية.",features:["فعاليات وألعاب متنوعة","لعبة الكلمة المعكوسة","الحساب السريع والأسئلة العامة","زر مشاركة للفعاليات","نظام نقاط تلقائي","أفضل 20 لاعبًا","إضافة وخصم وتحديد النقاط","تشغيل وإيقاف الفعاليات التلقائية","تحديد وقت تكرار الفعاليات","تخصيص مدة التسجيل واللعب","التحكم بمنشن everyone"],price:"6$"},
    {id:"welcome-v1",name:"Welcome V1",category:"management",categoryName:"أنظمة الإدارة",icon:"👋",tag:"جديد",description:"بوت ترحيب احترافي لسيرفرات الديسكورد، يقوم بإرسال رسالة ترحيب تلقائية للأعضاء الجدد عند دخولهم السيرفر بتصميم Embed أنيق مع صورة Banner مخصصة، وإمكانية تخصيص نص الترحيب والتحكم بمحتوى الرسالة، وعرض معلومات العضو الجديد مثل اسمه ومنشنه وتاريخ إنشاء حسابه، بالإضافة إلى معرفة الشخص الذي قام بدعوته إلى السيرفر وعرض تفاصيل الدعوة، مع إمكانية تخصيص صورة الترحيب والنصوص بما يناسب هوية سيرفرك.",features:["ترحيب تلقائي بالأعضاء الجدد","تصميم Embed احترافي","صورة Banner مخصصة","تخصيص","تخصيص رسالة الترحيب","عرض اسم ومنشن العضو","عرض تاريخ إنشاء الحساب","معرفة الشخص الذي قام بالدعوة","عرض معلومات الدعوة","تخصيص شكل رسالة الترحيب"],price:"4$"},
    {id:"vacation-v2",name:"Vacation V2",category:"management",categoryName:"أنظمة الإدارة",icon:"🌴",tag:"جديد",description:"بوت إجازات واستقالات احترافي لسيرفرات الديسكورد، يعرض لوحة بتصميم Embed أنيق مع صورة Banner مخصصة وأزرار للإجازة والتمديد والإلغاء والاستقالة، ويفتح نماذج لتعبئة الاسم والسبب والمدة، ثم يرسل جميع الطلبات إلى روم لوق واحد مع أزرار قبول ورفض، ويرسل نتيجة القرار لصاحب الطلب برسالة خاصة. يدعم تمديد الإجازة مع عرض مدة التمديد والتمديدات السابقة، وإلغاء الإجازة بتأكيد، مع إعطاء رتبة إجازة لصاحب الطلب وسحبها تلقائيًا عند الإلغاء أو الرفض، ولا يستطيع تمديد الإجازة أو إلغاءها إلا صاحبها فقط، مع حفظ البيانات حتى بعد إعادة تشغيل البوت وإمكانية تخصيص نصوص اللوحة وألوانها وصورتها.",features:["لوحة طلبات بتصميم Embed احترافي","صورة Banner مخصصة","طلب إجازة بنموذج (الاسم والسبب والمدة)","طلب استقالة","تمديد الإجازة مع عرض مدة التمديد","عرض التمديدات السابقة","إلغاء الإجازة بتأكيد","روم لوق واحد لكل الطلبات","أزرار قبول ورفض للإدارة","إشعار القرار برسالة خاصة","إعطاء رتبة إجازة تلقائيًا","سحب الرتبة عند الإلغاء أو الرفض","التمديد والإلغاء لصاحب الإجازة فقط","حفظ البيانات بعد إعادة التشغيل","تخصيص النصوص والألوان والصورة"],price:"6$"},
    {id:"callup-v1",name:"Callup V1",category:"management",categoryName:"أنظمة الإدارة",icon:"📢",tag:"جديد",description:"بوت استدعاء أعضاء احترافي لسيرفرات الديسكورد، يعرض لوحة Callup بتصميم Embed أنيق مع زر استدعاء، وعند الضغط عليه تظهر نافذة لكتابة آيدي الشخص وسبب الاستدعاء، ثم يرسل البوت الاستدعاء مباشرة إلى خاص العضو بتصميم Embed يوضح اسم السيرفر والشخص الذي قام بالاستدعاء والسبب، مع التحقق من صحة الآيدي ووجود العضو في السيرفر، وإشعار المستدعي بنجاح الإرسال أو بتعذر الوصول إلى الخاص، ويتم نشر اللوحة بأمر Slash مخصص للإدارة فقط.",features:["لوحة استدعاء بتصميم Embed احترافي","زر Callup سريع","نافذة لكتابة آيدي الشخص وسبب الاستدعاء","إرسال الاستدعاء إلى خاص العضو","عرض اسم السيرفر والمستدعي والسبب","التحقق من صحة الآيدي","التحقق من وجود العضو في السيرفر","إشعار نجاح أو فشل الإرسال","أمر Slash لنشر اللوحة","الأمر متاح لمن لديه صلاحية إدارة السيرفر فقط","تخصيص نصوص اللوحة والرسالة"],price:"4$"},
    {id:"adoons files-v1",name:"Adoons Files V1",category:"utility",categoryName:"أدوات أخرى",icon:"📁",tag:"جديد",description:"بوت إرسال ملفات وفيديوهات احترافي لسيرفرات الديسكورد، يتيح للأعضاء إرسال رسالة نصية مع فيديو وملف أو أكثر (حتى 10 مرفقات) باستخدام أمر Slash واحد، مع إمكانية اختيار الروم الذي ترسل فيه الرسالة. يعيد البوت رفع المرفقات داخل الرسالة بتصميم Embed أنيق يعرض اسم المرسل وصورته وقائمة الفيديوهات والملفات وأحجامها، فيتشغل الفيديو مباشرة داخل ديسكورد ويستطيع جميع الأعضاء مشاهدته وتحميل الملفات بدون الحاجة إلى نيترو. يدعم إضافة رابط خارجي للملفات الكبيرة، ويتحقق من صلاحيات العضو في الروم قبل الإرسال، ويمنع المنشن الجماعي، مع وقت انتظار بين كل استخدام وإمكانية حصر الاستخدام برتبة معينة.",features:["أمر Slash لإرسال الرسائل والملفات","إرسال فيديو وملف أو أكثر (حتى 10 مرفقات)","اختيار الروم المراد الإرسال فيه","تشغيل الفيديو مباشرة داخل ديسكورد","مشاهدة وتحميل الملفات بدون نيترو","Embed أنيق باسم المرسل وصورته","عرض قائمة الفيديوهات والملفات وأحجامها","إضافة رابط خارجي للملفات الكبيرة","التحقق من صلاحيات العضو في الروم","منع المنشن الجماعي في الرسائل","وقت"],price:"8$"},
  ]
};

const state = {filter:"all",query:"",cart:[],submitting:false};
const $ = (id)=>document.getElementById(id);
const productGrid = $("productGrid");
const countProducts = STORE_CONFIG.products.length;
$("year").textContent = new Date().getFullYear();
document.querySelector('[data-filter="all"] span').textContent = countProducts;

function renderProducts(){
  const q=state.query.trim().toLowerCase();
  const list=STORE_CONFIG.products.filter(p=>{
    const matchesFilter=state.filter==="all"||p.category===state.filter;
    const haystack=[p.name,p.description,p.categoryName,...p.features].join(" ").toLowerCase();
    return matchesFilter&&(!q||haystack.includes(q));
  });
  productGrid.innerHTML=list.map(p=>`<article class="product-card">
    <div class="card-top"><div class="product-icon">${p.icon}</div><span class="product-tag">${escapeHtml(p.tag)}</span></div>
    <h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description)}</p>
    <div class="product-features">${p.features.map(f=>`<span>${escapeHtml(f)}</span>`).join("")}</div>
    <div class="card-bottom"><div class="price-label"><small>${escapeHtml(p.categoryName)}</small><b>${escapeHtml(p.price)}</b></div><button class="add-button" data-add="${escapeHtml(p.id)}">أضف إلى الطلب +</button></div>
  </article>`).join("");
  $("emptyState").hidden=list.length!==0;
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2600);}
function updateCart(){
  $("cartCount").textContent=state.cart.length;$("drawerCount").textContent=state.cart.length;
  if(!state.cart.length){$("cartItems").innerHTML='<div class="cart-empty">قائمة طلباتك فارغة حاليًا.<br>أضف البوتات التي تحتاجها من المتجر.</div>';return;}
  $("cartItems").innerHTML=state.cart.map((id,i)=>{const p=STORE_CONFIG.products.find(x=>x.id===id);return `<div class="cart-line"><div><b>${escapeHtml(p.name)}</b><small>${escapeHtml(p.categoryName)} · ${escapeHtml(p.price)}</small></div><button class="remove-item" data-remove="${i}">حذف</button></div>`;}).join("");
}
function openCart(){updateCart();$("cartDrawer").classList.add("open");$("drawerBackdrop").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeCart(){ $("cartDrawer").classList.remove("open");$("drawerBackdrop").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");if(!$('checkoutModal').classList.contains('open'))document.body.style.overflow=""; }
function openCheckout(){
  if(!state.cart.length){showToast("أضف بوتًا واحدًا على الأقل أولًا");return;}
  const items=state.cart.map(id=>STORE_CONFIG.products.find(p=>p.id===id));
  $("checkoutOrderPreview").innerHTML=`<b>ملخص طلبك</b><br>${items.map((p,i)=>`${i+1}. ${escapeHtml(p.name)} — ${escapeHtml(p.price)}`).join("<br>")}`;
  $("checkoutError").hidden=true;$("checkoutFormView").hidden=false;$("checkoutSuccessView").hidden=true;
  closeCart();$("checkoutModal").classList.add("open");$("checkoutModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
  setTimeout(()=>$("customerName").focus(),50);
}
function closeCheckout(){
  if(state.submitting)return;
  $("checkoutModal").classList.remove("open");$("checkoutModal").setAttribute("aria-hidden","true");document.body.style.overflow="";
}
productGrid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=b.dataset.add;if(!state.cart.includes(id)){state.cart.push(id);showToast("تمت إضافة البوت إلى طلباتك");}else showToast("هذا البوت موجود في قائمة طلباتك");updateCart();});
$("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;state.cart.splice(Number(b.dataset.remove),1);updateCart();});
$("openCart").addEventListener("click",openCart);$("closeCart").addEventListener("click",closeCart);$("drawerBackdrop").addEventListener("click",closeCart);
$("sendOrder").addEventListener("click",openCheckout);
$("closeCheckout").addEventListener("click",closeCheckout);
$("finishCheckout").addEventListener("click",closeCheckout);
$("checkoutModal").addEventListener("click",e=>{if(e.target.matches("[data-close-checkout]"))closeCheckout();});
$("checkoutForm").addEventListener("submit",async e=>{
  e.preventDefault();
  if(state.submitting||!state.cart.length)return;
  const customerName=$("customerName").value.trim();
  const discordContact=$("discordContact").value.trim();
  const notes=$("orderNotes").value.trim();
  if(!customerName||!discordContact){$("checkoutError").textContent="يرجى تعبئة الاسم ووسيلة التواصل في ديسكورد.";$("checkoutError").hidden=false;return;}
  const items=state.cart.map(id=>STORE_CONFIG.products.find(p=>p.id===id)).filter(Boolean).map(p=>({id:p.id,name:p.name,category:p.categoryName,price:p.price}));
  if(!items.length){$("checkoutError").textContent="قائمة الطلب فارغة. أعد إضافة المنتجات وحاول مرة أخرى.";$("checkoutError").hidden=false;return;}
  state.submitting=true;const button=$("confirmOrder");button.disabled=true;button.innerHTML='جارٍ إرسال طلبك...';$("checkoutError").hidden=true;
  try{
    const response=await fetch(`${STORE_CONFIG.apiBaseUrl}/api/orders`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({customerName,discordContact,notes,items})
    });
    const result=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(result.error||"تعذر إرسال الطلب. حاول مرة أخرى أو تواصل معنا عبر الديسكورد.");
    $("successOrderId").textContent=result.orderId||"تم التسجيل";
    const invite=$("discordInviteLink");
    if(result.inviteUrl){invite.href=result.inviteUrl;invite.hidden=false;}else{invite.hidden=true;}
    $("checkoutFormView").hidden=true;$("checkoutSuccessView").hidden=false;
    state.cart=[];$("orderNotes").value="";updateCart();
  }catch(error){
    $("checkoutError").textContent=error.message||"حدث خطأ أثناء إرسال الطلب.";$("checkoutError").hidden=false;
  }finally{
    state.submitting=false;button.disabled=false;button.innerHTML='تأكيد وإرسال الطلب <span>←</span>';
  }
});
$("searchInput").addEventListener("input",e=>{state.query=e.target.value;renderProducts();});
$("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;state.filter=b.dataset.filter;document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("selected",x===b));renderProducts();});
$("menuToggle").addEventListener("click",()=>$ ("mainNav").classList.toggle("open"));
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",()=>$ ("mainNav").classList.remove("open")));
$("sortButton").addEventListener("click",()=>{state.filter="all";state.query="";$("searchInput").value="";document.querySelectorAll(".filter-chip").forEach(x=>x.classList.toggle("selected",x.dataset.filter==="all"));renderProducts();showToast("تم عرض جميع المنتجات");});
renderProducts();updateCart();
