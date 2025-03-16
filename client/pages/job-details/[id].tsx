// for admin only

import React, { useState } from "react";
import { useRouter } from "next/router";
import { JobDetailTemplate } from "@/components/templates/job-detail-template";
import { AxiosError } from "axios";
import { baseURL } from "@/utils/constant";
import { GenericObjectType } from "@/types/generic.types";
import { PageTransition } from "@/components/layouts/page-transition";
import Head from "next/head";

const JobDetails = () => {
  const router = useRouter();
  const { id } = router.query;
  const jobId = id as string;

  const [requestStatus, setRequestStatus] = useState<{
    successMessage?: string;
    errorMessage?: string;
    errors?: GenericObjectType[] | string;
  }>({});

  const [ isJobDeleted, setIsJobDeleted ] = useState<boolean>(false);

  const handleJobDelete = async (id: string) => {
    // if there is no internet connection
    if (!navigator.onLine) {
      setRequestStatus({
        errorMessage: "Connection Error. Please check your connection.",
      });
      return;
    }

    try {
      // await axios.delete(`${baseURL}/api/v1/jobs/${id}`);
      const response = await fetch(`${baseURL}/api/v1/jobs/${id}`, {
        method: 'DELETE',
        headers: { 'Content-type': 'application/json' },
        credentials: 'include'
      });

      if(!response.ok) {
        throw new Error('Job could not be deleted.')
      }

      // Redirect to the listing page after deleting the job
      // router.push("/job-listing");
      setIsJobDeleted(true)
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
      const response = await fetch(`${baseURL}/api/v1/jobs/${id}`, {
          method: 'PUT',
          headers: {
              'Content-type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify(data)
      });

      if(!response.ok){
        throw new Error('Job could not be updated.')
      }

      const responseData = await response.json();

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

  if(!jobId) return <h1>Loading job details page...</h1>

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
          jobDeleted={isJobDeleted}
        />
        ;
      </PageTransition>
    </>
  );
};

// export default withAuth(JobDetails, ['admin']);
export default JobDetails;
