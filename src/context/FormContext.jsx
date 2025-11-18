import React, { createContext, useContext, useState, useMemo } from 'react'

const FormContext = createContext(null)

export function FormProvider({ children }) {
  const [isDirty, setIsDirty] = useState(false)

  const value = useMemo(() => ({ isDirty, setIsDirty }), [isDirty])

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>
}

export const useFormContext = () => useContext(FormContext)
