// for admin only

import React from "react";
import { useRouter } from "next/router";
import { JobDetailTemplate } from "@/components/templates/job-detail-template";
import axios from "axios";
import { baseURL } from "@/utils/constant";

const JobDetails = () => {
  const router = useRouter();
  const { id } = router.query;
  const jobId = id as string;

  const handleJobData = async (data: any) => {
    console.log('data', data);

    try {
      const response = await axios.put(`${baseURL}/api/v1/jobs/${id}`, data);
      const responseData = response.data;

      console.log('updated data received', responseData)
    } catch (error) {
      console.error('update failed', error)
    }
  }

  return <JobDetailTemplate id={jobId} handleUpdatedJob={handleJobData} />;
};

// export default withAuth(JobDetails, ['admin']);
export default JobDetails;
