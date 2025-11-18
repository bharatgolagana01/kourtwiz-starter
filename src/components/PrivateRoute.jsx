import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useUser } from '../context/UserContext'
import { UserInfoProvider } from '../context/UserInfoContext'
import { FormProvider } from '../context/FormContext'
import SidebarLayout from './SidebarLayout'

function useIsEditor() {
  const location = useLocation()
  const params = new URLSearchParams(location.search)
  return params.get('mode') === 'editor'
}

export default function PrivateRoute() {
  const { token } = useUser()
  const isEditor = useIsEditor()

  if (!token) {
    return <Navigate to="/login" replace />
  }

  return (
    <UserInfoProvider>
      <FormProvider>
        {isEditor ? (
          <div className="sidebar--outlet-content">
            <Outlet />
          </div>
        ) : (
          <SidebarLayout />
        )}
      </FormProvider>
    </UserInfoProvider>
  )
}
