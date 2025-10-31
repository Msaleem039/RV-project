import 'react-multi-carousel/lib/styles.css';
import './globals.css';
import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
 
import MainProvider from '@/hoc/MainProvider';
const montserrat = Montserrat({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'RV Sales - Sell Your RV with Zero Hassle | AI-Powered Consignment',
  description: 'Revolutionary AI-powered RV selling platform. Get your RV valued, listed, and sold faster with our cutting-edge technology. 15+ years experience.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
      <MainProvider>
          {children}
        </MainProvider>
      </body>
    </html>
  );
}