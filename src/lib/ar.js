// All Arabic texts of the app live here, not inside the screens.
// Adding English later = adding a similar file, without touching the screens.
export const ar = {
  nav: 'التنقل الرئيسي',
  tabs: {
    home: 'الرئيسية',
    path: 'المسار',
    review: 'المراجعة',
    library: 'المكتبة',
    me: 'أنا'
  },
  screens: {
    home: {
      title: 'الرئيسية',
      body: 'ستظهر هنا مهامك اليومية وسلسلة أيام تعلّمك.'
    },
    path: {
      title: 'المسار',
      body: 'ستظهر هنا خريطة التعلّم بوحداتها ودروسها.'
    },
    review: {
      title: 'المراجعة',
      body: 'ستظهر هنا المفاهيم التي تحتاج إلى مراجعة.'
    },
    library: {
      title: 'المكتبة',
      body: 'ستظهر هنا المصطلحات والمفاهيم المحفوظة.'
    },
    me: {
      title: 'أنا',
      body: 'ستظهر هنا إنجازاتك وشهاداتك وإعداداتك.'
    }
  },
  settings: {
    storageTitle: 'مكان حفظ تقدّمك',
    storageSqlite: 'قاعدة بيانات SQLite على جهازك',
    storageBrowser: 'تخزين المتصفح (مؤقت)'
  },
  path: {
    course: 'الكورس',
    unit: 'الوحدة',
    start: 'ابدأ',
    unavailable: 'قريباً',
    locked: 'يفتح بعد إنهاء الدرس السابق'
  },
  // Short label above the title of each explanation step.
  kinds: {
    intro: 'مقدمة',
    definition: 'تعريف',
    why: 'لماذا؟',
    analogy: 'تشبيه',
    example: 'مثال',
    walkthrough: 'شرح',
    misconception: 'فكرة خاطئة',
    mistake: 'خطأ شائع',
    recap: 'ملخص'
  },
  lesson: {
    close: 'إغلاق الدرس',
    next: 'التالي',
    back: 'السابق',
    finish: 'إنهاء الشرح',
    backToPath: 'العودة إلى المسار',
    deeper: 'اشرح لي أعمق',
    output: 'الناتج',
    missing: 'هذا الدرس غير متاح حالياً.',
    start: 'بداية موفقة، خذ وقتك ولا تستعجل.',
    halfway: 'أنت في منتصف الدرس، استمر!',
    lastStep: 'الخطوة الأخيرة في الشرح. بعدها الأسئلة.',
    phaseSteps: 'الشرح',
    phaseQuestions: 'الأسئلة',
    phaseResult: 'النتيجة'
  },
  exercise: {
    check: 'تحقق',
    hint: 'أريد تلميحاً',
    hintLabel: 'تلميح:',
    next: 'التالي',
    showResult: 'عرض النتيجة',
    situation: 'الموقف',
    correct: 'إجابة صحيحة.',
    firstTry: 'ممتاز، من أول محاولة!',
    correctLater: 'أحسنت، وصلت إلى الإجابة الصحيحة.',
    wrong: 'ليست الإجابة الصحيحة بعد.',
    wrongTryAgain: 'فكّر مرة أخرى وجرّب.',
    revealed: 'لا بأس. الإجابة الصحيحة ظاهرة الآن، اقرأ الشرح جيداً.',
    explain: 'الشرح:',
    yes: 'صح',
    no: 'خطأ',
    orderHint: 'اضغط على الخطوات بالترتيب الصحيح. واضغط على خطوة في ترتيبك لإزالتها.',
    yourOrder: 'ترتيبك',
    available: 'الخطوات المتاحة',
    correctOrder: 'الترتيب الصحيح',
    matchHint: 'اضغط عنصراً من العمود الأول، ثم اضغط ما يناسبه من العمود الثاني. واضغط عنصراً موصولاً لفكّ وصله.',
    correctPairs: 'التوصيل الصحيح'
  },
  result: {
    kind: 'النتيجة',
    title: 'أحسنت! أنهيت أسئلة الدرس',
    scoreAll: 'ممتاز! فهمت الدرس فهماً جيداً.',
    scoreMost: 'جيد جداً. راجع الأسئلة التي احتجت فيها إلى محاولة ثانية.',
    scoreFew: 'لا بأس، الفهم يأتي بالتكرار. يمكنك العودة وقراءة الدرس مرة أخرى.',
    concepts: 'المفاهيم في هذا الدرس',
    conceptGood: 'فهمتها',
    conceptReview: 'للمراجعة',
    tryIt: 'جرّب بنفسك',
    afterTrying: 'بعد أن تجرّب، اقرأ هذه الملاحظة',
    finish: 'إنهاء الدرس'
  }
};

export const scoreText = (n, total) => `أجبت صح من أول محاولة على ${n} من ${total}`;
