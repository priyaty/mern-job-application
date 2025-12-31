import { GenericObjectType } from "@/types/generic.types";
import { JobDataProps } from "."
import { FormDataProps } from "../add-job-template";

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

export type JobDetailReducerState = {
    jobData: JobDataProps | null;
    updatedJobData: JobDataProps;
    disableSubmit: boolean;
    fieldErrorMessages: GenericObjectType;
}

type Action =
| { type: 'set-job-data', payload: JobDataProps | null }
| { type: 'set-updated-job-data', payload: JobDataProps }
| { type: 'set-disabled-submit', payload: boolean }
| { type: 'set-field-error-messages', payload: GenericObjectType }

export const jobDetailReducer = (state: JobDetailReducerState, action: Action) => {
    switch(action.type){
        case 'set-job-data':
            return { ...state, jobData: action.payload }
        case 'set-updated-job-data':
            return { ...state, updatedJobData: action.payload }
        case 'set-disabled-submit':
            return { ...state, disableSubmit: action.payload }
        case 'set-field-error-messages':
            return { ...state, fieldErrorMessages: action.payload }
        default:
            throw new Error('Unhandled action type')
    }
}

export const jobDetailInitialState: JobDetailReducerState = {
    jobData: null,
    updatedJobData: formDataStructure,
    disableSubmit: true,
    fieldErrorMessages: {}
}