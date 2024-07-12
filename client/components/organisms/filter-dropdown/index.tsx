import { classNames } from "@/utils/class-names";
import React, { useEffect, useRef } from "react";
import styles from "./FilterDropdown.module.scss";
import Checkbox from "@/components/molecules/checkbox";
import { useFilterDropdown } from "./FilterDropdown";

interface FilterDropdownProps {
  id: string;
  filterName: string;
  className?: string;
  handleSelectedSet: (selectedItems: string[], id: string) => void;
  data: {
    [key: string]: string;
  };
  handleSetFilters: (id: string) => void;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  className,
  data,
  filterName,
  handleSelectedSet,
  handleSetFilters,
  id
}) => {
  const hasMounted = useRef(false);

  const { handleSelection } = useFilterDropdown(handleSelectedSet, id);

  useEffect(() => {
    if (!hasMounted.current) {
      handleSetFilters(id)
      hasMounted.current = true;
    }
  }, [hasMounted, id])

  return (
    <div className={classNames(`${styles.wrapper} ${className}`)}>
      <div className={styles["filter-name"]}>
        {filterName}
        <span className={styles["dropdown-arrow"]}></span>
      </div>
      {/* <button>Clear All</button> */}
      <ul className={styles["select-list"]}>
        {Object.keys(data).map((key: string) => (
          <li key={key} className={styles["item"]}>
            <Checkbox id={key} label={data[key]} onChange={handleSelection} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FilterDropdown;
