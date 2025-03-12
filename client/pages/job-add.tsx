// for admin only

import AddJobTemplate from '@/components/templates/add-job-template';
import { GenericObjectType } from '@/types/generic.types';
import { baseURL } from '@/utils/constant';
import axios from 'axios';
// import withAuth from '@/hoc/withAuth'
import Head from 'next/head';
import React, { useState } from 'react'

const JobAdd = () => {
  const [ requestStatus, setRequestStatus ] = useState<{
      status?: number;
      message?: string;
      errors?: GenericObjectType[] | string;
    }>({});

  const handleSubmitJob = (data: any) => {
    console.log('data to be submitted to the server', data);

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
    axios.post(`${baseURL}/api/v1/jobs`, {
      data
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    })
    .then(response => {
      console.log('response', response)

      // show success message
      setRequestStatus({
        status: response.status,
        message: response.data.msg
      })

      // router.push('/login')
    })
    .catch(error => {
      console.log('error', error)
      // setRequestStatus({
      //   status: error.response.status,
      //   errors: error.response.data.errors,
      // })

    })
  }

  return (
    <>
        <Head>
            <title>Add job</title>
        </Head>
        <AddJobTemplate handleSubmit={handleSubmitJob} response={requestStatus} />
    </>
  )
}

// export default withAuth(JobAdd, ['admin']);
export default JobAdd;