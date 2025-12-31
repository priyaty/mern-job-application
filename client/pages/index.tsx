import { PageTransition } from "@/components/layouts/page-transition";
import JobListingTemplate from "@/components/templates/job-listing-tempate";
import { useTokenValidity } from "@/hook/useTokenValidity";
import Head from "next/head";
import React from "react";

const JobListing = () => {

  useTokenValidity();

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

// export const getServerSideProps: GetServerSideProps = checkToken;

export default JobListing;
