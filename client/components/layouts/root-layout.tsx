import { ReactNode } from "react";
import Header from "../organisms/header/Header";

interface LayoutProps {
    children: ReactNode;
}
 
const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
      <>
        <Header />
        <main>{children}</main>
      </>
    );
  }
  
  export default Layout;