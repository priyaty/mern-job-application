import React from "react";
import JobCard from "@/components/organisms/job-card";
import styles from "./JobListingTemplate.module.scss";
import CardLoader from "@/components/organisms/card-loader";
import { useJobListingTemplate } from "./JobListingTemplate";
import SearchField from "@/components/molecules/search-field";
import FilterDropdown from "@/components/organisms/filter-dropdown";
import {
  employementType,
  jobLocationType,
  jobSeniorityLevel,
} from "./JobListingTemplate.data";
import Button from "@/components/molecules/button";

const JobListingTemplate = () => {
  const cardLoaders: number = 3;
  const loaderArray = new Array(cardLoaders).fill(0);

  const {
    isLoading,
    filteredData,
    handleOnKeyStroke,
    handleFilteredItems,
    setFiltersObject,
    isResultsFound,
    clearSearch,
    handleSearch,
    searchQueryValue,
    // resetFilters,
    // jobFilters
  } = useJobListingTemplate();

  return (
    <div className={styles.wrapper}>
      <div className="content-wrapper">
        <div className={styles["filters-group"]}>
          <SearchField
            ariaLabel="Search for keyword"
            handleOnChange={handleOnKeyStroke}
            value={searchQueryValue}
          />

          <div className={styles["filters"]}>
            <FilterDropdown
              id="employment-type"
              data={employementType}
              filterName={"Employement Type"}
              handleSelectedSet={handleFilteredItems}
              handleSetFilters={setFiltersObject}
              // isUncheckAll={resetFilters}
            />
            <FilterDropdown
              id="location-type"
              data={jobLocationType}
              filterName={"Location Type"}
              handleSelectedSet={handleFilteredItems}
              handleSetFilters={setFiltersObject}
              // isUncheckAll={resetFilters}
            />
            <FilterDropdown
              id="seniority-level"
              data={jobSeniorityLevel}
              filterName={"Seniority"}
              handleSelectedSet={handleFilteredItems}
              handleSetFilters={setFiltersObject}
              // isUncheckAll={resetFilters}
            />
          </div>
        </div>
        <Button buttonCopy="Search" onClick={handleSearch} />
        <Button buttonCopy="Clear Search" onClick={clearSearch} />

        <p>Results Displayed: {filteredData.length}</p>

        {isResultsFound && (
          <ul className={styles.list}>
            {!isLoading &&
              filteredData.map((item, index) => (
                <li key={item.id} className={styles["list-item"]}>
                  <JobCard
                    className={styles["card"]}
                    data={item}
                    index={index + 1}
                  />
                </li>
              ))}
            {isLoading &&
              loaderArray.map((_, index) => (
                <li className={styles["list-item"]} key={index}>
                  <CardLoader className={styles["card-loader"]} />
                </li>
              ))}
          </ul>
        )}
        {!isResultsFound && <p>No results found</p>}
      </div>
    </div>
  );
};

export default JobListingTemplate;
