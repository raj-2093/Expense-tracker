import { Input } from '@headlessui/react'
import React, { useState } from 'react'

export default function InputField({
    type,
    value,
    onChange,
    placeholder,
    required
}) {

  const [invalid, setInvalid] = useState(false);

  return (
    <div className='w-full max-w-[400px] min-w-[250px] ml-auto mr-auto'>
      {/* <input type={type} onChange={onChange} value={value} placeholder={placeholder} className="field outline-0 border border-border-muted focus:border-border p-3 rounded-md w-full" /> */}
      <Input type={type} name={placeholder} required={required} placeholder={placeholder} value={value} onChange={onChange} onInvalid={(e) => {
        setInvalid(true);
      }} invalid={invalid} className={"field outline-0 border border-border-muted data-focus:border-border p-3 rounded-md w-full data-invalid:border-red-400"}></Input>
    </div>
  )
}
