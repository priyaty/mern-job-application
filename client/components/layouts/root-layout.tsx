import { ReactNode, useEffect } from "react";
import Header from "@/components/organisms/header";
import { useScreenType } from "@/hook/useScreenType";
import { useAuth } from "@/context/authContext";
import Loader from "@/components/atoms/loader";

interface LayoutProps {
    children: ReactNode;
    showHeader: boolean;
}
 
const Layout: React.FC<LayoutProps> = ({ children, showHeader }) => {

  const screenType = useScreenType();

  const { handleScreenType, loading, updateLoading } = useAuth();

  useEffect(() => {
    if(screenType !== null){
      handleScreenType(screenType)
    }
  }, [screenType])

    return (
      <>
        {
          loading && <Loader />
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