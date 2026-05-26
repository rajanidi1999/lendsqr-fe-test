import { useNavigate } from 'react-router-dom'
import '../styles/login.scss'

function Login() {
  const navigate = useNavigate()

  const handleLogin = (e: any) => {
    e.preventDefault()
    navigate('/dashboard')
    localStorage.setItem('isLoggedIn', 'true')
  }

  return (
    <div className="login">
      <div className="login-left">
        <h1>Lendsqr</h1>
        <p>Welcome Back!</p>
      </div>

      <div className="login-right">
        <form onSubmit={handleLogin}>
          <h2>Login</h2>

          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <button type="submit">LOG IN</button>
        </form>
      </div>
    </div>
  )
}

export default Login