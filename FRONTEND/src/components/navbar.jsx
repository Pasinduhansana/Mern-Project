import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const isMaintenance = user?.role === 'maintenance';

  const handleLogout = () => {
    logout();
    navigate('/');
  };


  return (
    <header className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-3xl font-bold text-primary font-mono tracking-tight hover:text-primary-focus transition-colors">
            LeafSphere 
          </Link>
          
          {/* Navigation */}
          <nav>
            <ul className="flex items-center space-x-6 text-lg font-medium">
              <li>
                <Link to="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              
              {/* Show these links only when authenticated */}
              {isAuthenticated && (
                <>
                  <li>
                    <Link to="/addprogress" className="hover:text-primary transition-colors">
                      Add Progress
                    </Link>
                  </li>
                  <li>
                    <Link to="/customerprogress" className="hover:text-primary transition-colors">
                      Customer Progress
                    </Link>
                  </li>
                
                </>
              )}
              

              {/* Conditional rendering based on role */}
                {isAuthenticated && (
                  <>
                    {isMaintenance ? (
                      <li>
                        <Link to="/maintenance" className="hover:text-primary transition-colors">
                          Maintenance
                        </Link>
                      </li>
                    ) : (
                      <li>
                        <Link to="/orders" className="hover:text-primary transition-colors">
                          My Orders
                        </Link>
                      </li>
                    )}
                  </>
                )}
                

              {/* Authentication Links */}
              {isAuthenticated ? (
                // Show Profile Dropdown when AUTHENTICATED
                <li className="relative group">
                  <button className="flex items-center space-x-2 hover:text-primary transition-colors">
                    <FaUser className="h-4 w-4" />
                    <span>{user?.name || 'Profile'}</span>
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {/* Dropdown Menu */}
                  <div className="absolute right-0 mt-2 w-48 bg-base-100 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                    <div className="py-1">
                      <Link 
                        to="/profile" 
                        className="flex items-center px-4 py-2 text-sm hover:bg-base-200 transition-colors"
                      >
                        <FaUser className="mr-3 h-4 w-4" />
                        My Profile
                      </Link>
                      <div className="border-t border-base-content/10"></div>
                      <button 
                        onClick={handleLogout}
                        className="flex items-center w-full text-left px-4 py-2 text-sm hover:bg-base-200 transition-colors text-error"
                      >
                        <FaSignOutAlt className="mr-3 h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  </div>
                </li>
              ) : (
                // Show Login/Register when NOT AUTHENTICATED
                <>
                  <li>
                    <Link to="/login" className="hover:text-primary transition-colors">
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="btn btn-primary btn-sm">
                      Register
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;