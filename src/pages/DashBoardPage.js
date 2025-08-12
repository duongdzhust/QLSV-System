import React from 'react'; 
import { useNavigate } from 'react-router-dom';
import './LoginPage.css';
const DashboardPage = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Welcome to the Dashboard!</h1>
      <p className="mb-6">You are logged in as <strong>{role}</strong>.</p>

      <div className="space-y-2">
        {role === 'admin' && (
          <>
            <button onClick={() => navigate('/students')} className="btn">Manage Students</button><br/>
            <button onClick={() => navigate('/teachers')} className="btn">Manage Teachers</button><br/>
            <button onClick={() => navigate('/subjects')} className="btn">Manage Subjects</button><br/>
            <button onClick={() => navigate('/classes')} className="btn">Manage Classes</button><br/>
          </>
        )}

        {role === 'teacher' && (
          <>
            <button onClick={() => navigate('/grades')} className="btn">Enter Grades</button><br/>
          </>
        )}

        {role === 'student' && (
          <>
            <button onClick={() => navigate('/mygrades')} className="btn">View My Grades</button><br/>
          </>
        )}
      </div>

      <button onClick={handleLogout} className="mt-6 text-red-500 underline">
        Logout
      </button>
    </div>
  );
};

export default DashboardPage;

