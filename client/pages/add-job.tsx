import AddJobTemplate from '@/components/templates/add-job-template'
import Head from 'next/head'
import React from 'react'

const AddJob = () => {
  return (
    <>
        <Head>
            <title>Add job</title>
        </Head>
        <AddJobTemplate />
    </>
  )
}

export default AddJob