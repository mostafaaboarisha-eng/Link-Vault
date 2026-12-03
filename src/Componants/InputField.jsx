import { Field } from 'formik'
import React from 'react'

export default function InputField({name ,type,placeholder}) {
  return (
    <>
    <Field name={name} type={type} placeholder={placeholder} className=" block bg-dark-surface-secondary text-text-placeholder p-3 w-full sm:w-field-lg h-10.5  border rounded-lg border-dark-border mb-4 ">
    </Field>
    </>
  )
}
