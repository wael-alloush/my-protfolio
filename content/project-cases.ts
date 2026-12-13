import type { ServiceSection } from "@/content/services";
import type { Project } from "@/lib/content";

type ProjectServiceLink = {
  href: string;
  label: string;
};

type ProjectCase = {
  /** يُستخدم في عنوان البحث وH1 فقط عندما تخلو لوحة التحكم من عنوان SEO. */
  seoTitle?: string;
  heading?: string;
  service: ProjectServiceLink;
  sections: ServiceSection[];
};

const websiteService: ProjectServiceLink = {
  href: "/services/corporate-websites",
  label: "تصميم موقع إلكتروني",
};

const projectCases: Record<string, ProjectCase> = {
  "dr-lateefa-alkharafi": {
    seoTitle: "موقع عيادة د. لطيفة الخرافي",
    heading: "موقع عيادة د. لطيفة الخرافي",
    service: websiteService,
    sections: [
      {
        title: "ماذا احتاجت العيادة؟",
        body: "عيادة تقويم أسنان في الكويت احتاجت موقعاً يعرض الخدمات والمؤهلات وحالات قبل وبعد، مع طريق مباشر لحجز استشارة.",
      },
      {
        title: "ماذا بُني؟",
        bullets: [
          "صفحات للخدمات والمؤهلات",
          "عرض حالات قبل وبعد",
          "حجز استشارة ونموذج تواصل",
          "تصميم يعمل على الجوال",
        ],
      },
      {
        title: "ما النتيجة؟",
        body: "الموقع منشور، ويستطيع الزائر مراجعة الخدمة وحجز استشارة من الصفحات نفسها.",
      },
    ],
  },
  "majed-alsaqebi": {
    seoTitle: "موقع مكتب محاماة ماجد الصقعبي في الرياض",
    heading: "موقع مكتب محاماة ماجد الصقعبي في الرياض",
    service: websiteService,
    sections: [
      {
        title: "ماذا احتاج المكتب؟",
        body: "مكتب محاماة في الرياض احتاج عرض الخدمات القانونية والسيرة المهنية، مع نموذج واضح لطلب استشارة.",
      },
      {
        title: "ماذا بُني؟",
        bullets: [
          "صفحات للخدمات القانونية",
          "سيرة مهنية",
          "آراء عملاء",
          "نموذج طلب استشارة",
        ],
      },
      {
        title: "ما النتيجة؟",
        body: "الزائر يفهم نطاق عمل المكتب ويصل إلى طلب الاستشارة من الموقع.",
      },
    ],
  },
  "al-bab-al-sharqi": {
    seoTitle: "موقع مطعم الباب الشرقي في الرياض",
    heading: "موقع مطعم الباب الشرقي في الرياض",
    service: websiteService,
    sections: [
      {
        title: "ماذا احتاج المطعم؟",
        body: "مطعم في الرياض احتاج قائمة يمكن تصفحها وحجز طاولة، مع واجهة بالعربية والإنجليزية.",
      },
      {
        title: "ماذا بُني؟",
        bullets: [
          "قائمة رقمية بتصنيفات",
          "حجز طاولة",
          "عرض الأطباق",
          "واجهة بالعربية والإنجليزية",
        ],
      },
      {
        title: "ما النتيجة؟",
        body: "القائمة والحجز منشوران على الموقع، باللغتين، دون الاعتماد على الاتصال فقط.",
      },
    ],
  },
  "jewel-financial-hub": {
    service: websiteService,
    sections: [
      {
        title: "ماذا احتاجت الشركة؟",
        body: "شركة جوهرة بيت الحلول المالية تنسّق بين العملاء والجهات التمويلية المعتمدة. كان المطلوب شرح الخدمة بوضوح، ثم إيصال الزائر إلى طلب استشارة بخطوات قليلة. الجمهور يشمل الأفراد وموظفي القطاعين الحكومي والخاص والمتقاعدين والمنشآت.",
      },
      {
        title: "ماذا بُني؟",
        bullets: [
          "صفحة رئيسية توجّه نحو طلب الاستشارة",
          "نموذج طلب استشارة مختصر",
          "عناصر توضح طبيعة الخدمة",
        ],
      },
      {
        title: "ما النتيجة؟",
        body: "الزائر يفهم دور الشركة في التنسيق التمويلي، ثم يرسل طلب الاستشارة من الصفحة نفسها.",
      },
    ],
  },
  "entertainment-center-management-system": {
    service: {
      href: "/contact",
      label: "طلب نظام مخصص",
    },
    sections: [
      {
        title: "ماذا احتاج المركز؟",
        body: "مركز ترفيهي وألعاب أطفال احتاج بديلاً عن التسجيل الورقي وحساب مدة اللعب يدوياً.",
      },
      {
        title: "ماذا بُني؟",
        bullets: [
          "إصدار الفواتير وتحديد عدد الأطفال ووقت الدخول",
          "احتساب مدة اللعب وتنبيه الموظفين عند انتهائها",
          "سجل عملاء برقم الجوال مع أرصدة وبرنامج ولاء",
          "تسجيل حضور الموظفين ولوحة للمتابعة",
        ],
      },
      {
        title: "ما النتيجة؟",
        body: "الاستقبال يسجّل الدخول والفاتورة ووقت اللعب من النظام، مع سجل للعملاء والموظفين في المكان نفسه.",
      },
    ],
  },
};

function serviceFromCategory(category: string): ProjectServiceLink | null {
  if (category === "موقع الكتروني متكامل") return websiteService;
  if (category === "صفحة هبوط") {
    return { href: "/services/landing-pages", label: "تصميم صفحة هبوط" };
  }
  if (category === "نظام مخصص") {
    return { href: "/contact", label: "طلب نظام مخصص" };
  }
  return null;
}

/** عنوان البحث والأقسام ورابط الخدمة. نص لوحة التحكم يبقى مقدَّماً على هذا الاحتياط. */
export function presentProject(project: Project) {
  const study = projectCases[project.slug];
  const hasSeoTitle = project.seoTitle.trim().length > 0;
  return {
    seoTitle: hasSeoTitle ? project.seoTitle : (study?.seoTitle ?? project.name),
    heading: hasSeoTitle ? project.name : (study?.heading ?? project.name),
    sections: project.sections.length > 0 ? project.sections : (study?.sections ?? []),
    service: study?.service ?? serviceFromCategory(project.category),
  };
}
