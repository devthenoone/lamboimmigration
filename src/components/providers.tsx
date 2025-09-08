'use client';

import { ReactNode } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Chatbot from '@/components/chatbot';
import { Toaster } from '@/components/ui/toaster';
import { usePathname } from 'next/navigation';
import { NextIntlClientProvider, useMessages } from 'next-intl';

type Props = {
  children: ReactNode;
};

export function Providers({ children }: Props) {
  const pathname = usePathname();
  const messages = useMessages();
  const locale = pathname.split('/')[1] || 'en';

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <Chatbot />
        <Toaster />
      </div>
    </NextIntlClientProvider>
  );
}
