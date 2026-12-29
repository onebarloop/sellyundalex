import SpendingForm from './components/SpendingForm';
import Header from './components/Header';
import { Suspense, ViewTransition } from 'react';

export default async function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid h-dvh grid-rows-[auto_1fr] pb-0">
      <Suspense>
        <Header />
        <ViewTransition
          default="none"
          update={{ 'dashboard-page': 'dashboard-page', default: 'none' }}
        >
          <main className="overflow-auto px-4">{children}</main>
        </ViewTransition>
        <SpendingForm />
      </Suspense>
    </div>
  );
}
