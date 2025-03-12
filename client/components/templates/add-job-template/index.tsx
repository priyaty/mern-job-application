import React, { useRef } from "react";
import styles from "./AddJobTemplate.module.scss";
import { classNames } from "@/utils/class-names";
import Form from "@/components/organisms/form";
import FieldRow from "@/components/molecules/field-row";
import RadioSelectDropdown from "@/components/molecules/radio-select-dropdown";
import FieldCol from "@/components/molecules/field-col";
import Button from "@/components/molecules/button";
import MultiSelectDropdown from "@/components/molecules/multi-select-dropdown";
import {
  employmentType,
  locationType,
  seniorityLevel,
} from "./AddJobTemplate.data";
import StatusMessage from "@/components/molecules/status-message";
import { useAddJobTemplate } from "./AddJobTemplate";

export type FormDataProps = {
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
  const { status, message, errors } = response;

  const {
    invalidFields,
    resetFields,
    fieldErrorMessages,
    onChangeHandler,
    handleSelectedRadioValue,
    addJobHandler
  } = useAddJobTemplate(formDataRef, handleSubmit, errors);

  return (
    <div className={`content-wrapper`}>
      <div className={styles.wrapper}>
      {status && (
        <StatusMessage isSuccess={status === 200} isError={errors} className={styles["status-message-wrapper"]}>
          <>
            {message && message}
            {errors && !message && "Validation Error. Please check the fields."}
          </>
        </StatusMessage>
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
                errorCopy={fieldErrorMessages['companyName'] || "Please enter the company name"}
                showError={invalidFields.includes("companyName") || (errors && fieldErrorMessages['companyName'])}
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
                errorCopy={fieldErrorMessages['role'] || "Please enter the role"}
                showError={invalidFields.includes("role") || (errors && fieldErrorMessages['role'])}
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
                errorCopy={fieldErrorMessages['location'] || "Please enter the job location"}
                showError={invalidFields.includes("location") || (errors && fieldErrorMessages['location'])}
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
                errorCopy={fieldErrorMessages['salary'] || "Please enter the salary for the job"}
                showError={invalidFields.includes("salary") || (errors && fieldErrorMessages['salary'])}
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
                errorCopy={fieldErrorMessages['topSkills'] || "Please select at least one skill"}
                handleSelectedItem={(items) =>
                  handleSelectedRadioValue("topSkills", items)
                }
                showError={invalidFields.includes("topSkills") || (errors && fieldErrorMessages['topSkills'])}
                clearSelection={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={seniorityLevel}
                title="Seniority"
                name="seniorityLevel"
                errorCopy={fieldErrorMessages['seniorityLevel'] || "Please select a seniority for the job"}
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("seniorityLevel", value)
                }
                showError={invalidFields.includes("seniorityLevel") || (errors && fieldErrorMessages['seniorityLevel'])}
                clearSelection={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={locationType}
                title="Location Type"
                name="locationType"
                errorCopy={fieldErrorMessages['locationType'] || "Please select a location type"}
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("locationType", value)
                }
                showError={invalidFields.includes("locationType") || (errors && fieldErrorMessages['locationType'])}
                clearSelection={resetFields}
              />
            </FieldCol>
            <FieldCol cols="12">
              <RadioSelectDropdown
                options={employmentType}
                title="Employment Type"
                name="employmentType"
                errorCopy={fieldErrorMessages['employmentType'] ||"Please select an employment type"}
                handleSelectedItem={(value) =>
                  handleSelectedRadioValue("employmentType", value)
                }
                showError={invalidFields.includes("employmentType") || (errors && fieldErrorMessages['employmentType'])}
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
