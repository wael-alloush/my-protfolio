/** الأسواق المستهدفة في النصوص وبيانات النشاط. */
export const markets = {
  focus: "السعودية وسوريا",
  general: "والعالم العربي",
  saudiCities: ["الرياض", "جدة", "الدمام"] as const,
  syriaCities: ["دمشق", "حلب", "اللاذقية"] as const,
  remoteNote: "التنفيذ عن بُعد مع اتفاق مكتوب عبر واتساب",
} as const;

export function marketsPhrase() {
  return `${markets.focus} ${markets.general}`;
}

export function citiesPhrase() {
  return [...markets.saudiCities, ...markets.syriaCities].join(" و");
}

/** جملة قصيرة للوصف التعريفي والبطل. */
export function audienceSentence() {
  return `أعمل مع أنشطة في ${markets.focus} ${markets.general}، خصوصاً ${citiesPhrase()} وغيرها، و${markets.remoteNote}.`;
}
