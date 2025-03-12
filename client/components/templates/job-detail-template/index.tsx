// import { baseURL } from '@/utils/constant';
// import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react'
import styles from './JobDetailTemplate.module.scss';
import Form from '@/components/organisms/form';
import FieldCol from '@/components/molecules/field-col';
import FieldRow from '@/components/molecules/field-row';
import { getDataSingleJobData } from './JobDetailTemplate.server';
import Button from '@/components/molecules/button';
import axios from 'axios';
import { baseURL } from '@/utils/constant';
import { FormDataProps } from '../add-job-template';
import RadioSelectDropdown from '@/components/molecules/radio-select-dropdown';
import { employmentTypeOptions, locationTypeOptions, seniorityLevelOptions, topSkillsOptions } from '../add-job-template/AddJobTemplate.data';
import MultiSelectDropdown from '@/components/molecules/multi-select-dropdown';

interface JobDetailTemplateProps {
    id: string;
    handleUpdatedJob: (data: FormDataProps) => void;
}

interface JobDataProps {
  [key: string]: string | string[];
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

export const JobDetailTemplate: React.FC<JobDetailTemplateProps> = ({ id, handleUpdatedJob }) => {

    const [jobData, setJobData] = useState<JobDataProps | null>(null);
    const [disableSubmit, setDisableSubmit] = useState(false);

    const formDataRef = useRef<any>(formDataStructure);

    // NOTE: Please make sure to not re-fetch the same job. if new job detail is opended only then should there be a fetch. so every job should be stored globally, and only if a new request for a new job is there, fetch, not othwrwise

    const handleSubmit = () => {
      console.log('updated form data', formDataRef.current)
      // axios
      //   .put(`${baseURL}/api/v1/user/update-user/${id}`, newData, {
      //     withCredentials: true,
      //   })
      //   .then((response) => {
      //     setSuccessState(response.data.msg);
      //     setDisableSubmit(true);
  
      //     setUser(newData);
      //     setTimeout(() => {
      //       setSuccessState(null);
      //     }, 3000);
      //   })
      //   .catch((error) => console.error(error));
      handleUpdatedJob(formDataRef.current)
    };

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (formDataRef.current) {
        formDataRef.current[e.target.name as string] =
          e.target.value.trim().length === 0 ? null : e.target.value.trim();
      }
    }

    const handleSelectedRadioValue = (name: string, value: string | string[]) => {
      formDataRef.current[name as string] = value;
    };

    const handleDeleteAccount = () => {}

    useEffect(() => {
      getDataSingleJobData(id).then(data => {
        setJobData(data.job);
        formDataRef.current = {...data.job}
      }).catch(console.error);
    }, [id]); // Re-fetch data if `id` changes

    if (!jobData) return <p>Loading...</p>;

  return (
    <div className={`content-wrapper`}>
      {/* {successState && (
        <StatusMessage isSuccess className={styles["status-message"]}>
          {successState}
        </StatusMessage>
      )} */}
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
            />
          </FieldCol>
          <FieldCol cols="12" className={styles["field-row"]}>
            <FieldRow
            type="text"
            id="role"
            labelCopy="Role"
            value={jobData.role as string}
            onChange={onChangeHandler}
            />
          </FieldCol>
          <FieldCol cols="12" className={styles["field-row"]}>
            <FieldRow
            type="text"
            id="location"
            labelCopy="Location"
            value={jobData.location as string}
            onChange={onChangeHandler}
            />
          </FieldCol>
          <FieldCol cols="12" className={styles["field-row"]}>
            <FieldRow
            type="text"
            id="salary"
            labelCopy="Salary"
            value={jobData.salary as string}
            onChange={onChangeHandler}
            />
          </FieldCol>
          <FieldCol cols="12">
              <MultiSelectDropdown
                options={topSkillsOptions}
                title="Skills"
                name="topSkills"
                // errorCopy={fieldErrorMessages['topSkills'] || "Please select at least one skill"}
                handleSelectedItem={(items) =>
                  handleSelectedRadioValue("topSkills", items)
                }
                // showError={invalidFields.includes("topSkills") || (errors && fieldErrorMessages['topSkills'])}
                // clearSelection={resetFields}
                preSelectedValues={jobData.topSkills as string[]}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={seniorityLevelOptions}
                title="Seniority"
                name="seniorityLevel"
                // errorCopy={fieldErrorMessages['seniorityLevel'] || "Please select a seniority for the job"}
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("seniorityLevel", value)
                }
                // showError={invalidFields.includes("seniorityLevel") || (errors && fieldErrorMessages['seniorityLevel'])}
                // clearSelection={resetFields}
                preSelectedValue={jobData.seniorityLevel as string}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={locationTypeOptions}
                title="Location Type"
                name="locationType"
                // errorCopy={fieldErrorMessages['locationType'] || "Please select a location type"}
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("locationType", value)
                }
                // showError={invalidFields.includes("locationType") || (errors && fieldErrorMessages['locationType'])}
                // clearSelection={resetFields}
                preSelectedValue={jobData.locationType as string}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={employmentTypeOptions}
                title="Employment Type"
                name="employmentType"
                // errorCopy={fieldErrorMessages['employmentType'] ||"Please select an employment type"}
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("employmentType", value)
                }
                // showError={invalidFields.includes("employmentType") || (errors && fieldErrorMessages['employmentType'])}
                // clearSelection={resetFields}
                preSelectedValue={jobData.employmentType as string}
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
  )
}

// <div>JobDetailTemplate: {id}</div>