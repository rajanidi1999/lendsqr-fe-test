import { Navigate } from 'react-router-dom'

function ProtectedRoute(props: any) {
  const isLoggedIn = localStorage.getItem('isLoggedIn')

  if (!isLoggedIn) {
    return <Navigate to="/" />
  }

  return props.children
}

export default ProtectedRoute