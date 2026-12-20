export type EntryType = 'ussd' | 'intent';

export interface EngineerEntry {
  id: string;
  type: EntryType;
  titleAr: string;
  descAr: string;
  /** USSD/MMI code, e.g. *#*#3646633#*#* */
  code?: string;
  /** Android intent component for direct launch */
  component?: { packageName: string; className: string };
  processors: string[];
  brands: string[];
  dangerLevel: 'safe' | 'caution' | 'danger';
}

export const PROCESSORS = [
  'MediaTek (MTK)',
  'Qualcomm Snapdragon',
  'Unisoc (Spreadtrum)',
  'Samsung Exynos',
  'HiSilicon Kirin',
] as const;

export const BRANDS = [
  'Samsung',
  'Xiaomi / Redmi / POCO',
  'Oppo / Realme / OnePlus',
  'Vivo / iQOO',
  'Infinix / Tecno / Itel',
  'Huawei / Honor',
  'Motorola',
  'Sony',
  'LG',
  'جميع الهواتف',
] as const;

export const ENTRIES: EngineerEntry[] = [
  // ================= MediaTek =================
  {
    id: 'mtk-engineer',
    type: 'ussd',
    titleAr: 'قائمة المهندس (MediaTek)',
    descAr: 'القائمة الرئيسية لوضع المهندس في معالجات MTK. تتيح الوصول إلى اختبارات الشاشة والكاميرا والشبكة ومعايرة الاستشعار. استخدمها بحذر شديد.',
    code: '*#*#3646633#*#*',
    processors: ['MediaTek (MTK)'],
    brands: ['Infinix / Tecno / Itel', 'Oppo / Realme / OnePlus', 'Xiaomi / Redmi / POCO', 'جميع الهواتف'],
    dangerLevel: 'danger',
  },
  {
    id: 'mtk-intent',
    type: 'intent',
    titleAr: 'فتح مباشر: com.mediatek.engineermode',
    descAr: 'محاولة فتح نشاط قائمة المهندس مباشرة عبر نظام أندرويد بدون كود الاتصال. قد تكون محظورة في بعض الأنظمة.',
    component: { packageName: 'com.mediatek.engineermode', className: 'com.mediatek.engineermode.EngineerMode' },
    processors: ['MediaTek (MTK)'],
    brands: ['Infinix / Tecno / Itel', 'Oppo / Realme / OnePlus'],
    dangerLevel: 'caution',
  },
  {
    id: 'mtk-em-2',
    type: 'intent',
    titleAr: 'فتح مباشر: EngineerMode (بديل)',
    descAr: 'مسار بديل لقائمة المهندس في بعض أجهزة MTK القديمة.',
    component: { packageName: 'com.mediatek.engineermode', className: 'com.mediatek.engineermode.emmi.EmmI' },
    processors: ['MediaTek (MTK)'],
    brands: ['Infinix / Tecno / Itel'],
    dangerLevel: 'caution',
  },

  // ================= Android Testing (All phones) =================
  {
    id: 'testing-4636',
    type: 'ussd',
    titleAr: 'قائمة الاختبارات العامة (جميع الهواتف)',
    descAr: 'معلومات الهاتف والبطارية وسجل الاستخدام وشبكة Wi-Fi. آمن للاستعمال، يعرض معلومات فقط دون تعديل.',
    code: '*#*#4636#*#*',
    processors: ['MediaTek (MTK)', 'Qualcomm Snapdragon', 'Unisoc (Spreadtrum)', 'Samsung Exynos', 'HiSilicon Kirin'],
    brands: ['Samsung', 'Xiaomi / Redmi / POCO', 'Oppo / Realme / OnePlus', 'Vivo / iQOO', 'Infinix / Tecno / Itel', 'Huawei / Honor', 'Motorola', 'Sony', 'LG', 'جميع الهواتف'],
    dangerLevel: 'safe',
  },
  {
    id: 'testing-intent',
    type: 'intent',
    titleAr: 'فتح مباشر: TestingSettings',
    descAr: 'فتح نشاط قائمة الاختبارات (Testing) مباشرة عبر الإعدادات. مكافئ للكود *#*#4636#*#*.',
    component: { packageName: 'com.android.settings', className: 'com.android.settings.TestingSettings' },
    processors: ['MediaTek (MTK)', 'Qualcomm Snapdragon', 'Unisoc (Spreadtrum)', 'Samsung Exynos', 'HiSilicon Kirin'],
    brands: ['جميع الهواتف'],
    dangerLevel: 'safe',
  },

  // ================= Samsung =================
  {
    id: 'sam-0',
    type: 'ussd',
    titleAr: 'لوحة تشخيص Samsung الشاملة',
    descAr: 'اختبار الشاشة واللمس والحساسات والكاميرا والفلاش والاهتزاز والمكبر. آمن للاختبار، لا يغير أي إعدادات.',
    code: '*#0*#',
    processors: ['Samsung Exynos', 'Qualcomm Snapdragon'],
    brands: ['Samsung'],
    dangerLevel: 'safe',
  },
  {
    id: 'sam-0011',
    type: 'ussd',
    titleAr: 'حالة شبكة Samsung (Service Mode)',
    descAr: 'يعرض حالة المودم وسرعة الشبكة (GSM/UMTS/LTE) ودرجة الحرارة. للفحص فقط، لا تغيّر أي إعداد.',
    code: '*#0011#',
    processors: ['Samsung Exynos', 'Qualcomm Snapdragon'],
    brands: ['Samsung'],
    dangerLevel: 'caution',
  },
  {
    id: 'sam-2683662',
    type: 'ussd',
    titleAr: 'إعدادات MTK المتقدمة (Samsung)',
    descAr: 'في أجهزة Samsung ذات معالج MTK (مثل بعض الفئات الاقتصادية)، يفتح إعدادات الشبكة المتقدمة. لا تعديل بدون خبرة.',
    code: '*#2683662#',
    processors: ['MediaTek (MTK)', 'Samsung Exynos'],
    brands: ['Samsung'],
    dangerLevel: 'danger',
  },
  {
    id: 'sam-9900',
    type: 'ussd',
    titleAr: 'وضع SysDump (Samsung)',
    descAr: 'تشغيل/إيقاف وضع تفريغ النظام لالتقاط سجلات النظام. استخدمه فقط عند الفحص المتقدم.',
    code: '*#9900#',
    processors: ['Samsung Exynos', 'Qualcomm Snapdragon'],
    brands: ['Samsung'],
    dangerLevel: 'caution',
  },
  {
    id: 'sam-7788',
    type: 'ussd',
    titleAr: 'قائمة USB / Ethernet (Samsung)',
    descAr: 'ضبط اتصال USB أو Ethernet في أجهزة Samsung. يجب أن يبقى على الوضع الافتراضي للمستخدم العادي.',
    code: '*#7284#',
    processors: ['Samsung Exynos', 'Qualcomm Snapdragon'],
    brands: ['Samsung'],
    dangerLevel: 'caution',
  },

  // ================= Xiaomi =================
  {
    id: 'xiaomi-cit',
    type: 'ussd',
    titleAr: 'قائمة اختبار العتاد CIT (Xiaomi)',
    descAr: 'اختبار المكونات في هواتف Xiaomi / Redmi / POCO: الشاشة، البصمة، الكاميرا، الراديو، البطارية، الاستشعارات.',
    code: '*#*#6484#*#*',
    processors: ['Qualcomm Snapdragon', 'MediaTek (MTK)'],
    brands: ['Xiaomi / Redmi / POCO'],
    dangerLevel: 'safe',
  },
  {
    id: 'xiaomi-64663',
    type: 'ussd',
    titleAr: 'اختبار العتاد (بديل) (Xiaomi)',
    descAr: 'كود بديل لقائمة CIT في بعض إصدارات MIUI. يعطي نفس نتائج الاختبار.',
    code: '*#*#64663#*#*',
    processors: ['Qualcomm Snapdragon', 'MediaTek (MTK)'],
    brands: ['Xiaomi / Redmi / POCO'],
    dangerLevel: 'safe',
  },
  {
    id: 'xiaomi-miui',
    type: 'ussd',
    titleAr: 'إصدار MIUI ونظام التشغيل',
    descAr: 'يعرض إصدار MIUI/Android المثبت. معلومات فقط، آمن تمامًا.',
    code: '*#*#1472365#*#*',
    processors: ['Qualcomm Snapdragon'],
    brands: ['Xiaomi / Redmi / POCO'],
    dangerLevel: 'safe',
  },
  {
    id: 'xiaomi-gps',
    type: 'ussd',
    titleAr: 'اختبار GPS (Xiaomi)',
    descAr: 'قائمة اختبار تحديد الموقع في هواتف Xiaomi. مفيد عند الفحص بعد تغيير الشاشة.',
    code: '*#*#1472365#*#*',
    processors: ['Qualcomm Snapdragon', 'MediaTek (MTK)'],
    brands: ['Xiaomi / Redmi / POCO'],
    dangerLevel: 'safe',
  },

  // ================= Oppo / Realme / OnePlus =================
  {
    id: 'oppo-899',
    type: 'ussd',
    titleAr: 'قائمة المهندس (Oppo / Realme / OnePlus)',
    descAr: 'القائمة الرئيسية لوضع المهندس في أجهزة ColorOS / realme UI / OxygenOS. تحتوي على اختبارات العتاد وإعدادات الشبكة.',
    code: '*#899#',
    processors: ['MediaTek (MTK)', 'Qualcomm Snapdragon'],
    brands: ['Oppo / Realme / OnePlus'],
    dangerLevel: 'danger',
  },
  {
    id: 'oppo-800',
    type: 'ussd',
    titleAr: 'قائمة المهندس (بديل) (Oppo)',
    descAr: 'كود بديل لوضع المهندس في بعض أجهزة Oppo / Realme القديمة.',
    code: '*#800#',
    processors: ['MediaTek (MTK)', 'Qualcomm Snapdragon'],
    brands: ['Oppo / Realme / OnePlus'],
    dangerLevel: 'danger',
  },
  {
    id: 'oppo-870',
    type: 'ussd',
    titleAr: 'قائمة FQC / اختبار المصنع',
    descAr: 'فتح قائمة اختبار المصنع (FQC) للفحص الشامل للمكونات. آمن للفحص.',
    code: '*#870#',
    processors: ['MediaTek (MTK)', 'Qualcomm Snapdragon'],
    brands: ['Oppo / Realme / OnePlus'],
    dangerLevel: 'safe',
  },

  // ================= Vivo =================
  {
    id: 'vivo-558',
    type: 'ussd',
    titleAr: 'قائمة المهندس (Vivo)',
    descAr: 'قائمة الفحص في أجهزة Vivo / iQOO. تشمل اختبار الشاشة والحساسات والشبكة والبطارية.',
    code: '*#558#',
    processors: ['MediaTek (MTK)', 'Qualcomm Snapdragon'],
    brands: ['Vivo / iQOO'],
    dangerLevel: 'caution',
  },
  {
    id: 'vivo-4838',
    type: 'ussd',
    titleAr: 'قائمة الاختبار (بديل) (Vivo)',
    descAr: 'كود بديل لقائمة الاختبار في بعض إصدارات Funtouch OS.',
    code: '*#*#4838#*#*',
    processors: ['MediaTek (MTK)', 'Qualcomm Snapdragon'],
    brands: ['Vivo / iQOO'],
    dangerLevel: 'caution',
  },

  // ================= Infinix / Tecno / Itel (Transsion) =================
  {
    id: 'transsion-mtk',
    type: 'ussd',
    titleAr: 'قائمة المهندس (Infinix / Tecno / Itel)',
    descAr: 'معظم أجهزة Transsion تعمل بمعالجات MTK، لذا يعمل كود MTK الرئيسي هنا. الوصول إلى معايرة الشبكة والبطارية والاستشعارات.',
    code: '*#*#3646633#*#*',
    processors: ['MediaTek (MTK)'],
    brands: ['Infinix / Tecno / Itel'],
    dangerLevel: 'danger',
  },
  {
    id: 'transsion-carlcare',
    type: 'ussd',
    titleAr: 'قائمة Carlcare (Transsion)',
    descAr: 'قائمة مخصصة لمراكز الصيانة المعتمدة (Carlcare). الوصول إلى أدوات الفحص المتقدم.',
    code: '*#9646633#',
    processors: ['MediaTek (MTK)'],
    brands: ['Infinix / Tecno / Itel'],
    dangerLevel: 'danger',
  },

  // ================= Unisoc / Spreadtrum =================
  {
    id: 'spd-83781',
    type: 'ussd',
    titleAr: 'قائمة المهندس (Unisoc / Spreadtrum)',
    descAr: 'القائمة الرئيسية لمعالجات Unisoc / SPD. تُستخدم في أجهزة Infinix / Tecno / Itel الاقتصادية وبعض Samsung / Xiaomi الاقتصادية.',
    code: '*#*#83781#*#*',
    processors: ['Unisoc (Spreadtrum)'],
    brands: ['Infinix / Tecno / Itel', 'جميع الهواتف'],
    dangerLevel: 'danger',
  },
  {
    id: 'spd-83783',
    type: 'ussd',
    titleAr: 'اختبار النظام (Unisoc)',
    descAr: 'قائمة اختبار النظام في معالجات Unisoc / SPD.',
    code: '*#*#83783#*#*',
    processors: ['Unisoc (Spreadtrum)'],
    brands: ['Infinix / Tecno / Itel'],
    dangerLevel: 'caution',
  },

  // ================= Huawei / Honor =================
  {
    id: 'huawei-projectmenu',
    type: 'ussd',
    titleAr: 'قائمة المشروع (Huawei / Honor)',
    descAr: 'Project Menu في أجهزة Huawei / Honor. تحتوي على خطر عالٍ للتعديل، لا تغيّر خيار except بعد النسخ الاحتياطي الكامل.',
    code: '*#*#2846579#*#*',
    processors: ['HiSilicon Kirin'],
    brands: ['Huawei / Honor'],
    dangerLevel: 'danger',
  },
  {
    id: 'huawei-info',
    type: 'ussd',
    titleAr: 'معلومات الجهاز (Huawei)',
    descAr: 'عرض معلومات النظام والإصدار في هواتف Huawei / Honor.',
    code: '*#*#6130#*#*',
    processors: ['HiSilicon Kirin'],
    brands: ['Huawei / Honor'],
    dangerLevel: 'safe',
  },

  // ================= Qualcomm generic =================
  {
    id: 'qcom-778',
    type: 'ussd',
    titleAr: 'اختبار اللمس (Qualcomm)',
    descAr: 'اختبار دقة شاشة اللمس في بعض الأجهزة ذات معالج Qualcomm.',
    code: '*#778#',
    processors: ['Qualcomm Snapdragon'],
    brands: ['جميع الهواتف'],
    dangerLevel: 'safe',
  },
  {
    id: 'qcom-gps',
    type: 'ussd',
    titleAr: 'اختبار GPS (عام)',
    descAr: 'فتح قائمة اختبار GPS في معظم أجهزة أندرويد.',
    code: '*#*#1472365#*#*',
    processors: ['Qualcomm Snapdragon', 'MediaTek (MTK)'],
    brands: ['جميع الهواتف'],
    dangerLevel: 'safe',
  },
  {
    id: 'qcom-battery',
    type: 'ussd',
    titleAr: 'معلومات البطارية (عام)',
    descAr: 'عرض معلومات مفصلة عن البطارية والشحن.',
    code: '*#*#4636#*#*',
    processors: ['Qualcomm Snapdragon', 'MediaTek (MTK)', 'Unisoc (Spreadtrum)', 'Samsung Exynos', 'HiSilicon Kirin'],
    brands: ['جميع الهواتف'],
    dangerLevel: 'safe',
  },

  // ================= Motorola =================
  {
    id: 'moto-4636',
    type: 'ussd',
    titleAr: 'قائمة الاختبارات (Motorola)',
    descAr: 'قائمة الاختبارات العامة في أجهزة Motorola. تعرض معلومات الهاتف والبطارية والشبكة.',
    code: '*#*#4636#*#*',
    processors: ['Qualcomm Snapdragon'],
    brands: ['Motorola'],
    dangerLevel: 'safe',
  },
  {
    id: 'moto-2486',
    type: 'ussd',
    titleAr: 'معلومات الجهاز (Motorola)',
    descAr: 'عرض معلومات إضافية عن الجهاز والإصدار في هواتف Motorola.',
    code: '*#*#2486#*#*',
    processors: ['Qualcomm Snapdragon'],
    brands: ['Motorola'],
    dangerLevel: 'caution',
  },

  // ================= Sony =================
  {
    id: 'sony-service',
    type: 'ussd',
    titleAr: 'قائمة الخدمة (Sony)',
    descAr: 'فتح قائمة الخدمة في هواتف Sony Xperia. تحتوي على أدوات فحص العتاد.',
    code: '*#*#7378423#*#*',
    processors: ['Qualcomm Snapdragon'],
    brands: ['Sony'],
    dangerLevel: 'caution',
  },

  // ================= LG =================
  {
    id: 'lg-hidden',
    type: 'ussd',
    titleAr: 'القائمة المخفية (LG)',
    descAr: 'فتح القائمة المخفية في هواتف LG (في الأجهزة القديمة). تحتوي على أدوات فحص الشاشة والحساسات.',
    code: '3845#*855#',
    processors: ['Qualcomm Snapdragon'],
    brands: ['LG'],
    dangerLevel: 'caution',
  },
];

export const WARNING_AR =
  'تحذير: لا تُعدّل إعدادات RF / IMEI / NV أو أي معايرة داخل قوائم المهندس إلا إذا كنت فنيًا مؤهلاً. التعديل الخاطئ قد يُلغي ضمان الهاتف أو يُفقده الشبكة نهائيًا.';
