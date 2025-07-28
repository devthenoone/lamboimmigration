
'use client';

import { ReactNode } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import Header from '@/components/header';
import Footer from '@/components/footer';
import Chatbot from '@/components/chatbot';
import { Toaster } from '@/components/ui/toaster';

type Props = {
  children: ReactNode;
  messages: any;
  locale: string;
};

export default function Providers({ children, messages, locale }: Props) {
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <Chatbot />
      <Toaster />
    </NextIntlClientProvider>
  );
}
