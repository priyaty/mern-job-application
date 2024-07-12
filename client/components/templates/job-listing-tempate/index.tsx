import React, { useEffect, useState } from "react";
import JobCard from "@/components/organisms/job-card";
import styles from "./JobListingTemplate.module.scss";
import CardLoader from "@/components/organisms/card-loader";
import { useJobListingTemplate } from "./JobListingTemplate";
import SearchField from "@/components/molecules/search-field";
import FilterDropdown from "@/components/organisms/filter-dropdown";
import { employementType, jobLocationType, jobSeniorityLevel } from "./JobListingTemplate.data";

const JobListingTemplate = () => {
  const cardLoaders: number = 3;
  const loaderArray = new Array(cardLoaders).fill(0);

  const { isLoading, filteredData, handleOnKeyStroke, handleFilteredItems, setFilters } =
    useJobListingTemplate();

    // const [ jobFilters, setJobFilters ] = useState<FilterType>({});

    // const setFilters = (filterId: string) => {
    //   // let filtersForData: FilterType = {...jobFilters};
    //   // filtersForData[filterId] = [];    
    //   // setJobFilters(filtersForData);

    //   // let filtersForData: string[] = [...jobFilters];
    //   // console.log(filtersForData);
      
    //   // filtersForData.push(filterId);    
    //   // setJobFilters(prevState => [...prevState, filterId]);
    //   setJobFilters(prevState => ({...prevState}));

    //   // setJobFilters(prevFilters => {
    //   //   let filtersForData = [ ...prevFilters ];
    //   //   filtersForData.push(filterId);  
    //   //   return filtersForData;
    //   // });
    // }

  return (
    <div className={styles.wrapper}>
      <div className="content-wrapper">
        <div className={styles["filters-group"]}>
          <SearchField
            ariaLabel="Search for keyword"
            handleOnChange={handleOnKeyStroke}
          />

          <div className={styles["filters"]}>
            <FilterDropdown
              id="employment-type"
              data={employementType}
              filterName={"Employement Type"}
              handleSelectedSet={(filters) => handleFilteredItems(filters, 'employment-type')}
              handleSetFilters={setFilters}
            />
            <FilterDropdown
              id="location-type"
              data={jobLocationType}
              filterName={"Location Type"}
              handleSelectedSet={(filters) => handleFilteredItems(filters, 'location-type')}
              handleSetFilters={setFilters}
            />
            <FilterDropdown
              id="seniority-level"
              data={jobSeniorityLevel}
              filterName={"Seniority"}
              handleSelectedSet={(filters) => handleFilteredItems(filters, 'seniority-level')}
              handleSetFilters={setFilters}
            />
          </div>
        </div>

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
      </div>
    </div>
  );
};

export default JobListingTemplate;
