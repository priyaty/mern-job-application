import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";
import { debouncer } from "@/utils/debouncer";
import { fetchData } from "@/utils/fetch-data";
import { kebabToCamelCase } from "@/utils/functions";
import { useCallback, useEffect, useState } from "react";

interface FilterType {
  [key: string]: string[]
}

export const useJobListingTemplate = () => {
  const [data, setData] = useState<JobCardDataProps[]>([]);
  const [filteredData, setFilteredData] = useState<JobCardDataProps[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [ jobFilters, setJobFilters ] = useState<FilterType>({});
  const [ isResultsFound, setIsResultsFound ] = useState<boolean>(true);

  useEffect(() => {
    fetchData("/api/jobs-mock")
      .then((jobData) => {
        setData(jobData);
        setFilteredData(jobData);        
      })
      .catch((error) => {
        // TODO: if an error is thrown, do something. or show an error message
        // console.log("error in setting");
        
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const resetFilters = () => {
    setFilteredData(data)
  }

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const searchQuery = e.target.value.toLowerCase();

    if(data.length > 0){
    
      const newFilteredData = data.filter((item) => {        
        if(item.companyName.toLowerCase().includes(searchQuery) || item.role.toLowerCase().includes(searchQuery)){
          return item
        }
      })
  
      setFilteredData(newFilteredData)
    }
  }, [data])

  const debouncedSearch = debouncer(handleSearch, 400);

  const handleOnKeyStroke = (e: React.ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(e)
  }

  const setFilters = (filterId: string) => {
    setJobFilters(prevState => ({...prevState, [filterId]: []}));
  }

  const handleFilteredItems = (filterItems: string[], filterId: string) => {
    const selectedFilterValues = {...jobFilters, [filterId]: filterItems};
    setJobFilters((prevState) => ({...prevState, [filterId]: filterItems}));
    let filteredDataItems = data;
    let isFirst = true;
    let isMatch = true;
    let filtersSelected = false;
    let dataToFilter: JobCardDataProps[] = [];

    // 1 - filter the original data based on the filterItems
    
    for(let key in selectedFilterValues){

      let selectedFiltersArr = selectedFilterValues[key];
      
      if(selectedFiltersArr.length > 0){
        if(isFirst){
          dataToFilter = data;
          isFirst = false;
        }

        const filterName: string = kebabToCamelCase(key);
        filteredDataItems = dataToFilter.filter((item: any) => {
    
          for(let i = 0; i < selectedFiltersArr.length; i++){
            if(item[filterName] === selectedFiltersArr[i]){
              isMatch = isMatch || true;
              return true
            }else{
              isMatch = isMatch || false;
            }
          }          
    
          return false
        });

        dataToFilter = filteredDataItems;
        filtersSelected = filtersSelected || true;
      }else{        
        isMatch = isMatch || false;
        filtersSelected = filtersSelected || false;
      }
    }
    
    if(filtersSelected){
      setIsResultsFound(dataToFilter.length > 0)
      setFilteredData(dataToFilter);
    }else{
      setIsResultsFound(true);
      setFilteredData(data)
    }
  }

  return {
    isLoading,
    filteredData,
    handleOnKeyStroke,
    handleFilteredItems,
    setFilters,
    isResultsFound,
    resetFilters
  };
};
