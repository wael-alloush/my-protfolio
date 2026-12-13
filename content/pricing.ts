/** أسعار وائل العلوش. مقال التكلفة وبيانات الأسئلة وصفحات الخدمات تقرأ من هنا. */
export const marketPricing = {
  asOf: "2026",
  disclaimer:
    "هذه نطاقات أسعار وائل العلوش. الرقم النهائي يُكتب عبر واتساب بعد تحديد الصفحات واللغة والمحتوى، وقد يختلف إذا اختلف نطاق العمل.",
  projects: [
    {
      name: "صفحة هبوط",
      low: 750,
      high: 1500,
      note: "التصميم، ونص الصفحة، وهل ترتبط بقياس الحملة",
    },
    {
      name: "موقع صغير",
      low: 1500,
      high: 3000,
      note: "عدد الصفحات، ومن يكتب المحتوى",
    },
    {
      name: "موقع بلغتين",
      low: 2000,
      high: 3500,
      note: "اللغة الثانية وما يُترجم من الصفحات",
    },
    {
      name: "متجر أو نظام مخصص",
      low: 5000,
      high: 30000,
      note: "المنتجات أو وظائف النظام، والدفع، وحسابات العملاء",
    },
  ],
  annual: [
    {
      name: "تجديد النطاق",
      low: 40,
      high: 200,
      note: "يختلف بين com و sa والامتدادات الأخرى",
    },
    {
      name: "الاستضافة",
      low: 250,
      high: 1500,
      note: "استضافة موقع تعريفي، وترتفع مع المتجر أو الترافيك العالي",
    },
  ],
} as const;

export function sarRange(low: number, high: number) {
  const format = (value: number) => value.toLocaleString("en-US");
  return `${format(low)}–${format(high)} ر.س`;
}

export function marketPricingSummary() {
  const lines = marketPricing.projects
    .map((item) => `${item.name} بين ${sarRange(item.low, item.high)}`)
    .join("، ");
  return `أسعار وائل العلوش: ${lines}. ${marketPricing.disclaimer}`;
}
