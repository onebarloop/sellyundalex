import { Suspense } from 'react';
import { verifySession } from '@/src/lib/session';
import Invoice from './Invoice';
import { totalsAndUsersPerMonth } from '@/src/db/queries';

export default function Page() {
  return (
    <Suspense fallback={<p className="p-2 text-sm">Lade Abrechnungen...</p>}>
      <AbrechnungContent />
    </Suspense>
  );
}

async function AbrechnungContent() {
  await verifySession();

  const totals = await totalsAndUsersPerMonth();

  return (
    <ul className="flex flex-col gap-4">
      {totals.map((month) => (
        <Invoice key={month.month} month={month} />
      ))}
    </ul>
  );
}
