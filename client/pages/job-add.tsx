// for admin only

import { PageTransition } from '@/components/layouts/page-transition';
import AddJobTemplate from '@/components/templates/add-job-template';
import withAuth from '@/hoc/withAuth';
import { GenericObjectType } from '@/types/generic.types';
import { baseURL } from '@/utils/constant';
import axios, { AxiosError } from 'axios';
// import withAuth from '@/hoc/withAuth'
import Head from 'next/head';
import React, { useState } from 'react'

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
    // axios.post(`${baseURL}/api/v1/jobs`, dataToBeSent, {
    //   headers: {
    //     'Content-Type': 'application/json'
    //   }
    // })
    // .then(response => {

    //   // show success message
    //   setRequestStatus({
    //     status: response.status,
    //     message: response.data.msg
    //   })

    //   // router.push('/login')
    // })
    // .catch(error => {
    //   setRequestStatus({
    //     status: error.response.status,
    //     errors: error.response.data.errors,
    //   })
    // })
    try {
      const response = await fetch(`${baseURL}/api/v1/jobs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(data)
      });
  
      if(!response.ok) throw new Error('could not add the new job');
      
      const responseData = await response.json();
    
      setRequestStatus({
        status: response.status,
        message: responseData.msg
      })
    } catch (error) {
      setRequestStatus({
          status: 400,
          errors: error as string,
      })
    }
  }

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

export default withAuth(JobAdd, ['admin']);