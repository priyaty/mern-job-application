import React, { useRef } from 'react';
import styles from './AddJobTemplate.module.scss'
import { classNames } from '@/utils/class-names';
import Form from '@/components/organisms/form';
import FieldRow from '@/components/molecules/field-row';
import RadioSelectDropdown from '@/components/molecules/radio-select-dropdown';
import FieldCol from '@/components/molecules/field-col';
import Button from '@/components/molecules/button';

type FormDataProps = {
    [key: string]: string;
  };

const AddJobTemplate = () => {
    const formDataRef = useRef<FormDataProps>({});

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        formDataRef.current[e.target.name as string] = e.target.value;
    }

    const handleSelectedRadioValue = (name: string, value: string) => {
        formDataRef.current[name as string] = value;
    }

    const addJobHandler = () => {
        console.log(formDataRef.current);
        
    }

  return (
    <div className={`content-wrapper`}>
        <div className={styles.wrapper}>
            <h1 className={classNames(`h1 ${styles["form-title"]}`)}>{"Add a Job"}</h1>
            <div className={classNames(`${styles["form-wrapper"]}`)}>
                <Form>
                    <FieldCol cols="12">
                        <FieldRow
                            type="text"
                            placeholder="Enter Company Name"
                            id="company"
                            labelCopy="Company Name"
                            onChange={onChangeHandler}
                            errorCopy='Please enter the company name'
                        />
                    </FieldCol>
                    <FieldCol cols="12">
                        <FieldRow
                            type="text"
                            placeholder="Enter role name"
                            id="role"
                            labelCopy="Role"                          
                            onChange={onChangeHandler}
                            errorCopy='Please enter the role'
                        />
                    </FieldCol>
                    <FieldCol cols="12">
                        <FieldRow
                            type="text"
                            placeholder="Enter job location"
                            id="location"
                            labelCopy="Location"                          
                            onChange={onChangeHandler}
                            errorCopy='Please enter the job location'
                        />
                    </FieldCol>
                    <FieldCol cols="12">
                        <FieldRow
                            type="text"
                            placeholder="Enter Salary"
                            id="salary"
                            labelCopy="Salary"                          
                            onChange={onChangeHandler}
                            errorCopy='Please enter the salary for the job'
                        />
                    </FieldCol>
                    <FieldCol cols="12">
                        <RadioSelectDropdown options={["Senior", "Junior", "Lead", "Medior"]} title="Seniority" name="seniority-level" errorCopy='Please select a seniority for the job' handleSelectedItem={(value) => handleSelectedRadioValue("seniority", value)} />
                    </FieldCol>
                    <FieldCol cols="12">
                        <RadioSelectDropdown options={["Remote", "Hybrid", "On Site"]} title="Location Type" name="location-type" errorCopy='Please select a location type' handleSelectedItem={(value) => handleSelectedRadioValue("location-type", value)} />
                    </FieldCol>
                    <FieldCol cols="12">
                        <RadioSelectDropdown options={["Part Time", "Full Time", "Contract", "Freelance"]} title="Employment Type" name="employment-type" errorCopy='Please select an employment type' handleSelectedItem={(value) => handleSelectedRadioValue("employment-type", value)} />
                    </FieldCol>
                    <Button
                        className={styles["add-job-button"]}
                        buttonCopy={'Add Job'}
                        onClick={addJobHandler}
                    />
                </Form>
            </div>
        </div>
    </div>
  )
}

export default AddJobTemplate