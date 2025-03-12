// import { baseURL } from '@/utils/constant';
// import axios from 'axios';
import React, { useCallback, useEffect, useRef, useState } from "react";
import styles from "./JobDetailTemplate.module.scss";
import Form from "@/components/organisms/form";
import FieldCol from "@/components/molecules/field-col";
import FieldRow from "@/components/molecules/field-row";
import { getDataSingleJobData } from "./JobDetailTemplate.server";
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
import { alphebetsRegEx, salaryRegEx } from "@/utils/regex";
import StatusMessage from "@/components/molecules/status-message";
import { GenericObjectType } from "@/types/generic.types";

interface JobDetailTemplateProps {
  id: string;
  handleUpdatedJob: (data: FormDataProps) => void;
  response: any;
}

interface JobDataProps {
  [key: string]: any;
}

const formDataStructure: FormDataProps = {
  companyName: null,
  employmentType: null,
  locationType: null,
  location: null,
  role: null,
  salary: null,
  seniorityLevel: null,
  topSkills: [],
};

export const JobDetailTemplate: React.FC<JobDetailTemplateProps> = ({
  id,
  handleUpdatedJob,
  response
}) => {
  const [jobData, setJobData] = useState<JobDataProps | null>(null);
  const [ updatedJobData, setUpdatedJobData ] = useState<JobDataProps>(formDataStructure);
  const [disableSubmit, setDisableSubmit] = useState(true);
  const [fieldErrorMessages, setFieldErrorMessages] =
      useState<GenericObjectType>({});

  const { successMessage, errorMessage, errors } = response;
    
  // NOTE: Please make sure to not re-fetch the same job. if new job detail is opended only then should there be a fetch. so every job should be stored globally, and only if a new request for a new job is there, fetch, not othwrwise
  // NOTE: Please ensure that input component's don't re-render unnecessarily. i.e the handleChange fn should not render for all. only the one the user is typing in should be allowed to re-render.

  const handleSubmit = useCallback(() => {
    if(!disableSubmit){
      handleUpdatedJob(updatedJobData);
      setDisableSubmit(true);
    }
  }, [updatedJobData]);

  const onChangeHandler = useCallback((
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    let jobItem = {...updatedJobData};
    jobItem[e.target.name as string] = e.target.value.trim().length === 0 ? null : e.target.value.trim();
    setUpdatedJobData(jobItem);
  }, [updatedJobData])

  const handleSelectedRadioValue = useCallback((name: string, value: string | string[]) => {
    let jobItem = {...updatedJobData};
    jobItem[name as string] = value;
    setUpdatedJobData(jobItem);
  }, [updatedJobData]);

  const handleDeleteAccount = useCallback(() => {

  }, []);

  useEffect(() => {
    if(jobData !== null){
      let isDataChanged = false;

      for(const key in updatedJobData) {
        if(key !== 'topSkills'){

          if(updatedJobData[key] !== null){
            let isChanged;
  
            if(key !== 'salary') {
              isChanged = updatedJobData[key].trim() !== jobData[key]  && updatedJobData[key].trim() !== "";
            }else {
              isChanged = updatedJobData[key].trim() !== jobData[key]  && updatedJobData[key].trim() !== "" && salaryRegEx.test(updatedJobData["salary"])
            }
  
            isDataChanged = isDataChanged || isChanged;
          }


        }else {
          const isChanged = JSON.stringify(updatedJobData['topSkills'].sort()) !== JSON.stringify(jobData['topSkills'].sort()) && updatedJobData['topSkills'].length > 0;

          isDataChanged = isDataChanged || isChanged;
        }

        setDisableSubmit(!isDataChanged)
      }
    }
  }, [updatedJobData, jobData])

  useEffect(() => {
    getDataSingleJobData(id)
      .then((data) => {
        setJobData(data.job);
        setUpdatedJobData(data.job);
      })
      .catch(console.error);
  }, [id]); // Re-fetch data if `id` changes

  useEffect(() => {
    if (errors && errors?.length > 0) {
      let errorMessagesObject = {};

      for (const key in errors) {
        const errorItem = errors[key] as any;

        const errorObject = {
          [errorItem.path]: errorItem.msg,
        };

        errorMessagesObject = { ...errorMessagesObject, ...errorObject };
      }

      setFieldErrorMessages(errorMessagesObject);
    }
  }, [errors]);

  useEffect(() => {
    successMessage && setFieldErrorMessages({});
  }, [successMessage])

  if (!jobData) return <p>Loading...</p>;

  return (
    <div className={`content-wrapper`}>
      {(successMessage || errorMessage) && (
        <StatusMessage isSuccess={successMessage} isError={errorMessage} className={styles["status-message"]}>
          {successMessage || errorMessage}
        </StatusMessage>
      )}
      <div className={styles.wrapper}>
        {/* <h1 className={styles["title"]}>Hello {user.firstName}!</h1> */}
        <Form className={styles.form}>
          <FieldCol cols="12" className={styles["field-row"]}>
            <FieldRow
              type="text"
              id="companyName"
              labelCopy="Company Name"
              value={jobData.companyName as string}
              onChange={onChangeHandler}
              errorCopy={fieldErrorMessages['companyName']}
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
              errorCopy={fieldErrorMessages['role']}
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
              errorCopy={fieldErrorMessages['location']}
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
              errorCopy={fieldErrorMessages['salary']}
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
              errorCopy={fieldErrorMessages['topSkills']}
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
              errorCopy={fieldErrorMessages['seniorityLevel']}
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
              errorCopy={fieldErrorMessages['locationType']}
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
              errorCopy={fieldErrorMessages['employmentType']}
              showError={fieldErrorMessages?.employmentType !== undefined}
            />
          </FieldCol>
          <Button
            type="submit"
            onClick={handleSubmit}
            buttonCopy="Save Changes"
            disabled={disableSubmit}
            className={styles["submit-button̉"]}
          />
        </Form>
      </div>

      <div className={styles["advanced-options-wrapper"]}>
        <Button
          onClick={handleDeleteAccount}
          buttonCopy="Delete Account"
          className={styles["delete-account-button̉"]}
        />
      </div>
    </div>
  );
};

// <div>JobDetailTemplate: {id}</div>
