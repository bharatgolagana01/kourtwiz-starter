import React, { createContext, useContext, useState, useMemo } from 'react'

const UserInfoContext = createContext(null)

export function UserInfoProvider({ children }) {
  const [info, setInfo] = useState(null) // extend with club, permissions, etc.

  const value = useMemo(() => ({ info, setInfo }), [info])

  return <UserInfoContext.Provider value={value}>{children}</UserInfoContext.Provider>
}

export const useUserInfo = () => useContext(UserInfoContext)
