import { PageTransition } from '@/components/layouts/page-transition'
import JobListingTemplate from '@/components/templates/job-listing-tempate'
import React from 'react'

// TODO: Filter for the skills as well

const JobListing = () => {
  return (
    <PageTransition>
      <JobListingTemplate />
    </PageTransition>
  )
}

export default JobListing