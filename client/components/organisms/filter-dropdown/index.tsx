import { classNames } from "@/utils/class-names";
import React, { useRef } from "react";
import styles from "./FilterDropdown.module.scss";
import Checkbox from "@/components/molecules/checkbox";
import { useFilterDropdown } from "./FilterDropdown";

interface FilterDropdownProps {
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

const FilterDropdownComponent: React.FC<FilterDropdownProps> = ({
  className,
  data,
  filterName,
  handleSelectedSet,
  handleSetFilters,
  isClearAll,
  isDropdownClosed,
  id,
}) => {
  const listWrapperRef = useRef(null);

  const {
    handleSelection,
    handleDropdownClick,
    toggleDropdown,
    selectedItems
  } = useFilterDropdown(
    listWrapperRef,
    handleSelectedSet,
    handleSetFilters,
    id,
    isClearAll,
    isDropdownClosed
  );

  return (
    <div
      className={classNames(
        `${styles.wrapper} ${className} ${selectedItems.length > 0 ? styles['has-selections'] : ''} ${
          toggleDropdown ? styles["is-open"] : ""
        }`
      )}
    >
      <div className={styles["filter-name"]} onClick={handleDropdownClick}>
        {filterName}
        <span className={styles["dropdown-arrow"]}></span>
      </div>
      <div className={styles["list-wrapper"]} ref={listWrapperRef}>
        <ul className={styles["select-list"]}>
          {Object.keys(data).map((key: string, index) => {
            return (
              <li key={key} className={styles["item"]}>
                <Checkbox
                  id={key}
                  label={data[key]}
                  onChange={handleSelection}
                  checked={selectedItems.includes(key)}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

const FilterDropdown = React.memo(FilterDropdownComponent);
export default FilterDropdown;
