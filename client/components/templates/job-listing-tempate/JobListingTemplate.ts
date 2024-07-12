import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";
import { debouncer } from "@/utils/debouncer";
import { fetchData } from "@/utils/fetch-data";
import { useCallback, useEffect, useState } from "react";

interface FilterType {
  [key: string]: string[]
}

export const useJobListingTemplate = () => {
  const [data, setData] = useState<JobCardDataProps[]>([]);
  const [filteredData, setFilteredData] = useState<JobCardDataProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [ jobFilters, setJobFilters ] = useState<FilterType>({});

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

  const setFilters = (filterId: string) => {
    setJobFilters(prevState => ({...prevState, [filterId]: []}));
  }

  const handleFilteredItems = (filters: string[], filterId: string) => {
    // let newDataSet: {}[] = [];
    // console.log(selectedFilters[filterId]);
    
    // let selectedFiltersObj = {...selectedFilters};
    // selectedFiltersObj[filterId] = filters;

    // if(filters.length === 0){
    //   setFilteredData(data);
    // }else{
    //   const newFilteredData = data.filter((item) => {
    //     for(let i = 0; i < filters.length; i++){
    //       if(item.jobType === filters[i]){
    //         newDataSet.push(item);
    //         return true;
    //       }
    //     }
    //     return false; 
    //   });
  
    //   setFilteredData(newFilteredData)
    // }
    // const filterSet = {...jobFilters}
    
    // const newFilteredData = data.filter((item) => {
      
    // })
  }

  useEffect(() => {
    console.log(jobFilters);
  }, [jobFilters])

  return {
    isLoading,
    filteredData,
    handleOnKeyStroke,
    handleFilteredItems,
    setFilters
  };
};
