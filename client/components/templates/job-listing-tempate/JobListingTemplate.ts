import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";
import { fetchData } from "@/utils/fetch-data";
import { useEffect, useState } from "react";

export const useJobListingTemplate = () => {
  const [data, setData] = useState<JobCardDataProps[]>([]);
  const [filteredData, setFilteredData] = useState<JobCardDataProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchData("/api/jobs-mock")
      .then((data) => {
        setData(data);
        setFilteredData(data)
      })
      .catch((error) => {
        // TODO: if an error is thrown, do something. or show an error message
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const handleOnKeyStroke = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchQuery = e.target.value.toLowerCase();
    
    const newFilteredData = data.filter((item) => {
      if(item.companyName.toLowerCase().includes(searchQuery) || item.role.toLowerCase().includes(searchQuery)){
        return item
      }
    })

    setFilteredData(newFilteredData)
  }

  return {
    isLoading,
    filteredData,
    handleOnKeyStroke
  };
};
