import { useCallback, useEffect, useReducer, useState } from "react";
import { getDataSingleJobData } from "./JobDetailTemplate.server";
import { FormDataProps } from "../add-job-template";
import { salaryRegEx } from "@/utils/regex";
import { useAuth } from "@/context/authContext";
import { useRouter } from "next/router";
import { jobDetailInitialState, jobDetailReducer } from "./JobDetailTemplate.state";

export const useJobDetailTemplate = (id: string, response: any, handleUpdatedJob: (data: FormDataProps) => void, handleDeleteJob: (id: string) => void, jobDeleted: boolean, handleOpenModal: (id: string) => void, handleCloseModal: () => void) => {
    // const [jobData, setJobData] = useState<JobDataProps | null>(null);
    // const [ updatedJobData, setUpdatedJobData ] = useState<JobDataProps>(formDataStructure);
    // const [disableSubmit, setDisableSubmit] = useState<boolean>(true);
    // const [fieldErrorMessages, setFieldErrorMessages] =
    //     useState<GenericObjectType>({});
    const [ state, dispatch ] = useReducer(jobDetailReducer, jobDetailInitialState);
    const { jobData, updatedJobData, disableSubmit, fieldErrorMessages } = state;
  
    const { successMessage, errors } = response;

    const { singleJobData, handleUserJobData, handleDeleteUserJobData } = useAuth();

    const router = useRouter();
      
    // NOTE: Please ensure that input component's don't re-render unnecessarily. i.e the handleChange fn should not render for all. only the one the user is typing in should be allowed to re-render.
  
    const handleSubmit = useCallback(() => {
      if(!disableSubmit){
        handleUpdatedJob(updatedJobData);
        handleUserJobData(updatedJobData);
        dispatch({ type: 'set-disabled-submit', payload: true })
      }
    }, [updatedJobData, disableSubmit]);
  
    const onChangeHandler = useCallback((
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      let jobItem = {...updatedJobData};
      jobItem[e.target.name as string] = e.target.value.trim().length === 0 ? null : e.target.value.trim();
      dispatch({ type: 'set-updated-job-data', payload: jobItem })
    }, [updatedJobData]);
  
    const handleSelectedRadioValue = useCallback((name: string, value: string | string[]) => {
      let jobItem = {...updatedJobData};
      jobItem[name as string] = value;
      dispatch({ type: 'set-updated-job-data', payload: jobItem })
    }, [updatedJobData]);
  
    const handleDeleteJobButton = useCallback(() => {
      handleDeleteJob(id);
      handleDeleteUserJobData();
    }, [id]);

    const handleRedirectToListPage = () => {
      handleCloseModal();
      router.push('/job-listing');
    }
  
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
  
          dispatch({ type: 'set-disabled-submit', payload: !isDataChanged })
        }
      }
    }, [updatedJobData, jobData])
  
    useEffect(() => {
      if(singleJobData === null) {
        getDataSingleJobData(id)
          .then((data) => {
            dispatch({ type: 'set-job-data', payload: data.job });
            dispatch({ type: 'set-updated-job-data', payload: data.job })
            handleUserJobData({...data.job, id})
          })
          .catch(error => {
            // console.log('ERRR', error)
            // console.error('error message', error);
            router.push('/job-listing')         // temp
          });
      }else {

        if(singleJobData.id !== id){
          getDataSingleJobData(id)
          .then((data) => {
            dispatch({ type: 'set-job-data', payload: data.job })
            dispatch({ type: 'set-updated-job-data', payload: data.job })
            handleUserJobData({...data.job, id})
          })
          .catch(error => {
            // console.error('error message', error);
            router.push('/job-listing');
          });
        }else {
          dispatch({ type: 'set-job-data', payload: singleJobData })
          dispatch({ type: 'set-updated-job-data', payload: singleJobData })
    }
      }
    }, [id, singleJobData]); // Re-fetch data if `id` changes
  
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
  
        dispatch({ type: 'set-field-error-messages', payload: errorMessagesObject })
      }
    }, [errors]);
  
    useEffect(() => {
      successMessage && dispatch({ type: 'set-field-error-messages', payload: {} });
    }, [successMessage]);

    useEffect(() => {
      if(jobDeleted) {
        handleOpenModal('success-job-delete-modal')
      }
    }, [jobDeleted])

    return {
        jobData,
        fieldErrorMessages,
        disableSubmit,
        onChangeHandler,
        handleSelectedRadioValue,
        handleSubmit,
        handleDeleteJobButton,
        handleRedirectToListPage
    }
}