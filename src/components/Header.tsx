import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks, asset } from '../data/mockData';

type HeaderProps = {
  active?: string;
};

const Header: React.FC<HeaderProps> = ({ active }) => {
  const location = useLocation();
  const current = active ?? location.pathname;
  // Placeholder auth state (replace with real auth wiring)
  const userType: 'candidate' | 'client' | null = null;

  const isActive = (path: string) => {
    const match = path === '/' ? current === '/' : current.startsWith(path);
    return match ? 'active' : '';
  };

  return (
    <header className="site-header mo-left header fullwidth">
      <div className="sticky-header main-bar-wraper navbar-expand-lg">
        <div className="main-bar">
          <div className="container-fluid">
            <div className="logo-header mostion logo-dark">
              <Link to="/">
                <img src={asset('/images/logo-black.png')} alt="GreenHill Consulting" />
              </Link>
            </div>
            <button
              className="navbar-toggler collapsed navicon justify-content-end"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNavDropdown"
              aria-controls="navbarNavDropdown"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <div className="extra-nav nav-guest">
              {userType ? (
                <div className="header-nav">
                  <ul className="nav navbar-nav">
                    <li className="nav-candidate p-0 active">
                      <a href="#">
                        Account <i className="fa fa-chevron-down"></i>
                      </a>
                      <ul className="sub-menu">
                        {userType === 'candidate' && (
                          <>
                            <li>
                              <a href={asset('/candidate/profile')} className="dez-page">
                                <i className="fa fa-user"></i> My Profile
                              </a>
                            </li>
                            <li>
                              <a href={asset('/candidate/my-resume')} className="dez-page">
                                <i className="fa fa-file-alt"></i> My Resume
                              </a>
                            </li>
                            <li>
                              <a href={asset('/candidate/jobs-saved')} className="dez-page">
                                <i className="fa fa-heart"></i> Saved Jobs
                              </a>
                            </li>
                            <li>
                              <a href={asset('/candidate/jobs-applied')} className="dez-page">
                                <i className="fa fa-briefcase"></i> Applied Jobs
                              </a>
                            </li>
                            <li>
                              <a href={asset('/candidate/jobs-alerts')} className="dez-page">
                                <i className="fa fa-bell"></i> Job Alert
                              </a>
                            </li>
                            <li>
                              <a href={asset('/candidate/change-password')} className="dez-page">
                                <i className="fa fa-key"></i> Change Password
                              </a>
                            </li>
                          </>
                        )}
                        {userType === 'client' && (
                          <>
                            <li>
                              <a href={asset('/client/profile')} className="dez-page">
                                <i className="fa fa-user"></i> My Profile
                              </a>
                            </li>
                            <li>
                              <a href={asset('/client/change-password')} className="dez-page">
                                <i className="fa fa-key"></i> Change Password
                              </a>
                            </li>
                          </>
                        )}
                        <li>
                          <a href={asset('/logout')} className="dez-page">
                            <i className="fa fa-sign-out-alt"></i> Log Out
                          </a>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              ) : (
                <>
                  <Link to="/login" className="layout-btn1">
                    <i className="fa fa-user"></i>
                  </Link>
                  <Link to="/sign-up" className="site-button">
                    <i className="fa fa-user"></i> Sign Up
                  </Link>
                  <Link to="/login" className="site-button">
                    <i className="fa fa-lock"></i> Login
                  </Link>
                </>
              )}
            </div>
            <div className="header-nav navbar-collapse collapse justify-content-center" id="navbarNavDropdown">
              <div className="logo-header logo-dark">
                <Link to="/">
                  <img src={asset('/images/logo-black.png')} alt="GreenHill Consulting" />
                </Link>
              </div>
              <ul className="nav navbar-nav">
                {navLinks.map((link) => (
                  <li key={link.to} className={isActive(link.to)}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
