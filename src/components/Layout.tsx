import React from 'react';
import type { PropsWithChildren } from 'react';
import Header from './Header';
import Footer from './Footer';

type LayoutProps = PropsWithChildren & {
  active?: string;
};

const Layout: React.FC<LayoutProps> = ({ children, active }) => {
  return (
    <div className="page-wraper">
      <Header active={active} />
      <div className="page-content fullwidth">{children}</div>
      <Footer />
    </div>
  );
};

export default Layout;
