import Footer from '@/components/shared/Footer';
import CustomerHeader from '@/components/shared/Header';
import { CartProvider } from './_context/CartContext';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <CartProvider>
      <div className="layout">
        <CustomerHeader />
        <div>{children}</div>
        <Footer />
      </div>
    </CartProvider>
  );
};
export default Layout;
