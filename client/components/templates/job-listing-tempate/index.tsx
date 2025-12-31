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
import { classNames } from "@/utils/class-names";
import { useModal } from "@/hook/useModal";
import { Modal } from "@/components/organisms/modal";
import SvgIcon from "@/components/atoms/svg-icon";
import StatusMessage from "@/components/molecules/status-message";

const JobListingTemplate = () => {
  const cardLoaders: number = 2;    // TODO: make this different for different screens
  const loaderArray = new Array(cardLoaders).fill(0);

  const mainFiltersRef = useRef(null);
  const loader = useRef<HTMLDivElement | null>(null);
  const noResultsFoundCopy = `No results found.\nTry adjusting your filters or search query.`;
  const networrkErrorCopy = `No results to display`;

  const { handleCloseModal, handleOpenModal, openModalId } = useModal();

  const {
    isLoading,
    data,
    handleOnKeyStroke,
    handleFilteredItems,
    isResultsFound,
    clearSearch,
    handleSearch,
    resetFilters,
    handleSearchOnEnterPress,
    handleMoreFilterToggle,
    toggleMoreFilters,
    hasMore,
    loadMoreCards,
    jobFilters,
    disableSearch,
    windowSize,
    totalMoreFiltersSelected,
    clearSearchQuery,
    errorMessage
  } = useJobListingTemplate(loader, mainFiltersRef);

  return (
    <>
      {openModalId === 'job-apply-modal' && <Modal message="Thank you for applying for this job" primaryCtaCopy="Okay" primaryCtaHandler={handleCloseModal} handleClose={handleCloseModal} />}
      {errorMessage.length > 0 && <StatusMessage isError className={styles['error-message']}>
        {errorMessage}
      </StatusMessage>}
      <div className={`container ${styles.wrapper}`}>
        <div className="content-wrapper">
          <div className={classNames(`${styles["filters-group"]} ${toggleMoreFilters ? styles['is-open'] : ""}`)}>
            <div className={styles['primary-filter']}>
              <SearchField
                ariaLabel="Search for a keyword"
                handleOnChange={handleOnKeyStroke}
                value={jobFilters.searchQuery as string}
                handleOnKeyDown={handleSearchOnEnterPress}
                showSearchButton={!toggleMoreFilters}
                handleSearchClick={handleSearch}
                className={styles['search-field']}
                handleResetFilteredData={clearSearchQuery}
                showResetButton={jobFilters.searchQuery.length > 0 && !toggleMoreFilters && !disableSearch}
                disableSearchButton={disableSearch}
              />
              <Button className={styles['more-filters-button']} onClick={handleMoreFilterToggle} shape="rounded" ariaLabel={`Click to ${toggleMoreFilters ? 'close' : 'open'} more Filters`}>
                <SvgIcon name="filters" className={styles['more-filters-icon']} />
                <span className={styles['more-filters-copy']}>More Filters</span>
                {totalMoreFiltersSelected > 0 && <span className={styles['count-bubble']}>{totalMoreFiltersSelected}</span>}
              </Button>
            </div>

            <div className={styles['main-filters-area']} ref={mainFiltersRef}>
              {windowSize.width < 768 && <div className={styles['m-filters-header']}>
                <p className={styles['m-filter-header-copy']}>More Filters</p>
                <button className={styles['m-close-filters-button']} onClick={handleMoreFilterToggle}>
                <SvgIcon name="close" className={styles['m-filters-close-icon']} />
              </button>
                </div>}
              <div className={styles["filters"]}>
                <FilterDropdown
                  id="employmentType"
                  data={employementType}
                  filterName={"Employement Type"}
                  handleSelectedSet={handleFilteredItems}
                  isClearAll={resetFilters}
                  isDropdownClosed={!toggleMoreFilters}
                  className={styles['filter-dropdown']}
                />
                <FilterDropdown
                  id="locationType"
                  data={jobLocationType}
                  filterName={"Location Type"}
                  handleSelectedSet={handleFilteredItems}
                  isClearAll={resetFilters}
                  isDropdownClosed={!toggleMoreFilters}
                  className={styles['filter-dropdown']}
                />
                <FilterDropdown
                  id="seniorityLevel"
                  data={jobSeniorityLevel}
                  filterName={"Seniority"}
                  handleSelectedSet={handleFilteredItems}
                  isClearAll={resetFilters}
                  isDropdownClosed={!toggleMoreFilters}
                  className={styles['filter-dropdown']}
                />
                <FilterDropdown
                  id="topSkills"
                  data={topSkills}
                  filterName={"Skills"}
                  handleSelectedSet={handleFilteredItems}
                  isClearAll={resetFilters}
                  isDropdownClosed={!toggleMoreFilters}
                  className={styles['filter-dropdown']}
                />
              </div>
              <div className={styles['filter-cta-group']}>
                <Button className={styles['filter-cta']} onClick={handleSearch} disabled={disableSearch} >
                Search
                </Button>
                <Button className={styles['filter-cta']} onClick={clearSearch} disabled={totalMoreFiltersSelected === 0}>Clear Search</Button>
              </div>
            </div>
          </div>

          {isResultsFound && <p className={styles['results-copy']}>Results Displayed: <b>{data.length}</b></p>}

          {isResultsFound && (
            <ul className={styles.list}>
              {data.map((item, index) => (
                  <li key={item._id} className={styles["list-item"]}>
                    <JobCard
                      className={styles["card"]}
                      data={item}
                      index={index + 1}
                      handleJobApply={() => handleOpenModal('job-apply-modal')}
                    />
                  </li>
                ))
              }
              {isLoading &&
                loaderArray.map((_, index) => (
                  <li className={styles["list-item"]} key={index}>
                    <CardLoader className={styles["card-loader"]} />
                  </li>
                ))}
            </ul>
          )}
          {!isResultsFound && <div className={styles['no-results-wrapper']}>{noResultsFoundCopy}</div>}
          {data.length === 0 && <div className={styles['no-results-wrapper']}>{networrkErrorCopy}</div>}
          {hasMore && !isLoading && data.length > 0 && <div className={styles['load-more-cta-wrapper']}>
            <Button onClick={loadMoreCards} shape="rounded" >Load more cards</Button>
          </div>}
        </div>
      </div>
    </>
  );
};

export default JobListingTemplate;
