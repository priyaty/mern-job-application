import { ReactNode } from "react";
import Header from "../organisms/header";

interface LayoutProps {
    children: ReactNode;
    showHeader: boolean;
}
 
const Layout: React.FC<LayoutProps> = ({ children, showHeader }) => {
    return (
      <>
        {showHeader && <Header />}
        <main>{children}</main>
      </>
    );
  }
  
  export default Layout;