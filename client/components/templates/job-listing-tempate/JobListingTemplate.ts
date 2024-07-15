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

  const handleFilteredItems = (filterItems: string[], filterId: string) => {
    const selectedFilterValues = {...jobFilters, [filterId]: filterItems};
    setJobFilters((prevState) => ({...prevState, [filterId]: filterItems}));
    // const dataToBeFiltered = filteredData.length === 0 ? [...data] : [...filteredData]
    let dataToBeFiltered;
    let filteredDataItems = data;
    let isFirst = true;
    let dataToFilter: JobCardDataProps[] = [];

    // 1 - filter the original data based on the filterItems
    // console.log(selectedFilterValues);
    
    for(let key in selectedFilterValues){

      let selectedFiltersArr = selectedFilterValues[key];
      // console.log(key, selectedFiltersArr);
      
      if(selectedFiltersArr.length > 0){
        console.log("isFirst", isFirst, filteredData);
        
        if(isFirst){
          // dataToBeFiltered = data;
          dataToFilter = data;
          isFirst = false;
        }

        const filterName: string = kebabToCamelCase(key);
        console.log("starting iteration with", key, selectedFilterValues[key], dataToBeFiltered);
        filteredDataItems = dataToFilter.filter((item: any) => {
    
          for(let i = 0; i < selectedFiltersArr.length; i++){
            console.log(filterName, item[filterName], selectedFiltersArr[i]);
            if(item[filterName] === selectedFiltersArr[i]){
              return true
            }
          }          
    
          return false
        });
        console.log(key, filteredDataItems, selectedFiltersArr, dataToBeFiltered);
        console.log("%cshould set state here to", "color: green;font-weight:bold;", filteredDataItems);

        dataToFilter = filteredDataItems;
      }
    }
    
    console.log("%cset after every iteration", "color:red", filteredDataItems);
    setFilteredData(dataToFilter);
    // console.log(filteredDataItems);
    // console.log("%cset state", "color: red");
    
    // setFilteredData(filteredDataItems)
  }

  useEffect(() => {
    console.log(filteredData);
    
  }, [filteredData])

  return {
    isLoading,
    filteredData,
    handleOnKeyStroke,
    handleFilteredItems,
    setFilters
  };
};
