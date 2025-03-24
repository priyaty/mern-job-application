import { ReactNode, useEffect } from "react";
import Header from "../organisms/header";
import { useScreenType } from "@/hook/useScreenType";
import { useAuth } from "@/context/authContext";

interface LayoutProps {
    children: ReactNode;
    showHeader: boolean;
}
 
const Layout: React.FC<LayoutProps> = ({ children, showHeader }) => {

  const screenType = useScreenType();
  // console.log(screenType); // Outputs: 'mobile', 'tablet', or 'desktop'

  const { handleScreenType } = useAuth();

  useEffect(() => {
    if(screenType !== null){
      handleScreenType(screenType)
    }
  }, [screenType])

    return (
      <>
        {showHeader && <Header />}
        <main>{children}</main>
      </>
    );
  }
  
  export default Layout;