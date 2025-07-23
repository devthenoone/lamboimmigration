import {getRequestConfig} from 'next-intl/server';
 
// Can be imported from a shared config
const locales = ['en', 'fr', 'es', 'ar'];
 
export default getRequestConfig(async ({locale}) => {
  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) {
      // Assuming 'en' is the default locale
      const defaultLocale = 'en';
      return {
          messages: (await import(`./messages/${defaultLocale}.json`)).default
      }
  };
 
  return {
    messages: (await import(`./messages/${locale}.json`)).default
  };
});