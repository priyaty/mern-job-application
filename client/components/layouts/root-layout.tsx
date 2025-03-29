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

  const { handleScreenType, loading } = useAuth();

  useEffect(() => {
    if(screenType !== null){
      handleScreenType(screenType)
    }
  }, [screenType])

    return (
      <>
        {
          loading && <p>Page is loading</p>
        }
        {
          !loading && <>
            {showHeader && <Header />}
            <main>{children}</main>
          </>
        }
      </>
    );
  }
  
  export default Layout;