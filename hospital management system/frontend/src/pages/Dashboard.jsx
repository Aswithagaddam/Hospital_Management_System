import React, { useState, useEffect } from 'react';
import { FaUserInjured, FaUserMd, FaCalendarCheck, FaBuilding } from 'react-icons/fa';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { getDashboardStats } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointments: 0,
    departments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await getDashboardStats();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">
      <Sidebar />
      <div className="main-content">
        <Navbar title="Dashboard" />
        <div className="page-content">
          {loading ? (
            <div className="loading">Loading statistics...</div>
          ) : (
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon patients">
                  <FaUserInjured />
                </div>
                <div className="stat-info">
                  <h3>{stats.patients}</h3>
                  <p>Total Patients</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon doctors">
                  <FaUserMd />
                </div>
                <div className="stat-info">
                  <h3>{stats.doctors}</h3>
                  <p>Total Doctors</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon appointments">
                  <FaCalendarCheck />
                </div>
                <div className="stat-info">
                  <h3>{stats.appointments}</h3>
                  <p>Appointments</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon departments">
                  <FaBuilding />
                </div>
                <div className="stat-info">
                  <h3>{stats.departments}</h3>
                  <p>Departments</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
