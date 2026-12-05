import { FormInputProps } from '@/utils/types/form.types'
import {
    Field, 
    FieldDescription,
    FieldLabel,
    FieldError,
    } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'

const FormInput = ({ label, value, placeholder, description, type, errors, isRequired }: FormInputProps) => {
  return (
    <>
        <Field>
          <FieldLabel>
            {label}
            {isRequired &&<span className="text-red-500">*</span>}
          </FieldLabel>
          <Input value={value} type={type} placeholder={placeholder} />
          {description && <FieldDescription>{description}</FieldDescription>}
          {errors.length > 0 && <FieldError errors={errors} />}
        </Field>
    </>
  )
}

export default FormInput