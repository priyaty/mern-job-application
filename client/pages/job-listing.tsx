import { PageTransition } from "@/components/layouts/page-transition";
import JobListingTemplate from "@/components/templates/job-listing-tempate";
import { useAuth } from "@/context/authContext";
import { checkToken } from "@/server-functions/checkToken";
import { GetServerSideProps } from "next";
import Head from "next/head";
import React, { useEffect } from "react";

// TODO: Filter for the skills as well

interface JobListingProps {
  isTokenValid: boolean;
}

const JobListing: React.FC<JobListingProps> = ({ isTokenValid } ) => {

  const { setTokenValidity } = useAuth();

  useEffect(() => {
    setTokenValidity(isTokenValid)
  }, [])

  return (
    <>
      <Head>
        <title>Job Listing page</title>
      </Head>
      <PageTransition>
        <JobListingTemplate />
      </PageTransition>
    </>
  );
};

// export const getServerSideProps: GetServerSideProps = async (context) => {
//   return checkToken(context);
// };

export const getServerSideProps: GetServerSideProps = checkToken;

export default JobListing;
