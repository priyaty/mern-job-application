interface FieldRowDataProps {
    type: "text" | "email" | "phone" | "password";
    name?: string;
    id: string;
    placeholder: string;
    labelCopy: string;
    value?: string;
    notMandatory?: boolean;
    errorCopy?: string;
    showError?: boolean;
}
  
export interface FieldRowProps extends FieldRowDataProps {
    className?: string;
    cols: "3" | "6" | "12";
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    hideLabel?: boolean;
}