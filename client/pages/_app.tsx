import "@/styles/reset.scss";
import "@/styles/global.scss";
import type { AppProps } from "next/app";
import Layout from "@/components/layouts/root-layout";
import { AuthProvider } from "@/context/authContext";
import { useRouter } from "next/router";
// import Header from "@/components/organisms/header";

export default function App({ Component, pageProps }: AppProps) {

  const router = useRouter();
  const noHeaderPages = [ '/login', '/register' ];

  return <AuthProvider>
    {/* <Header/> */}
    <Layout showHeader={!noHeaderPages.includes(router.pathname)}>
      <Component {...pageProps} />
    </Layout>
  </AuthProvider>
}
