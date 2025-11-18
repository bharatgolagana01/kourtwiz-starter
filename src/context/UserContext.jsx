import React, { createContext, useContext, useMemo, useState } from 'react'

const UserContext = createContext(null)

export function UserProvider({ children }) {
  const [user, setUser] = useState(null)         // { id, name, email }
  const [token, setToken] = useState(null)

  const login = (payload) => {
    // In real app, call API then set token + user
    setUser(payload.user)
    setToken(payload.token)
    localStorage.setItem('kw_user', JSON.stringify(payload.user))
    localStorage.setItem('kw_token', payload.token)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('kw_user')
    localStorage.removeItem('kw_token')
  }

  React.useEffect(() => {
    const savedUser = localStorage.getItem('kw_user')
    const savedToken = localStorage.getItem('kw_token')
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser))
      setToken(savedToken)
    }
  }, [])

  const value = useMemo(() => ({ user, token, login, logout }), [user, token])
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}

export const useUser = () => useContext(UserContext)
