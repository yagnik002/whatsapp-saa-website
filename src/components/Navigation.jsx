import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MessageCircle, LogOut } from 'lucide-react'

export default function Navigation({ isAuthenticated, onLogout }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/')
  }

  return (
    <nav className="bg-green-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <MessageCircle size={28} />
          <span>WhatsApp Bot ERP</span>
        </Link>

        <div className="flex items-center gap-6">
          {!isAuthenticated ? (
            <>
              <Link to="/login" className="hover:text-green-100">
                Login
              </Link>
              <Link to="/register" className="bg-white text-green-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100">
                Register
              </Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" className="hover:text-green-100">
                Dashboard
              </Link>
              <Link to="/bot-setup" className="hover:text-green-100">
                Bot Setup
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 hover:text-green-100"
              >
                <LogOut size={20} />
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
