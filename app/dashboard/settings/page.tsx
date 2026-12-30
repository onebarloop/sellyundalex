import { getCurrentUser } from '@/src/lib/session';
import SettingsForm from './SettingsForm';

export default async function Page() {
  const user = await getCurrentUser();
  return (
    <div>
      <h1 className="mb-2 font-bold">Settings</h1>
      <SettingsForm user={user} />
    </div>
  );
}
