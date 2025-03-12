import React, { useRef, useState } from "react";
import styles from "./AddJobTemplate.module.scss";
import { classNames } from "@/utils/class-names";
import Form from "@/components/organisms/form";
import FieldRow from "@/components/molecules/field-row";
import RadioSelectDropdown from "@/components/molecules/radio-select-dropdown";
import FieldCol from "@/components/molecules/field-col";
import Button from "@/components/molecules/button";
import MultiSelectDropdown from "@/components/molecules/multi-select-dropdown";
// import axios from 'axios';
// import { baseURL } from '@/utils/constant';
// import { GenericObjectType } from '@/types/generic.types';
import {
  employmentType,
  locationType,
  seniorityLevel,
} from "./AddJobTemplate.data";
import { alphebetsRegEx, salaryRegEx } from "@/utils/regex";

// TODO: Add a multi-selection dropdown

type FormDataProps = {
  [key: string]: string | string[] | null;
};

interface AddJobTemplateProps {
  handleSubmit: (data: FormDataProps) => void;
  response: any;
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

const AddJobTemplate: React.FC<AddJobTemplateProps> = ({
  handleSubmit,
  response,
}) => {
  const formDataRef = useRef<FormDataProps>(formDataStructure);
  const { status, message } = response;

  //form states
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [ resetFields, setResetFields ] = useState<boolean>(false);

  let clearFieldTimeout:  NodeJS.Timeout;

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    formDataRef.current[e.target.name as string] =
      e.target.value.trim().length === 0 ? null : e.target.value.trim();
  };

  const handleSelectedRadioValue = (name: string, value: string | string[]) => {
    formDataRef.current[name as string] = value;
  };

  const addJobHandler = () => {
    validateJobDetails(formDataRef.current);
  };

  const validateJobDetails = (jobData: FormDataProps) => {
    let isError: boolean = false;
    let invalidFieldsArr = [...invalidFields];

    for (const key in jobData) {
      const keyIndex = invalidFieldsArr.indexOf(key);
      if (key !== "topSkills") {
        if (jobData[key] === null) {
          isError = isError || true;

          if (!invalidFields.includes(key)) {
            invalidFieldsArr.push(key);
          }
        } else {
          if (key === "salary") {
            if (salaryRegEx.test(jobData["salary"] as string)) {
              isError = isError || false;

              if (keyIndex > -1) {
                invalidFieldsArr.splice(keyIndex, 1);
              }
            } else {
              isError = isError || true;

              if (!invalidFields.includes(key)) {
                invalidFieldsArr.push(key);
              }
            }
          } else {
            if (alphebetsRegEx.test(jobData[key] as string)) {
              isError = isError || false;

              if (keyIndex > -1) {
                invalidFieldsArr.splice(keyIndex, 1);
              }
            } else {
              isError = isError || true;

              if (!invalidFields.includes(key)) {
                invalidFieldsArr.push(key);
              }
            }
          }
        }
      } else {
        if (jobData["topSkills"]!.length === 0) {
          isError = isError || true;
          if (!invalidFields.includes(key)) {
            invalidFieldsArr.push(key);
          }
        } else {
          isError = isError || false;
          if (keyIndex > -1) {
            invalidFieldsArr.splice(keyIndex, 1);
          }
        }
      }
    }

    setInvalidFields(invalidFieldsArr);

    if (!isError) {
      handleSubmit(jobData);
      setResetFields(true);

      clearFieldTimeout = setTimeout(() => {
        setResetFields(false);
        clearTimeout(clearFieldTimeout);
      }, 10);
    }
  };

  return (
    <div className={`content-wrapper`}>
      <div className={styles.wrapper}>
        {status && (
          <>
            <div>{status}</div>
            <div>{message}</div>
          </>
        )}
        <h1 className={classNames(`h1 ${styles["form-title"]}`)}>
          {"Add a Job"}
        </h1>
        <div className={classNames(`${styles["form-wrapper"]}`)}>
          <Form>
            <FieldCol cols="12">
              <FieldRow
                type="text"
                placeholder="Enter Company Name"
                id="companyName"
                labelCopy="Company Name"
                onChange={onChangeHandler}
                errorCopy="Please enter the company name"
                showError={invalidFields.includes("companyName")}
                clearField={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <FieldRow
                type="text"
                placeholder="Enter role name"
                id="role"
                labelCopy="Role"
                onChange={onChangeHandler}
                errorCopy="Please enter the role"
                showError={invalidFields.includes("role")}
                clearField={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <FieldRow
                type="text"
                placeholder="Enter job location"
                id="location"
                labelCopy="Location"
                onChange={onChangeHandler}
                errorCopy="Please enter the job location"
                showError={invalidFields.includes("location")}
                clearField={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <FieldRow
                type="text"
                placeholder="100$/hr"
                id="salary"
                labelCopy="Salary"
                onChange={onChangeHandler}
                errorCopy="Please enter the salary for the job"
                showError={invalidFields.includes("salary")}
                clearField={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <MultiSelectDropdown
                options={[
                  "React",
                  "Nodejs",
                  "AngularJs",
                  "VueJs",
                  "Python",
                  "HTML",
                  "CSS",
                  "Javascript",
                  "Typescript",
                  "SQL",
                ]}
                title="Skills"
                name="topSkills"
                errorCopy="Please select at least one skill"
                handleSelectedItem={(items) =>
                  handleSelectedRadioValue("topSkills", items)
                }
                showError={invalidFields.includes("topSkills")}
                clearSelection={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={seniorityLevel}
                title="Seniority"
                name="seniorityLevel"
                errorCopy="Please select a seniority for the job"
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("seniorityLevel", value)
                }
                showError={invalidFields.includes("seniorityLevel")}
                clearSelection={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={locationType}
                title="Location Type"
                name="locationType"
                errorCopy="Please select a location type"
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("locationType", value)
                }
                showError={invalidFields.includes("locationType")}
                clearSelection={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={employmentType}
                title="Employment Type"
                name="employmentType"
                errorCopy="Please select an employment type"
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("employmentType", value)
                }
                showError={invalidFields.includes("employmentType")}
                clearSelection={resetFields}
              />
            </FieldCol>
            <Button
              className={styles["add-job-button"]}
              buttonCopy={"Add Job"}
              onClick={addJobHandler}
            />
          </Form>
        </div>
      </div>
    </div>
  );
};

export default AddJobTemplate;
