import { JobCardDataProps } from "@/components/organisms/job-card/JobCard.types";

export interface FilterType {
    [key: string]: string[] | string;
  }

export type JobListingReducerState = {
    data: JobCardDataProps[];
    isLoading: boolean;
    jobFilters: FilterType;
    isResultsFound: boolean;
    resetFilters: boolean;
    disableSearch: boolean;
    toggleMoreFilters: boolean;
    defaultHeight: number;
    page: number;
    hasMore: boolean;
    queryParam: string;
    totalMoreFiltersSelected: number;
    errorMessage: string;
  };
  
  type Action =
    | { type: 'set-data', payload: JobCardDataProps[] }
    | { type: 'set-query-param', payload: string }
    | { type: 'set-is-loading', payload: boolean }
    | { type: 'set-job-filters', payload: FilterType }
    | { type: 'set-results-found', payload: boolean }
    | { type: 'reset-filters', payload: boolean }
    | { type: 'set-disable-search', payload: boolean }
    | { type: 'toggle-more-filters', payload: boolean }
    | { type: 'set-default-filter-height', payload: number }
    | { type: 'set-page', payload: number }
    | { type: 'set-total-more-filters-selected', payload: number }
    | { type: 'set-has-more'; payload: boolean }
    | { type: 'set-error-message'; payload: string };

export const jobListingReducer = (state: JobListingReducerState, action: Action): JobListingReducerState => {    
    switch(action.type){
        case 'set-data':
            return { ...state, data: action.payload };
        case 'set-is-loading':
            return { ...state, isLoading: action.payload }
        case 'set-query-param':
            return {...state, queryParam: action.payload};
        case 'set-job-filters':
            return { ...state, jobFilters: action.payload }
        case 'set-results-found':
            return { ...state, isResultsFound: action.payload }
        case 'reset-filters':
            return { ...state, resetFilters: action.payload }
        case 'set-disable-search':
            return { ...state, disableSearch: action.payload }
        case 'set-total-more-filters-selected':
            return { ...state, totalMoreFiltersSelected: action.payload }
        case 'toggle-more-filters':
            return { ...state, toggleMoreFilters: action.payload }
        case 'set-default-filter-height':
            return { ...state, defaultHeight: action.payload }
        case 'set-page':
            return { ...state, page: action.payload }
        case 'set-has-more':
            return { ...state, hasMore: action.payload }
        case 'set-error-message':
            return { ...state, errorMessage: action.payload }
        default:
            throw new Error('Unhandled action type');
    }
}

export const jobListingInitialState: JobListingReducerState = {
    data: [],
    isLoading: true,
    queryParam: "",
    jobFilters: {
        searchQuery: "",
        locationType: [],
        employmentType: [],
        topSkills: [],
        seniorityLevel: []
    },
    isResultsFound: true,
    resetFilters: false,
    disableSearch: true,
    toggleMoreFilters: false,
    defaultHeight: 0,
    page: 1,
    hasMore: true,
    totalMoreFiltersSelected: 0,
    errorMessage: ''
  };