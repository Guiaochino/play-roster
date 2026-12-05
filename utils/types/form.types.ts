import type { FieldError } from 'react-hook-form'

export type FormInputProps = {
    label: string;
    value: string;
    placeholder: string;
    description: string;
    type: string;
    errors: FieldError[];
    isRequired?: boolean;
}