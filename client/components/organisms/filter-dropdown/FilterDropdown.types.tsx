export interface FilterDropdownProps {
  id: string;
  filterName: string;
  className?: string;
  handleSelectedSet: (selectedFilterItems: string[], id: string) => void;
  data: {
    [key: string]: string;
  };
  handleSetFilters: (id: string) => void;
  isClearAll?: boolean;
  isDropdownClosed?: boolean;
}
