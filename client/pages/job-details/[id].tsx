// for admin only

import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { JobDetailTemplate } from "@/components/templates/job-detail-template";
import axios, { AxiosError } from "axios";
import { baseURL } from "@/utils/constant";
import { GenericObjectType } from "@/types/generic.types";
import { PageTransition } from "@/components/layouts/page-transition";
import Head from "next/head";
import withAuth from "@/hoc/withAuth";

const JobDetails = () => {
  const router = useRouter();
  const { id } = router.query;
  const jobId = id as string;

  const [requestStatus, setRequestStatus] = useState<{
    successMessage?: string;
    errorMessage?: string;
    errors?: GenericObjectType[] | string;
  }>({});

  const handleJobDelete = async (id: string) => {
    // if there is no internet connection
    if (!navigator.onLine) {
      setRequestStatus({
        errorMessage: "Connection Error. Please check your connection.",
      });
      return;
    }

    try {
      await axios.delete(`${baseURL}/api/v1/jobs/${id}`);

      // Redirect to the listing page after deleting the job
      router.push("/job-listing");
    } catch (error) {
      // console.log('there is some error', error)
      if (error) {
        const axiosError = error as AxiosError<{ msg: any }>; // ✅ Define response type

        setRequestStatus({
          errorMessage: axiosError?.response?.data?.msg,
        });
      }
      // console.error('update failed', error);
    }
  };

  const handleJobData = async (data: any) => {
    // if there is no internet connection
    if (!navigator.onLine) {
      setRequestStatus({
        errorMessage: "Connection Error. Please check your connection.",
      });
      return;
    }

    try {
      const response = await axios.put(`${baseURL}/api/v1/jobs/${id}`, data);
      const responseData = response.data;

      setRequestStatus({
        successMessage: responseData.msg,
      });
    } catch (error) {
      // console.log('there is some error', error)
      if (error) {
        const axiosError = error as AxiosError<{ errors: any }>; // ✅ Define response type

        setRequestStatus({
          errorMessage:
            "Failed to Update the Job. Please check the fields again.",
          errors: axiosError.response?.data?.errors,
        });
      }
      // console.error('update failed', error);
    }
  };

  return (
    <>
      <Head>
        <title>Job Details</title>
      </Head>
      <PageTransition>
        <JobDetailTemplate
          id={jobId}
          handleUpdatedJob={handleJobData}
          response={requestStatus}
          handleDeleteJob={handleJobDelete}
        />
        ;
      </PageTransition>
    </>
  );
};

// export default withAuth(JobDetails, ['admin']);
export default JobDetails;
