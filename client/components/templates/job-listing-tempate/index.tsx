import React, { useRef } from "react";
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
  topSkills,
} from "./JobListingTemplate.data";
import Button from "@/components/molecules/button";
import IconButton from "@/components/molecules/icon-button";
import { classNames } from "@/utils/class-names";
import { useModal } from "@/hook/useModal";
import { Modal } from "@/components/organisms/modal";

const JobListingTemplate = () => {
  const cardLoaders: number = 3;
  const loaderArray = new Array(cardLoaders).fill(0);

  const mainFiltersRef = useRef(null);
  const loader = useRef<HTMLDivElement | null>(null);

  const { handleCloseModal, handleOpenModal, openModalId } = useModal();

  const {
    isLoading,
    data,
    // filteredData,
    handleOnKeyStroke,
    handleFilteredItems,
    // setFiltersObject,
    isResultsFound,
    clearSearch,
    handleSearch,
    // searchQueryValue,
    resetFilters,
    // disableSearch,
    handleSearchOnEnterPress,
    handleMoreFilterToggle,
    toggleMoreFilters,
    hasMore,
    loadMoreCards,
    showClearSearchField,
    jobFilters
  } = useJobListingTemplate(loader, mainFiltersRef);

  return (
    <>
      {openModalId === 'job-apply-modal' && <Modal message="Thank you for applying for this job" primaryCtaCopy="Okay" primaryCtaHandler={handleCloseModal} handleClose={handleCloseModal} />}
      <div className={styles.wrapper}>
        <div className="content-wrapper">
          <div className={classNames(`${styles["filters-group"]} ${toggleMoreFilters ? styles['is-open'] : ""}`)}>
            <div className={styles['primary-filter']}>
              <SearchField
                ariaLabel="Search for company name / job title"
                handleOnChange={handleOnKeyStroke}
                value={jobFilters.searchQuery as string}
                handleOnKeyDown={handleSearchOnEnterPress}
                showSearchButton={!toggleMoreFilters}
                handleSearchClick={handleSearch}
                className={styles['search-field']}
                handleResetFilteredData={clearSearch}
                // showResetButton={(filteredData.length === 0 && !toggleMoreFilters) || showClearSearchField}
                showResetButton={(data.length === 0 && !toggleMoreFilters) || showClearSearchField}
              />
              <IconButton className={styles['more-filters-button']} icon="filters" handleClick={handleMoreFilterToggle} ariaLabel={`Click to ${toggleMoreFilters ? 'close' : 'open'} more Filters`} />
            </div>

            <div className={styles['main-filters-area']} ref={mainFiltersRef}>
              <div className={styles["filters"]}>
                <FilterDropdown
                  id="employmentType"
                  data={employementType}
                  filterName={"Employement Type"}
                  handleSelectedSet={handleFilteredItems}
                  // handleSetFilters={setFiltersObject}
                  isClearAll={resetFilters}
                  isDropdownClosed={!toggleMoreFilters}
                />
                <FilterDropdown
                  id="locationType"
                  data={jobLocationType}
                  filterName={"Location Type"}
                  handleSelectedSet={handleFilteredItems}
                  // handleSetFilters={setFiltersObject}
                  isClearAll={resetFilters}
                  isDropdownClosed={!toggleMoreFilters}
                />
                <FilterDropdown
                  id="seniorityLevel"
                  data={jobSeniorityLevel}
                  filterName={"Seniority"}
                  handleSelectedSet={handleFilteredItems}
                  // handleSetFilters={setFiltersObject}
                  isClearAll={resetFilters}
                  isDropdownClosed={!toggleMoreFilters}
                />
                <FilterDropdown
                  id="topSkills"
                  data={topSkills}
                  filterName={"Skills"}
                  handleSelectedSet={handleFilteredItems}
                  // handleSetFilters={setFiltersObject}
                  isClearAll={resetFilters}
                  isDropdownClosed={!toggleMoreFilters}
                />
              </div>
              <div className={styles['filter-cta-group']}>
                <Button className={styles['filter-cta']} buttonCopy="Search" onClick={handleSearch} />
                <Button className={styles['filter-cta']} buttonCopy="Clear Search" onClick={clearSearch} />
              </div>
            </div>
          </div>

          <p className={styles['results-copy']}>Results Displayed: <b>{data.length}</b></p>

          {isResultsFound && (
            <ul className={styles.list}>
              {!isLoading &&
                data.map((item, index) => (
                  <li key={item._id} className={styles["list-item"]}>
                    <JobCard
                      className={styles["card"]}
                      data={item}
                      index={index + 1}
                      handleJobApply={() => handleOpenModal('job-apply-modal')}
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
          {hasMore && <div className={styles['load-more-cta-wrapper']}>
            <Button onClick={loadMoreCards} buttonCopy="Load more cards" shape="rounded" />
          </div>}
        </div>
      </div>
    </>
  );
};

export default JobListingTemplate;
