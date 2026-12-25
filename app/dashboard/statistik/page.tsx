import { verifySession } from '@/src/lib/session';
import { totalsByMonthAndType } from '@/src/db/queries';
import { toMonth, toCurrency } from '@/src/lib/utils';
import { spendingTypeEnum } from '@/src/db/schema';
import { getSpendingIcon } from '@/src/lib/spendingIcons';

export default async function Page() {
  await verifySession();

  const data = await totalsByMonthAndType();
  const months = new Set(data.map((d) => d.month));
  const totals = new Map(
    data.map(({ month, type, total }) => [`${type}:${month}`, total] as const),
  );

  return (
    <div className="grid grid-cols-2 justify-center gap-2 text-sm">
      {[...months].map((month) => (
        <div className="overflow-hidden rounded-md bg-mauve-200" key={month}>
          <h3 className="bg-mauve-300 p-3 py-2 font-bold">{toMonth(month)}</h3>
          <div className="space-y-2 p-3">
            {spendingTypeEnum.enumValues.map((type) => (
              <div className="flex items-center gap-4" key={type}>
                {getSpendingIcon(type, 16)}
                {toCurrency(totals.get(`${type}:${month}`) ?? 0)}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
