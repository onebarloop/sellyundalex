import { Suspense } from 'react';
import { verifySession } from '@/src/lib/session';
import { totalsByMonthAndType } from '@/src/db/queries';

import MonthTypeTotal from './MonthTypeTotals';

export default function Page() {
  return (
    <Suspense fallback={<p className="p-2 text-sm">Lade Statistik...</p>}>
      <StatisticsContent />
    </Suspense>
  );
}

async function StatisticsContent() {
  await verifySession();

  const data = await totalsByMonthAndType();

  return (
    <div className="grid grid-cols-2 justify-center gap-2 text-sm">
      <MonthTypeTotal data={data} />
    </div>
  );
}
