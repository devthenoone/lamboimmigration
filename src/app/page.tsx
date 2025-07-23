
// This is the root page of your site. It redirects to the default locale.

import { redirect } from 'next/navigation';

export default function RootPage() {
  redirect('/en');
}
