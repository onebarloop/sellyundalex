import SpendingForm from './components/SpendingForm';
import Header from './components/Header';
import { ViewTransition, Suspense } from 'react';
import Toast from '@/src/components/Toast';
export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid h-dvh grid-rows-[auto_1fr] pb-0">
      <Header />
      <ViewTransition
        default="none"
        update={{ 'dashboard-page': 'dashboard-page', default: 'none' }}
      >
        <Suspense>
          <main className="overflow-auto px-4">{children}</main>
        </Suspense>
      </ViewTransition>
      <SpendingForm />
      <Toast />
    </div>
  );
}
