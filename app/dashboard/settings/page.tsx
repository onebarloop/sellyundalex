import { verifySession } from '@/src/lib/session';
import SettingsForm from './SettingsForm';
import { getUserData } from '@/src/db/queries';

export default async function Page() {
  const { userId } = await verifySession();
  const user = await getUserData(userId);
  return (
    <div>
      <h1 className="mb-2 font-bold">Settings</h1>
      <SettingsForm user={user} />
    </div>
  );
}
