import { ReactNode } from 'react';
import HomeLayout from '../_components/home/HomeLayout';

interface HomeLayoutProps {
  children: ReactNode;
}
const Layout = ({ children }: HomeLayoutProps) => {
  return <HomeLayout>{children}</HomeLayout>;
};

export default Layout;
