import { ReactNode, useEffect } from "react";
import Header from "../organisms/header";
import { useScreenType } from "@/hook/useScreenType";
import { useAuth } from "@/context/authContext";
import Loader from "../atoms/loader";
import { useRouter } from "next/router";

interface LayoutProps {
    children: ReactNode;
    showHeader: boolean;
}
 
const Layout: React.FC<LayoutProps> = ({ children, showHeader }) => {

  const screenType = useScreenType();
  // console.log(screenType); // Outputs: 'mobile', 'tablet', or 'desktop'

  const { handleScreenType, loading, updateLoading } = useAuth();

  const router = useRouter();

  useEffect(() => {
    router.events.on("routeChangeStart", () => updateLoading(true));
    // router.events.on("routeChangeComplete", () => updateLoading(false));
    // router.events.on("routeChangeError", () => updateLoading(false));

    return () => {
      router.events.off("routeChangeStart", updateLoading);
      // router.events.off("routeChangeComplete", updateLoading);
      // router.events.off("routeChangeError", updateLoading);
    };
  }, [router]);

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