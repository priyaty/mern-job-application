import { GenericObjectType } from "@/types/generic.types";

export interface FilterDropdownProps {
  id: string;
  filterName: string;
  className?: string;
  handleSelectedSet: (selectedFilterItems: string[], id: string) => void;
  data: GenericObjectType;
  // handleSetFilters: (id: string) => void;
  isClearAll?: boolean;
  isDropdownClosed?: boolean;
}
