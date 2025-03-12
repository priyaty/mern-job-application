interface FieldRowDataProps {
    type?: "text" | "email" | "phone" | "password";
    name?: string;
    id: string;
    placeholder?: string;
    labelCopy: string;
    value?: string;
    errorCopy?: string;
}

export interface FieldRowProps extends FieldRowDataProps {
    className?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    hideLabel?: boolean;
    showError?: boolean;
    notMandatory?: boolean;
    isDisabled?: boolean;
    clearField?: boolean;
    readonly?: boolean;
    textArea?: boolean;
    textAreaRows?: number
}