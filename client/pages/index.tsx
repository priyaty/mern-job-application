import { fetchData } from "@/utils/fetch-data";
import axios from "axios";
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

  const handleApiFetch = () => {
    const API_URL = process.env.BACKEND_PUBLIC_API_URL;

    // GET
    fetch('http://localhost:4000/api/v1/jobs?someQuery=hllowji')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
  }

  const handlePostRequest = () => {
    // axios.post('http://localhost:4000/api/v1/jobs', {
    //   companyName: 'lollypop',
    //   role: 'frontend developer'
    // })
    axios.post('http://localhost:4000/api/v1/jobs', {
      companyName: 'Google',
      location: 'USA',
      locationType: 'remote',
      employmentType: 'part-time',
      datePosted: '14 Jun 2024',
      topSkills: ['NodeJs', 'Express', 'React', 'Python'],
      salary: '$46/hr',
      role: 'Senior Backend Developer',
      seniorityLevel: 'senior'
    })
    .then(response => {
      console.log('success', response.data);
    })
    .catch(error => {
      console.error('Error:', error)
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
      <button onClick={handleApiFetch}>Fetch All Jobs</button>
      <button onClick={handlePostRequest}>Post a job Jobs</button>
    </>
  );
}
