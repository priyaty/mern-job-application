import React from 'react';
import { useRouter } from 'next/router';

const JobDetails = () => {
    const router = useRouter();
  const { id } = router.query;

  return (
    <div>JobDetails id: {id}</div>
  )
}

export default JobDetails;