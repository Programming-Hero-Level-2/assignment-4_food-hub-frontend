import Footer from '@/components/shared/Footer';
import CustomerHeader from '@/components/shared/Header';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="layout">
      <CustomerHeader />
      <div>{children}</div>
      <Footer />
    </div>
  );
};
export default Layout;
