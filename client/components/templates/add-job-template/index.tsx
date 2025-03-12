import React from 'react';
import styles from './AddJobTemplate.module.scss'
import { classNames } from '@/utils/class-names';
import Form from '@/components/organisms/form';
import FieldRow from '@/components/molecules/field-row';

const AddJobTemplate = () => {

    const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {

    }

  return (
    <div className={`content-wrapper`}>
        <div className={styles.wrapper}>
            <h1 className={classNames(`h1 ${styles["form-title"]}`)}>{"Add a Job"}</h1>
            <div className={classNames(`${styles["form-wrapper"]}`)}>
                <Form>
                    <FieldRow
                        type="text"
                        placeholder="Enter Company Name"
                        id="company"
                        labelCopy="Company Name"
                        cols="12"
                        onChange={onChangeHandler}
                    />
                    <FieldRow
                        type="text"
                        placeholder="Enter role name"
                        id="text"
                        labelCopy="Role"
                        cols="12"
                        onChange={onChangeHandler}
                    />
                </Form>
            </div>
        </div>
    </div>
  )
}

export default AddJobTemplate