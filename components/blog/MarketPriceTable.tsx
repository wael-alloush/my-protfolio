import { marketPricing, sarRange } from "@/content/pricing";

function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto rounded-brand-lg border border-brand-border/70 bg-brand-surface/80">
      <table className="w-full min-w-[28rem] border-collapse text-sm sm:text-[0.9375rem]">
        <thead>
          <tr className="border-b border-brand-border bg-brand-card/50">
            {headers.map((header) => (
              <th
                key={header}
                className="px-4 py-3.5 text-start align-top text-sm font-bold leading-7 text-brand-cream"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-b border-brand-border/60 last:border-b-0">
              {row.map((cell, index) => (
                <td
                  key={`${row[0]}-${index}`}
                  className="px-4 py-3.5 text-start align-top font-light leading-7 text-brand-cream/78"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** جدول الأرقام في HTML مباشرة حتى يقرأه الزائر ومحركات البحث دون JavaScript. */
export function MarketPriceTable() {
  return (
    <div className="mb-10 space-y-6">
      <h2 className="text-h3 text-brand-cream sm:text-[1.5rem]">أسعار وائل العلوش</h2>
      <p className="leading-8 text-brand-text-soft">{marketPricing.disclaimer}</p>
      <Table
        headers={["نوع المشروع", "السعر", "ما يغيّر الرقم"]}
        rows={marketPricing.projects.map((item) => [
          item.name,
          sarRange(item.low, item.high),
          item.note,
        ])}
      />
      <h2 className="pt-2 text-h3 text-brand-cream sm:text-[1.5rem]">
        تكاليف تتجدد كل سنة
      </h2>
      <p className="leading-8 text-brand-text-soft">
        تجديد النطاق والاستضافة يُدفعان لجهة التسجيل والاستضافة، وهما خارج سعر التصميم.
      </p>
      <Table
        headers={["البند", "نطاق سنوي تقريبي", "ملاحظة"]}
        rows={marketPricing.annual.map((item) => [
          item.name,
          sarRange(item.low, item.high),
          item.note,
        ])}
      />
      <p className="leading-8 text-brand-text-soft">
        ضريبة القيمة المضافة 15% قد تُضاف حسب تسجيل الجهة. اسأل إن كان العرض شاملاً
        الضريبة، وما الذي يُدفع مرة واحدة وما الذي يتجدد.
      </p>
    </div>
  );
}
