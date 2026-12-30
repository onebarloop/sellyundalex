import MonthlyExpenses from './MonthlyExpenses';
import { totalsAndUsersPerMonth } from '@/src/db/queries';

export default async function Page() {
  const totals = await totalsAndUsersPerMonth();

  return <MonthlyExpenses data={totals} />;
}
