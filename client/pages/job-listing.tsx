import { PageTransition } from "@/components/layouts/page-transition";
import JobListingTemplate from "@/components/templates/job-listing-tempate";
import { useTokenValidity } from "@/hook/useTokenValidity";
import { checkToken } from "@/server-functions/checkToken";
import { GetServerSideProps } from "next";
import Head from "next/head";
import React from "react";

interface JobListingProps {
  isTokenValid: boolean;
}

const JobListing: React.FC<JobListingProps> = ({ isTokenValid } ) => {

  useTokenValidity(isTokenValid)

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

export const getServerSideProps: GetServerSideProps = checkToken;

export default JobListing;
