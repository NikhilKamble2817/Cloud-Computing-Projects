import './globals.css';
import Header from '../components/Header';
import { AppProvider } from '../components/AppProvider';

export const metadata = {
  title: 'ShopSphere | Modern eCommerce',
  description: 'Production-ready eCommerce storefront with admin panel and checkout flow.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>
          <Header />
          <main className="mx-auto min-h-screen max-w-7xl px-4 py-6">{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
