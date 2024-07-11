import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";
import { debouncer } from "@/utils/debouncer";
import { fetchData } from "@/utils/fetch-data";
import { useCallback, useEffect, useState } from "react";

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

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const searchQuery = e.target.value.toLowerCase();
    
    const newFilteredData = data.filter((item) => {
      if(item.companyName.toLowerCase().includes(searchQuery) || item.role.toLowerCase().includes(searchQuery)){
        return item
      }
    })

    setFilteredData(newFilteredData)
  }

  const debouncedSearch = useCallback(debouncer(handleSearch, 400), []);

  const handleOnKeyStroke = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e)
  }

  const handleFilteredItems = (items: string[]) => {
    let newDataSet: {}[] = [];
    
    if(items.length === 0){
      setFilteredData(data);
    }else{
      const newFilteredData = data.filter((item) => {
        for(let i = 0; i < items.length; i++){
          if(item.jobType === items[i]){
            newDataSet.push(item);
            return true;
          }
        }
        return false; 
      });
  
      setFilteredData(newFilteredData)
    }

  }

  return {
    isLoading,
    filteredData,
    handleOnKeyStroke,
    handleFilteredItems
  };
};
