import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FaHospital, 
  FaTachometerAlt, 
  FaUserInjured, 
  FaUserMd, 
  FaCalendarCheck, 
  FaBuilding 
} from 'react-icons/fa';

const Sidebar = () => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2><FaHospital /> <span>HMS</span></h2>
      </div>
      <ul className="sidebar-menu">
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaTachometerAlt /> <span>Dashboard</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/patients" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaUserInjured /> <span>Patients</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/doctors" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaUserMd /> <span>Doctors</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/appointments" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaCalendarCheck /> <span>Appointments</span>
          </NavLink>
        </li>
        <li>
          <NavLink to="/departments" className={({ isActive }) => isActive ? 'active' : ''}>
            <FaBuilding /> <span>Departments</span>
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
