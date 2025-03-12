interface FieldRowDataProps {
    type: "text" | "email" | "phone" | "password";
    name?: string;
    id: string;
    placeholder?: string;
    labelCopy: string;
    value?: string;
    errorCopy?: string;
}

export interface FieldRowProps extends FieldRowDataProps {
    className?: string;
    cols: "3" | "6" | "12";
    onChange?: (id: string, e: React.ChangeEvent<HTMLInputElement>) => void;
    hideLabel?: boolean;
    showError?: boolean;
    notMandatory?: boolean;
    isDisabled?: boolean;
    clearField?: boolean;
    readonly?: boolean;
}