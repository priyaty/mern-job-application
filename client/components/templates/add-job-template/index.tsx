import React from 'react';
import styles from './AddJobTemplate.module.scss'
import { classNames } from '@/utils/class-names';
import Form from '@/components/organisms/form';
import FieldRow from '@/components/molecules/field-row';
import RadioSelectDropdown from '@/components/molecules/radio-select-dropdown';
import FieldCol from '@/components/molecules/field-col';

const AddJobTemplate = () => {

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {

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
                        />
                    </FieldCol>
                    <FieldCol cols="12">
                        <FieldRow
                            type="text"
                            placeholder="Enter role name"
                            id="text"
                            labelCopy="Role"                          
                            onChange={onChangeHandler}
                        />
                    </FieldCol>
                    <FieldCol cols="12">
                        <FieldRow
                            type="text"
                            placeholder="Enter location"
                            id="text"
                            labelCopy="Location"                          
                            onChange={onChangeHandler}
                        />
                    </FieldCol>
                    <FieldCol cols="12">
                        <FieldRow
                            type="text"
                            placeholder="Enter Salary"
                            id="text"
                            labelCopy="Salary"                          
                            onChange={onChangeHandler}
                        />
                    </FieldCol>
                    <FieldCol cols="12">
                        <RadioSelectDropdown options={["Senior", "Junior", "Lead", "Medior"]} title="Seniority" name="seniority-level" />
                    </FieldCol>
                    <FieldCol cols="12">
                        <RadioSelectDropdown options={["Remote", "Hybrid", "On Site"]} title="Location Type" name="location-ttype" />
                    </FieldCol>
                    <FieldCol cols="12">
                        <RadioSelectDropdown options={["Part Time", "Full Time", "Contract", "Freelance"]} title="Employment Type" name="employment-ttype" />
                    </FieldCol>
                    hello world
                </Form>
            </div>
        </div>
    </div>
  )
}

export default AddJobTemplate