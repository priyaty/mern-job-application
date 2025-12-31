import { GenericObjectType } from "@/types/generic.types";

// export type UserDataTypes = {
//     [key: string]: string
//   }
  
export interface RegisterTemplateProps {
    handleSubmit: (data: GenericObjectType) => void;
    response: any;
    registrationStatus: boolean;
  }