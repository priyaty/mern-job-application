import { baseURL } from "@/utils/constant";
import { fetchData } from "@/utils/fetch-data";
import axios from "axios";
import { Inter } from "next/font/google";
import Link from "next/link";
import { useRouter } from "next/router";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
  const router = useRouter();

  const handleApiCall = async () => {
    // fetchData("/api/jobs-mock")
    //   .then((data) => {
    //     console.log("fetched data", data);
    //   })
    //   .catch((error) => {
    //     console.log("error", error);
    //   });
    
    // axios.post(`${baseURL}/api/v1/jobs`, {
    //     companyName: 'Google',
    //     location: 'USA',
    //     locationType: 'remote',
    //     employmentType: 'full-time',
    //     topSkills: ['React', 'Next', 'TypeScript', 'JavaScript', 'SCSS'],
    //     salary: '$40/hr',
    //     role: 'Senior Frontend Developer',
    //     seniorityLevel: 'senior'
    // }).then((response) => {
    //     console.log("success", response.data);
    //   })
    //   .catch((error) => {
    //     console.error("Error:", error);
    //   });

    axios.get(`${baseURL}/api/v1/jobs`).then((response) => {
        console.log("success", response.data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  // const handleApiFetch = () => {
  //   const API_URL = process.env.BACKEND_PUBLIC_API_URL;

  //   // GET
  //   // fetch(`${baseURL}/api/v1/jobs`)
  //   //   .then((response) => response.json())
  //   //   .then((data) => cons(ole.log(data))
  //   //   .catch((error) => console.error("Error:", error));
  // };

  const handleLoginRequest = () => {
    // axios.post('http://localhost:4000/api/v1/user/login', {
    //   email: 'tanjiro@gmail.com',
    //   password: 'secret123'
    // })
    // .then(response => {
    //   console.log('FE response', response.data)
    // })
    // .catch(error => {
    //   console.error('FE Error', error)
    // })
    // login();
    router.push('/login')
  };

  const handlePostRequest = () => {
    // axios.post('http://localhost:4000/api/v1/jobs', {
    //   companyName: 'lollypop',
    //   role: 'frontend developer'
    // })
    // axios.post('http://localhost:4000/api/v1/jobs', {
    axios
      .post(`${baseURL}/api/v1/user/register`, {
        firstName: "Tanjiro",
        lastName: "Kamado",
        email: "tanjiro@gmail.com",
        password: "secret123",
        location: "japan",
        role: "swordsman",
      })
      .then((response) => {
        // console.log("success", response.data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };

  return (
    <>
      <h1 className="h1">Welcome to Jobsy</h1>
      <Link href="/login">Login</Link>
      <br />
      <br />
      <Link href="/register">Register</Link>
      {/* <button onClick={handleApiCall}>Hit API</button> */}
      {/* <button onClick={handleApiFetch}>Fetch All Jobs</button> */}
      <button onClick={handlePostRequest}>Register user</button>
      <button onClick={handleLoginRequest}>Login user</button>
      <br />
      <br />
      <Link href="/user-profile/tanjiro">{"Go to Tanjiro's profile"}</Link>
      <br />
      <br />
      <Link href="/job-update">{"Go to Job update page"}</Link>
      <Link href="/job-listing">{"Go to Job Listing page"}</Link>
    </>
  );
}