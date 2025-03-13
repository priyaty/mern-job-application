import { PageTransition } from "@/components/layouts/page-transition";
import JobListingTemplate from "@/components/templates/job-listing-tempate";
import Head from "next/head";
import React from "react";

// TODO: Filter for the skills as well

const JobListing = () => {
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

export default JobListing;
