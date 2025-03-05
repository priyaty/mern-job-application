export type UserDataTypes = {
    [key: string]: string
  }
  
export interface RegisterTemplateProps {
    handleSubmit: (data: UserDataTypes) => void;
    status?: number;
    message?: string;
  }