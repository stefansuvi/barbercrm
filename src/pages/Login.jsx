import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from '../style'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (username === 'admin' && password === 'admin') {
      navigate('/crm')
    } else {
      setError('Wrong username or password!')
    }
  }

  return (
    <div className={`bg-primary flex justify-center items-center min-h-screen ${styles.paddingX}`}>
      <form onSubmit={handleSubmit} className="bg-black-gradient p-8 rounded-lg w-[350px]">
        <h2 className="text-white text-2xl font-poppins mb-6 text-center">Login</h2>
        
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-3 mb-4 rounded bg-gray-800 text-white outline-none"
        />
        
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-6 rounded bg-gray-800 text-white outline-none"
        />

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded transition"
        >
          Sign In
        </button>
      </form>
    </div>
  )
}

export default Login
