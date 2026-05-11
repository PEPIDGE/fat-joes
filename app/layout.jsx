import './globals.css';
import { Bebas_Neue, Inter } from 'next/font/google';
import SiteFooter from '@/components/site-footer';
import SiteHeader from '@/components/site-header';

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-display'
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body'
});

export const metadata = {
  title: {
    default: 'Fat Joes - Premium takeaway in Perth',
    template: '%s | Fat Joes'
  },
  description:
    'Fat Joes is a premium Perth takeaway with stacked burgers, handmade pizzas, loaded fries, shakes and late-night delivery.',
  metadataBase: new URL('https://fatjoes.local')
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${bebas.variable} ${inter.variable}`}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
