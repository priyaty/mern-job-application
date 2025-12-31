import { GenericObjectType } from "@/types/generic.types";
import { MutableRefObject, useEffect, useRef, useState } from "react";
import { FormDataProps, formDataStructure } from ".";
import { alphebetsRegEx, salaryRegEx } from "@/utils/regex";

export const useAddJobTemplate = (
  handleSubmit: (data: FormDataProps) => void,
  errors?: GenericObjectType[]
) => {
  const formDataRef = useRef<FormDataProps>(formDataStructure);

  //form states
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [resetFields, setResetFields] = useState<boolean>(false);
  const [fieldErrorMessages, setFieldErrorMessages] =
    useState<GenericObjectType>({});

  let clearFieldTimeout: NodeJS.Timeout;

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (formDataRef.current) {
      formDataRef.current[e.target.name as string] =
        e.target.value.trim().length === 0 ? null : e.target.value.trim();
    }

    if (invalidFields.indexOf(e.target.name) > -1) {
      if (e.target.value.trim().length > 0) {
        const itemIndex = invalidFields.indexOf(e.target.name);
        const errorFields = [...invalidFields];
        errorFields.splice(itemIndex, 1);
        setInvalidFields(errorFields);
      }
    }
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

    if(Object.keys(jobData).length === 0) {
      isError = true;

      for(const key in formDataStructure) {
        invalidFieldsArr.push(key);
      }
    }else {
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
    }

    setInvalidFields(invalidFieldsArr);

    if (!isError) {
      handleSubmit(jobData);
      setResetFields(true);

      clearFieldTimeout = setTimeout(() => {
        setResetFields(false);
        clearTimeout(clearFieldTimeout);
        formDataRef.current = {};
        formDataRef.current = {...formDataStructure};
      }, 10);
    }
  };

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
    return () => {
      formDataRef.current = {}
    }
  }, [])

  return {
    invalidFields,
    resetFields,
    fieldErrorMessages,
    onChangeHandler,
    handleSelectedRadioValue,
    addJobHandler
  };
};
