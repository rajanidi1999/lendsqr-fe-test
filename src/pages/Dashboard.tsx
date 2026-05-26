import DashboardLayout from '../layouts/DashboardLayout'
import '../styles/dashboard.scss'

function Dashboard() {
  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <h1>Dashboard</h1>

        <div className="dashboard-cards">
          <div className="dashboard-card">
            <p>Total Users</p>
            <h2>2,453</h2>
          </div>

          <div className="dashboard-card">
            <p>Active Users</p>
            <h2>2,453</h2>
          </div>

          <div className="dashboard-card">
            <p>Users With Loans</p>
            <h2>12,453</h2>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard