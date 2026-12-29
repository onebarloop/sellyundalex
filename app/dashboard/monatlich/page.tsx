import { Suspense } from 'react';
import { verifySession } from '@/src/lib/session';
import MonthlyExpenses from './MonthlyExpenses';
import { totalsAndUsersPerMonth } from '@/src/db/queries';

export default function Page() {
  return (
    <Suspense
      fallback={<p className="p-2 text-sm">Lade monatliche Ausgaben...</p>}
    >
      <MonthlyExpensesContent />
    </Suspense>
  );
}

async function MonthlyExpensesContent() {
  await verifySession();

  const totals = await totalsAndUsersPerMonth();

  return <MonthlyExpenses data={totals} />;
}
