import { Suspense } from 'react';
import { verifySession } from '@/src/lib/session';
import SettingsForm from './SettingsForm';

export default function Page() {
  return (
    <Suspense fallback={<p className="p-2 text-sm">Lade Einstellungen...</p>}>
      <SettingsContent />
    </Suspense>
  );
}

async function SettingsContent() {
  await verifySession();
  return (
    <div>
      <h1 className="mb-2 font-bold">Settings</h1>
      <SettingsForm />
    </div>
  );
}
