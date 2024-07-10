import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";
import { fetchData } from "@/utils/fetch-data";
import { useEffect, useState } from "react";

export const useJobListingTemplate = () => {
    const [ data, setData ] = useState<JobCardDataProps[]>([]);
  const [ isLoading, setIsLoading ] = useState<boolean>(true);

  useEffect(() => {
    fetchData('/api/jobs-mock').then(data => {
      setData(data);
    }).catch(error => {
      // TODO: if an error is thrown, do something. or show an error message
    }).finally(() => {
      setIsLoading(false)
    })
  }, [])

    return {
        data,
        isLoading
    }
}