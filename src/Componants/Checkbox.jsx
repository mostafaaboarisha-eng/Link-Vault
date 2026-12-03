import { Field } from 'formik'
import React from 'react'

export default function Checkbox({name , label}) {
  return (
    <>
    <label className="text-text-lable block text-[12px] mb-4 ">
      <Field type="checkbox"  className="checkbox mr-2.5 size-4" name={name} />
      <span>{label}</span>
    </label>
    </>
  )
}
