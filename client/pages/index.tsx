import { Inter } from "next/font/google";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  return (
    <>
      <h1 className="h1">Welcome to Jobsy</h1>
      <Link href="/login">Login</Link>
      <br />
      <br />
      <Link href="/register">Register</Link>
    </>
  );
}
