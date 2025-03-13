import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";
import { kebabToCamelCase, normalizeSpaces } from "@/utils/functions";
import { RefObject, useCallback, useEffect, useReducer } from "react";
import { jobListingInitialState, jobListingReducer } from "./JobListingTemplate.state";
import { baseURL } from "@/utils/constant";
import axios from "axios";

export const useJobListingTemplate = (loader: RefObject<HTMLDivElement>, mainFilterRef: RefObject<HTMLDivElement>) => {
  const [state, dispatch] = useReducer(jobListingReducer, jobListingInitialState);
  const { data, filteredData, isLoading, jobFilters, isResultsFound, searchQueryValue, resetFilters, disableSearch, toggleMoreFilters, defaultHeight, page, hasMore } = state;

  const clearSearch = useCallback(() => {
    // reset the filters
    const jobFilterArr = {...jobFilters};
    for(let key in jobFilterArr){
      if(jobFilterArr[key].length > 0){
        jobFilterArr[key] = []
      }
    }

    dispatch({ type: 'set-job-filters', payload: jobFilterArr })
    dispatch({ type: 'set-search-query', payload: "" })
    dispatch({ type: 'set-filtered-data', payload: data })
    dispatch({ type: 'set-results-found', payload: true })
    dispatch({ type: 'reset-filters', payload: true })

    setTimeout(() => {
      dispatch({ type: 'reset-filters', payload: false })
    }, 10)

    // reset the isResultFound = true
    // reset filteredData = data
  }, [jobFilters, searchQueryValue])

  const handleFieldValueFilter = (fieldValue: string) => {
    let dataToFilter: JobCardDataProps[] = filteredData.length > 0 ? filteredData : data;
    
    if(fieldValue.length > 0){
      const fieldValueArr = normalizeSpaces(fieldValue).split(" ");
      let newFilteredData = data;

      if(dataToFilter.length > 0){
        let newFilteredArr: JobCardDataProps[] = []

        for(let i = 0; i < fieldValueArr.length; i++){
          
          newFilteredData = data.filter((item) => {
            if(item.companyName.toLowerCase().includes(fieldValueArr[i]) || item.role.toLowerCase().includes(fieldValueArr[i])){
              const existingItem = newFilteredArr.some(item2 => item2.id === item.id)              
              if(!existingItem){
                return item;
              }
            }
          })

          newFilteredArr.push(...newFilteredData);
        }        
    
        dispatch({ type: 'set-filtered-data', payload: newFilteredArr })
  
        return newFilteredArr;
      }
    }

    return null;
  }

  const handleSelectedFilterSearch = (newFilteredData: JobCardDataProps[]) => {
    let filteredDataItems = data;
    let isMatch = true;
    let filtersSelected = false;
    let dataToFilter: JobCardDataProps[] = newFilteredData.length > 0 ? newFilteredData : data;
    console.log(dataToFilter);
    
    // 1 - filter the original data based on the filterItems    
    for(let key in jobFilters){

      let selectedFiltersArr = jobFilters[key];
      
      if(selectedFiltersArr.length > 0){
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
      dispatch({ type: 'set-results-found', payload: dataToFilter.length > 0 })
      dispatch({ type: 'set-filtered-data', payload: dataToFilter })
    }else{
      dispatch({ type: 'set-results-found', payload: true })
      dispatch({ type: 'set-filtered-data', payload: data })
    }
  }

  const handleSearch = useCallback(() => {
    let dataFiltered: JobCardDataProps[] | null = null;

    // null - no search query entered
    // [] - invalid entry
    // [...] - some data filtered

    const totalFilterSelected = Object.keys(jobFilters).filter(item => jobFilters[item].length > 0)

    // if(searchQueryValue.length > 0 || totalFilterSelected.length > 0){
    //   setDisableSearch
    // }

    if(searchQueryValue.length > 0){
      dataFiltered = handleFieldValueFilter(searchQueryValue)
    }else{
      dataFiltered = null;
    }

    if(dataFiltered !== null && dataFiltered.length === 0){
      dispatch({ type: 'set-results-found', payload: false })
    }else{
    
      // search based on the filters selected
      
      if(totalFilterSelected.length > 0){
        if(dataFiltered !== null && dataFiltered.length > 0){
          handleSelectedFilterSearch(dataFiltered);
        }else{
          handleSelectedFilterSearch(data)
        }
      }
    }
  }, [searchQueryValue, jobFilters])

  const handleOnKeyStroke = (e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;
    
    if(searchQueryValue.length < 1){
      inputValue = inputValue.trim();
    }

    dispatch({ type: 'set-search-query', payload: inputValue })
  }

  const setFiltersObject = (filterId: string) => {
    // when the component is first mounted, check which filter categories are there and create an object based on that
    dispatch({ type: 'set-job-filters', payload: {...jobFilters, [filterId]: []} })
  }

  const handleFilteredItems = (filterItems: string[], filterId: string) => {
    dispatch({ type: 'set-job-filters', payload: {...jobFilters, [filterId]: filterItems} })
  }

  const handleSearchOnEnterPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if(e.key === 'Enter'){
      if(searchQueryValue.length > 0){
        handleSearch()
      }
    }
  }

  const handleMoreFilterToggle = () => {
    dispatch({ type: 'toggle-more-filters', payload: !toggleMoreFilters })
  }

  const loadMoreCards = () => {
    dispatch({ type: 'set-page', payload: page + 1 })
  }

  useEffect(() => {
    if(hasMore) {
      axios.get(`${baseURL}/api/v1/jobs?page=${page}`)
      .then(response => {
        const jobsDataReceived = response.data.jobs;
        const isMore = response.data.hasMore;
  
        dispatch({ type: 'set-data', payload: [...data, ...jobsDataReceived] })
        dispatch({ type: 'set-filtered-data', payload: [...filteredData, ...jobsDataReceived] });
        dispatch({ type: 'set-has-more', payload: isMore });

        console.log(isMore)
      })
      .catch(error => {
        console.log('fetch error', error)
      })
      .finally(() => {
        dispatch({ type: 'set-is-loading', payload: false })
      });
    }

    if(mainFilterRef.current){
      dispatch({ type: 'set-default-filter-height', payload: mainFilterRef.current.scrollHeight })
    }
  }, [page]);

  useEffect(() => {
    if(searchQueryValue.length > 0){
      dispatch({ type: 'disable-search', payload: false })
    }else{
      const totalFilterSelected = Object.keys(jobFilters).filter(item => jobFilters[item].length > 0);

      if(totalFilterSelected.length > 0){
        dispatch({ type: 'disable-search', payload: false })
      }else{
        dispatch({ type: 'disable-search', payload: true })
      }
    }
  }, [jobFilters, searchQueryValue])

  useEffect(() => {
    if(mainFilterRef.current){
      if(toggleMoreFilters){
        mainFilterRef.current.style.height = defaultHeight+'px';
      }else{
        mainFilterRef.current.style.height = 0+'px';
      }
    } 
  }, [toggleMoreFilters]);

  // useEffect(() => {
  //   const observer = new IntersectionObserver(enteries => {
  //     if(enteries[0].isIntersecting && hasMore) {
  //       dispatch({ type: 'set-page', payload: page + 1 })
  //     }
  //   }, { threshold: 1 });

  //   if(loader.current) observer.observe(loader.current);

  //   return () => observer.disconnect();
  // }, [hasMore])

  return {
    isLoading,
    filteredData,
    handleOnKeyStroke,
    handleFilteredItems,
    setFiltersObject,
    isResultsFound,
    clearSearch,
    handleSearch,
    searchQueryValue,
    resetFilters,
    disableSearch,
    handleSearchOnEnterPress,
    handleMoreFilterToggle,
    toggleMoreFilters,
    hasMore,
    loadMoreCards
  };
};
