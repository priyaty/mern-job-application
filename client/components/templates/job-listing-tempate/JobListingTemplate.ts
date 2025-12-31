import { RefObject, useCallback, useEffect, useReducer } from "react";
import { FilterType, jobListingInitialState, jobListingReducer } from "./JobListingTemplate.state";
import { baseURL, messageWaitTime } from "@/utils/constant";
import axios from "axios";
import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";
import { useAuth } from "@/context/authContext";
import { useResize } from "@/hook/useResize";

export const useJobListingTemplate = (loader: RefObject<HTMLDivElement>, mainFilterRef: RefObject<HTMLDivElement>) => {
  const [state, dispatch] = useReducer(jobListingReducer, jobListingInitialState);
  const { data, isLoading, jobFilters, queryParam, isResultsFound, resetFilters, toggleMoreFilters, defaultHeight, page, hasMore, disableSearch, totalMoreFiltersSelected, errorMessage } = state;

  const limit = "4";

  const { screenType } = useAuth();

  const clearSearch = useCallback(() => {
    // reset the filters
    // console.log("jobFilters['searchQuery']", jobFilters['searchQuery'])
    if(totalMoreFiltersSelected > 0 || jobFilters['searchQuery'].length > 0){
      const jobFilterArr = {...jobFilters};
      for(let key in jobFilterArr){
        if(key === 'searchQuery'){
          jobFilterArr[key] = "";
        }else {
          if(jobFilterArr[key].length > 0){
            jobFilterArr[key] = []
          }
        }
      }
  
      dispatch({ type: 'set-data', payload: [] });
      dispatch({ type: 'set-is-loading', payload: true })
      dispatch({ type: 'set-job-filters', payload: jobFilterArr })
      dispatch({ type: 'set-results-found', payload: true })
      dispatch({ type: 'reset-filters', payload: true });
      dispatch({ type: 'set-disable-search', payload: true });
  
      setTimeout(() => {
        dispatch({ type: 'reset-filters', payload: false })
      }, 10);
  
      handleFetchData({}, 1);
    }

    if(screenType !== 'desktop') {
      closeMoreFilters();
    }

    // reset the isResultFound = true
    // reset filteredData = data
  }, [jobFilters, disableSearch, screenType, totalMoreFiltersSelected]);

  const clearSearchQuery = useCallback(() => {
    if(jobFilters['searchQuery'].length > 0) {
      const jobFilterArr = {...jobFilters};
      jobFilterArr['searchQuery'] = "";

      // console.log('jobFilterArr', jobFilterArr)

      dispatch({ type: 'set-job-filters', payload: jobFilterArr })
    }
  }, [jobFilters])


  const handleQueryConversion = () => {
    const query: FilterType = {
      ...(jobFilters.searchQuery && { searchQuery: jobFilters.searchQuery as string }),
      ...(jobFilters.locationType.length && { locationType: [jobFilters.locationType as string[]].join(",") }),
      ...(jobFilters.employmentType.length && { employmentType: [jobFilters.employmentType as string[]].join(",") }),
      ...(jobFilters.topSkills.length && { topSkills: [jobFilters.topSkills as string[]].join(",") }),
      ...(jobFilters.seniorityLevel.length && { seniorityLevel: [jobFilters.seniorityLevel as string[]].join(",") }),
    }

    return query;
  }

  const handleFetchData = useCallback((queryPram: FilterType, page: number, data: JobCardDataProps[] = []) => {
    axios.get(`${baseURL}/api/v1/jobs`, { params: { ...queryPram, page, limit } })
    .then(response => {
      const jobsDataReceived = response.data.jobs;
      const isMore = response.data.hasMore;

      dispatch({ type: 'set-data', payload: [...data, ...jobsDataReceived] })
      dispatch({ type: 'set-has-more', payload: isMore });

      if(jobsDataReceived.length === 0){
        dispatch({ type: 'set-results-found', payload: false })
      }else {
        dispatch({ type: 'set-results-found', payload: true })
      }

      dispatch({ type: 'set-error-message', payload: "" })
    })
    .catch(error => {
      // console.log('fetch error', error);
      dispatch({ type: 'set-error-message', payload: error.message })
    })
    .finally(() => {
      dispatch({ type: 'set-is-loading', payload: false })
    });
  }, [queryParam])

  const handleSearch = useCallback(async () => {
    if(!disableSearch){
      const totalFilterSelected = Object.keys(jobFilters).filter(item => jobFilters[item].length > 0);
        if(totalFilterSelected.length > 0){
          dispatch({ type: 'set-data', payload: [] });
          dispatch({ type: 'set-is-loading', payload: true });
          dispatch({ type: 'set-disable-search', payload: true });
          const resultQuery = handleQueryConversion();
          handleFetchData(resultQuery, 1)
          dispatch({ type: 'set-page', payload: 1 })
        }
    }

    if(screenType !== 'desktop') {
      if(toggleMoreFilters) {
        closeMoreFilters();
      }
    }
    
  }, [jobFilters, hasMore, disableSearch, screenType, toggleMoreFilters])

  const handleOnKeyStroke = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    let inputValue = e.target.value;
    if(inputValue.trim().length > 0) {
      dispatch({ type: 'set-job-filters', payload: {...jobFilters, searchQuery: inputValue} });
    }else {
      dispatch({ type: 'set-job-filters', payload: {...jobFilters, searchQuery: ""} })
    }
  }, [jobFilters])

  const handleFilteredItems = (filterItems: string[], filterId: string) => {
    dispatch({ type: 'set-job-filters', payload: {...jobFilters, [filterId]: filterItems} })
  }

  const handleSearchOnEnterPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if(e.key === 'Enter'){
      if(jobFilters.searchQuery.length > 0){
        handleSearch();
      }
    }
  }

  const handleMoreFilterToggle = () => {
    dispatch({ type: 'toggle-more-filters', payload: !toggleMoreFilters })
  }

  const closeMoreFilters = () => {
    dispatch({ type: 'toggle-more-filters', payload: false })
  }

  const loadMoreCards = useCallback(() => {
    dispatch({ type: 'set-page', payload: page + 1 });
    dispatch({ type: 'set-is-loading', payload: true })
  }, [page]);

  const windowSize = useResize(closeMoreFilters, 200);

  useEffect(() => {
    const searchDisabled = Object.keys(jobFilters).every((key) => jobFilters[key].length === 0);

    const totalFilters = Object.keys(jobFilters).filter(key => {
      if(key !== 'searchQuery') return jobFilters[key].length > 0;
      else return 0;
    }).length;

    dispatch({ type: 'set-total-more-filters-selected', payload: totalFilters })
    dispatch({ type: 'set-disable-search', payload: searchDisabled });

  }, [jobFilters])

  useEffect(() => {
    if(hasMore) {
      const resultQuery = handleQueryConversion();
      handleFetchData(resultQuery, page, data);
    }

    if(mainFilterRef.current){
      if(screenType === 'desktop'){
        dispatch({ type: 'set-default-filter-height', payload: mainFilterRef.current.scrollHeight })
      }else {
        mainFilterRef.current.removeAttribute('style') 
      }
    }
  }, [page, queryParam, screenType]);

  useEffect(() => {
    if(mainFilterRef.current){
      if(screenType === 'desktop'){
        if(toggleMoreFilters){
          mainFilterRef.current.style.height = defaultHeight+'px';
        }else{
          mainFilterRef.current.style.height = 0+'px';
        }
      }
    } 
  }, [toggleMoreFilters, jobFilters.searchQuery, screenType]);

  useEffect(() => {
    if(errorMessage !== "") {
      const timeout = setTimeout(() => {
        dispatch({ type: 'set-error-message', payload: "" })
      }, messageWaitTime);

      return () => clearTimeout(timeout); // Cleanup the timeout
    }
  }, [errorMessage])

  // Infinite scroll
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
    handleOnKeyStroke,
    handleFilteredItems,
    isResultsFound,
    clearSearch,
    handleSearch,
    resetFilters,
    handleSearchOnEnterPress,
    handleMoreFilterToggle,
    toggleMoreFilters,
    hasMore,
    loadMoreCards,
    jobFilters,
    data,
    disableSearch,
    windowSize,
    totalMoreFiltersSelected,
    clearSearchQuery,
    errorMessage
  };
};
