import {getRequestConfig} from 'next-intl/server';
 
// Can be imported from a shared config
const locales = ['en', 'fr', 'es', 'ar'];
 
export default getRequestConfig(async ({locale}) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) {
    // Optionally, you can redirect to a default locale or show a 404 page.
    // For now, we'll just log an error and proceed with a default.
    console.error(`Invalid locale: ${locale}. Defaulting to 'en'.`);
    locale = 'en';
  }
 
  return {
    messages: (await import(`./messages/${locale}.json`)).default
  };
});
