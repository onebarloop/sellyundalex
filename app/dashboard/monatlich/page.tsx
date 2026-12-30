import MonthlyExpenses from './MonthlyExpenses';
import { totalsAndUsersPerMonth } from '@/src/db/queries';
import { getCurrentUser } from '@/src/lib/session';

export default async function Page() {
  await getCurrentUser();
  const totals = await totalsAndUsersPerMonth();

  return <MonthlyExpenses data={totals} />;
}
