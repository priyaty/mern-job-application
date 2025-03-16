export interface SearchFieldProps {
  className?: string;
  ariaLabel: string;
  handleOnChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value?: string;
  handleOnKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  showSearchButton?: boolean;
  handleSearchClick?: () => void;
  handleResetFilteredData?: () => void;
  showResetButton?: boolean;
  disableSearchButton?: boolean
}
