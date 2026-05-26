import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardLayout from '../layouts/DashboardLayout'
import { getUsers } from '../services/userService'
import '../styles/users.scss'

function Users() {
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const navigate = useNavigate()

  const usersPerPage = 10

  const lastUserIndex = currentPage * usersPerPage
  const firstUserIndex = lastUserIndex - usersPerPage

  const currentUsers = users.slice(firstUserIndex, lastUserIndex)

  const totalPages = Math.ceil(users.length / usersPerPage)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const data = await getUsers()
      setUsers(data)
    } catch {
      setError('Failed to load users')
    } finally {
      setLoading(false)
    }
  }

  const handleUserClick = (user: any) => {
    localStorage.setItem('selectedUser', JSON.stringify(user))
    navigate(`/users/${user.id}`)
  }

  return (
    <DashboardLayout>
      <div className="users-page">
        <h1>Users</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <p>USERS</p>
            <h2>2,453</h2>
          </div>

          <div className="stat-card">
            <p>ACTIVE USERS</p>
            <h2>2,453</h2>
          </div>

          <div className="stat-card">
            <p>USERS WITH LOANS</p>
            <h2>12,453</h2>
          </div>

          <div className="stat-card">
            <p>USERS WITH SAVINGS</p>
            <h2>102,453</h2>
          </div>
        </div>

        {loading && <p>Loading users...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && (
          <>
            <div className="users-table">
              <table>
                <thead>
                  <tr>
                    <th>ORGANIZATION</th>
                    <th>USERNAME</th>
                    <th>EMAIL</th>
                    <th>PHONE NUMBER</th>
                    <th>DATE JOINED</th>
                    <th>STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {currentUsers.map((user) => (
                    <tr
                      key={user.id}
                      onClick={() => handleUserClick(user)}
                      style={{ cursor: 'pointer' }}
                    >
                      <td>{user.company.name}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>{user.birthDate}</td>
                      <td>Active</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div
  className="pagination"
  style={{
    marginTop: '20px',
    display: 'flex',
    gap: '20px',
    alignItems: 'center'
  }}
>
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                Previous
              </button>

              <span>
                Page {currentPage} of {totalPages}
              </span>

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Users