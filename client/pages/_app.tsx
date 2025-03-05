import "@/styles/reset.scss";
import "@/styles/global.scss";
import type { AppProps } from "next/app";
import Layout from "@/components/layouts/root-layout";
import { AuthProvider } from "@/context/authContext";
import Header from "@/components/organisms/header";

export default function App({ Component, pageProps }: AppProps) {
  return <AuthProvider>
    <Header/>
    <Layout>
      <Component {...pageProps} />
    </Layout>
  </AuthProvider>
}
