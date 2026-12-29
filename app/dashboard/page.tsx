import { Suspense } from 'react';
import { verifySession } from '@/src/lib/session';
import Spendings from './components/Spendings';
import { spendingsWithSpender } from '@/src/db/queries';

export default function DashboardPage() {
  return (
    <Suspense fallback={<p className="p-2 text-sm">Lade Ausgaben...</p>}>
      <DashboardContent />
    </Suspense>
  );
}

async function DashboardContent() {
  const { username } = await verifySession();
  const spendings = await spendingsWithSpender();

  return <Spendings spendings={spendings} userName={username} />;
}
