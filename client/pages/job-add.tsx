// for admin only

import AddJobTemplate from '@/components/templates/add-job-template';
import withAuth from '@/hoc/withAuth'
import Head from 'next/head';
import React from 'react'

const JobAdd = () => {
  return (
    <>
        <Head>
            <title>Add job</title>
        </Head>
        <AddJobTemplate />
    </>
  )
}

// export default withAuth(JobAdd, ['admin']);
export default JobAdd;