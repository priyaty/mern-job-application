import { fetchData } from "@/utils/fetch-data";
import { Inter } from "next/font/google";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {

  const handleApiCall = async () => {
    fetchData('/api/jobs-mock').then(data => {
      console.log('fetched data', data);
    }).catch(error => {
      console.log('error', error);
    })
  }

  return (
    <>
      <h1 className="h1">Welcome to Jobsy</h1>
      <Link href="/login">Login</Link>
      <br />
      <br />
      <Link href="/register">Register</Link>
      <button onClick={handleApiCall}>Hit API</button>
    </>
  );
}
