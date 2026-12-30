import { TotalsAndUsersPerMonth } from '@/src/db/queries';
import { toCurrency, toMonth } from '@/src/lib/utils';

export default function Invoice({
  month,
}: {
  month: TotalsAndUsersPerMonth[number];
}) {
  const [debtor, creditor] = month.users.sort((a, b) => a.total - b.total);
  const debt = month.total / 2 - debtor.total;

  if (!creditor) {
    return;
  }

  return (
    <li className="overflow-hidden rounded-b-md">
      <h2 className="bg-mauve-300 p-2 font-bold">{toMonth(month.month)}</h2>
      <div
        className={`grid grid-cols-3 items-center bg-mauve-200 p-2`}
        style={{ borderBottomColor: debtor.color! }}
      >
        <span>{debtor.name}</span>
        <span className="justify-self-center underline">
          {toCurrency(debt)}
        </span>
        <span className="justify-self-end">{creditor.name}</span>
      </div>
      <div
        style={{
          background: `linear-gradient(to right, ${debtor.color}, ${creditor.color}  )`,
        }}
        className="h-2 w-full"
      ></div>
    </li>
  );
}
