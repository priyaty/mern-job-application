// for admin only

import { PageTransition } from '@/components/layouts/page-transition';
import AddJobTemplate from '@/components/templates/add-job-template';
import withAuth from '@/hoc/withAuth';
// import { checkToken } from '@/server-functions/checkToken';
import { GenericObjectType } from '@/types/generic.types';
import { baseURL, messageWaitTime } from '@/utils/constant';
// import { GetServerSideProps } from 'next';
import Head from 'next/head';
import React, { useEffect, useState } from 'react'

const JobAdd = () => {
  const [ requestStatus, setRequestStatus ] = useState<{
      status?: number;
      message?: string;
      errors?: GenericObjectType[] | string;
    }>({});

  const handleSubmitJob = async (data: any) => {
    
    // if there is no internet connection
    if (!navigator.onLine) {
      setRequestStatus({
        status: 100,
        errors: 'connection error',
        message:'Connection Error. Please check your connection.'
      })
      return;
    }

    // if connection is available
    try {
      let token = localStorage.getItem("accessToken");
      const response = await fetch(`${baseURL}/api/v1/jobs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          "Authorization": `Bearer ${token}`
        },
        credentials: 'include',
        body: JSON.stringify(data)
      });

      const responseData = await response.json();
      
      if(!response.ok){
        if(responseData.errors) {
          setRequestStatus({
            status: response.status,
            errors: responseData.errors
          })
        }else {
          setRequestStatus({
            status: response.status,
            errors: "some error", 
            message: responseData.msg
          })
        }

        return;
      }
          
      setRequestStatus({
        status: response.status,
        message: responseData.msg
      })
    } catch (error) {
      // console.log('error', error);

      setRequestStatus({
          status: 400,
          errors: error as string
      })
    }
  }

  useEffect(() => {
    if (requestStatus.errors || requestStatus.message || requestStatus.status) {
      const timeout = setTimeout(() => {
        setRequestStatus({});
      }, messageWaitTime);
  
      return () => clearTimeout(timeout); // Cleanup the timeout
    }
  }, [requestStatus.errors, requestStatus.message, requestStatus.status]);

  return (
    <>
        <Head>
            <title>Add job</title>
        </Head>
        <PageTransition>
          <AddJobTemplate handleSubmit={handleSubmitJob} response={requestStatus} />
        </PageTransition>
    </>
  )
}

// export const getServerSideProps: GetServerSideProps = checkToken;

export default withAuth(JobAdd, ['admin']);