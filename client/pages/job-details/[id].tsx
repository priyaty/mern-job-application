// for admin only

import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { JobDetailTemplate } from "@/components/templates/job-detail-template";
import { AxiosError } from "axios";
import { baseURL, messageWaitTime } from "@/utils/constant";
import { GenericObjectType } from "@/types/generic.types";
import { PageTransition } from "@/components/layouts/page-transition";
import Head from "next/head";
import withAuth from "@/hoc/withAuth";
import Loader from "@/components/atoms/loader";
// import { checkToken } from "@/server-functions/checkToken";
// import { GetServerSideProps } from "next";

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
      let token = localStorage.getItem("accessToken");
      const response = await fetch(`${baseURL}/api/v1/jobs/${id}`, {
        method: 'DELETE',
        headers: { 'Content-type': 'application/json', "Authorization": `Bearer ${token}` },
        credentials: 'include'
      });

      if(!response.ok) {
        throw new Error('Job could not be deleted.')
      }

      setIsJobDeleted(true)
    } catch (error) {
      if (error) {
        const axiosError = error as AxiosError<{ msg: any }>; // ✅ Define response type

        setRequestStatus({
          errorMessage: axiosError?.response?.data?.msg,
        });
      }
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
      let token = localStorage.getItem("accessToken");
      const response = await fetch(`${baseURL}/api/v1/jobs/${id}`, {
          method: 'PUT',
          headers: {
              'Content-type': 'application/json',
              "Authorization": `Bearer ${token}`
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
      setRequestStatus({
        errorMessage: error as string
      });
    }
  };

  // TOOD: Might need a double check
  useEffect(() => {
    if (requestStatus.successMessage || requestStatus.errorMessage || requestStatus.errors) {
      const timeout = setTimeout(() => {
        setRequestStatus({});
      }, messageWaitTime);
  
      return () => clearTimeout(timeout); // Cleanup the timeout
    }
  }, [requestStatus.successMessage, requestStatus.errorMessage, requestStatus.errors]);

  if(!jobId) return <Loader />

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

// export const getServerSideProps: GetServerSideProps = checkToken;

export default withAuth(JobDetails, ['admin']);