import React from "react";
import styles from "./JobDetailTemplate.module.scss";
import Form from "@/components/organisms/form";
import FieldCol from "@/components/molecules/field-col";
import FieldRow from "@/components/molecules/field-row";
import Button from "@/components/molecules/button";
import { FormDataProps } from "../add-job-template";
import RadioSelectDropdown from "@/components/molecules/radio-select-dropdown";
import {
  employmentTypeOptions,
  locationTypeOptions,
  seniorityLevelOptions,
  topSkillsOptions,
} from "../add-job-template/AddJobTemplate.data";
import MultiSelectDropdown from "@/components/molecules/multi-select-dropdown";
import StatusMessage from "@/components/molecules/status-message";
import { useJobDetailTemplate } from "./JobDetailTemplate";
import { Modal } from "@/components/organisms/modal";
import { useModal } from "@/hook/useModal";
import Loader from "@/components/atoms/loader";

// NOTE: Please render the user name as well here. In the commented code.

interface JobDetailTemplateProps {
  id: string;
  handleUpdatedJob: (data: FormDataProps) => void;
  handleDeleteJob: (id: string) => void;
  jobDeleted: boolean;
  response: any;
}

export interface JobDataProps {
  [key: string]: any;
}

export const JobDetailTemplate: React.FC<JobDetailTemplateProps> = ({
  id,
  handleUpdatedJob,
  response,
  handleDeleteJob,
  jobDeleted
}) => {
  const { successMessage, errorMessage } = response;

  const {
    openModalId,
    handleOpenModal,
    handleCloseModal
  } = useModal();

  const {
    jobData,
    fieldErrorMessages,
    disableSubmit,
    onChangeHandler,
    handleSelectedRadioValue,
    handleSubmit,
    handleDeleteJobButton,
    // handleRedirectToListPage
  } = useJobDetailTemplate(id, response, handleUpdatedJob, handleDeleteJob, jobDeleted, handleOpenModal, handleCloseModal);

  // if (!jobData) return <p>Loading...</p>;
  if (!jobData) return <Loader />;

  return (
    <>
      {openModalId === 'delete-job-modal' && <Modal message="Are you sure you want to delete this job?" primaryCtaCopy="Yes, Delete this Job" primaryCtaHandler={handleDeleteJobButton} secondaryCtaCopy="No, Keep this Job" secondaryCtaHandler={handleCloseModal} handleClose={handleCloseModal} />}

      {/* {openModalId === 'success-job-delete-modal' && <Modal message="The Job is successfully deleted" primaryCtaCopy="Okay" primaryCtaHandler={handleRedirectToListPage} handleClose={handleCloseModal} />} */}

      <div className={`content-wrapper`}>
        {(successMessage || errorMessage) && (
          <StatusMessage
            isSuccess={successMessage}
            isError={errorMessage}
            className={styles["status-message"]}
          >
            {successMessage || errorMessage}
          </StatusMessage>
        )}
        <div className={styles.wrapper}>
          <h1 className={styles["title"]}>Job Details</h1>
          <Form className={styles.form}>
            <FieldCol cols="12" className={styles["field-row"]}>
              <FieldRow
                type="text"
                id="companyName"
                labelCopy="Company Name"
                value={jobData.companyName as string}
                onChange={onChangeHandler}
                errorCopy={fieldErrorMessages["companyName"]}
                showError={fieldErrorMessages?.companyName !== undefined}
              />
            </FieldCol>
            <FieldCol cols="12" className={styles["field-row"]}>
              <FieldRow
                type="text"
                id="role"
                labelCopy="Role"
                value={jobData.role as string}
                onChange={onChangeHandler}
                errorCopy={fieldErrorMessages["role"]}
                showError={fieldErrorMessages?.role !== undefined}
              />
            </FieldCol>
            <FieldCol cols="12" className={styles["field-row"]}>
              <FieldRow
                type="text"
                id="location"
                labelCopy="Location"
                value={jobData.location as string}
                onChange={onChangeHandler}
                errorCopy={fieldErrorMessages["location"]}
                showError={fieldErrorMessages?.location !== undefined}
              />
            </FieldCol>
            <FieldCol cols="12" className={styles["field-row"]}>
              <FieldRow
                type="text"
                id="salary"
                labelCopy="Salary"
                value={jobData.salary as string}
                onChange={onChangeHandler}
                errorCopy={fieldErrorMessages["salary"]}
                showError={fieldErrorMessages?.salary !== undefined}
              />
            </FieldCol>
            <FieldCol cols="12">
              <MultiSelectDropdown
                options={topSkillsOptions}
                title="Skills"
                name="topSkills"
                handleSelectedItem={(items) =>
                  handleSelectedRadioValue("topSkills", items)
                }
                preSelectedValues={jobData.topSkills as string[]}
                errorCopy={fieldErrorMessages["topSkills"]}
                showError={fieldErrorMessages?.topSkills !== undefined}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={seniorityLevelOptions}
                title="Seniority"
                name="seniorityLevel"
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("seniorityLevel", value)
                }
                preSelectedValue={jobData.seniorityLevel as string}
                errorCopy={fieldErrorMessages["seniorityLevel"]}
                showError={fieldErrorMessages?.seniorityLevel !== undefined}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={locationTypeOptions}
                title="Location Type"
                name="locationType"
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("locationType", value)
                }
                preSelectedValue={jobData.locationType as string}
                errorCopy={fieldErrorMessages["locationType"]}
                showError={fieldErrorMessages?.locationType !== undefined}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={employmentTypeOptions}
                title="Employment Type"
                name="employmentType"
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("employmentType", value)
                }
                preSelectedValue={jobData.employmentType as string}
                errorCopy={fieldErrorMessages["employmentType"]}
                showError={fieldErrorMessages?.employmentType !== undefined}
              />
            </FieldCol>
            <Button
              type="submit"
              onClick={handleSubmit}
              disabled={disableSubmit}
              className={styles["submit-button̉"]}
            >
              Save Changes
              </Button>
          </Form>
        </div>

        <div className={styles["advanced-options-wrapper"]}>
          <Button
            onClick={() => handleOpenModal('delete-job-modal')}
            className={styles["delete-job-button̉"]}
          >
            Delete Job
            </Button>
        </div>
      </div>
    </>
  );
};
