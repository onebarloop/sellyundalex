import Invoice from './Invoice';
import { totalsAndUsersPerMonth } from '@/src/db/queries';
import { getCurrentUser } from '@/src/lib/session';

export default async function Page() {
  await getCurrentUser();
  const totals = await totalsAndUsersPerMonth();

  return (
    <ul className="flex flex-col gap-4">
      {totals.map((month) => (
        <Invoice key={month.month} month={month} />
      ))}
    </ul>
  );
}
