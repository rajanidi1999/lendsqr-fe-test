import '../styles/dashboardLayout.scss'
import { NavLink, useNavigate } from 'react-router-dom'

function DashboardLayout(props: any) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    navigate('/')
  }

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <h2>Lendsqr</h2>

        <ul>
          <li>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </li>

          <li>
            <NavLink to="/users">Users</NavLink>
          </li>

          <li>
            <NavLink to="/users/1">User Details</NavLink>
          </li>

          <li>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </li>
        </ul>
      </aside>

      <div className="main-content">
        <nav className="navbar">
          <h3>Dashboard</h3>
        </nav>

        <div className="page-content">
          {props.children}
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout