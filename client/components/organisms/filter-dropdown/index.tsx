import { classNames } from "@/utils/class-names";
import React from "react";
import styles from "./FilterDropdown.module.scss";
import Checkbox from "@/components/molecules/checkbox";
import { useFilterDropdown } from "./FilterDropdown";

interface FilterDropdownProps {
  filterName: string;
  className?: string;
  handleSelectedSet: (selectedItems: string[]) => void;
  data: {
    [key: string]: string;
  };
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  className,
  data,
  filterName,
  handleSelectedSet,
}) => {
  const { handleSelection } = useFilterDropdown(handleSelectedSet);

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
