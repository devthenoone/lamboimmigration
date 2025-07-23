import { redirect } from 'next/navigation';

// This is the root page of your site. It redirects to the default locale.
export default function RootPage() {
  redirect('/en');
}
