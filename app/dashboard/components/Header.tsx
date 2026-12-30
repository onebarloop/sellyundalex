import Nav from './Nav';

import { LogOut, Settings, Heart } from 'lucide-react';
import { logout } from '@/src/actions/auth';
import Button from '@/src/components/Button';
import { verifySession } from '@/src/lib/session';
import Link from 'next/link';
import { Suspense } from 'react';
import { getUserData } from '@/src/db/queries';

export default function Header() {
  return (
    <header className="bg-background p-4 text-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <Link
          className="text-foreground/50 flex items-center gap-1"
          href="/dashboard/settings"
          transitionTypes={['dashboard-page']}
        >
          <Suspense>
            <Welcome />
          </Suspense>
          <Settings size={16} />
        </Link>

        <Button
          className="flex items-center gap-2 border-none p-0"
          onClick={logout}
        >
          <LogOut size={16} />
        </Button>
      </div>
      <Nav />
    </header>
  );
}

async function Welcome() {
  const { username, userId } = await verifySession();
  const user = await getUserData(userId);
  return (
    <div className="flex items-center gap-2">
      <Heart fill={user.color} />
      <span className="text-sm">Hallo {username}</span>
    </div>
  );
}
