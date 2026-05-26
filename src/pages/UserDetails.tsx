import '../styles/userDetails.scss'
import { useEffect, useState } from 'react'
import DashboardLayout from '../layouts/DashboardLayout'

function UserDetails() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const storedUser = localStorage.getItem('selectedUser')

    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

 return (
  <DashboardLayout>
    <div className="user-details">
      <h1>User Details</h1>

      {user && (
        <div className="details-card">
          <h2>
            {user.firstName} {user.lastName}
          </h2>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <p>
            <strong>Phone:</strong> {user.phone}
          </p>

          <p>
            <strong>Username:</strong> {user.username}
          </p>

          <p>
            <strong>Company:</strong> {user.company.name}
          </p>

          <p>
            <strong>Address:</strong> {user.address.address}
          </p>
        </div>
      )}
    </div>
  </DashboardLayout>
)
}
export default UserDetails