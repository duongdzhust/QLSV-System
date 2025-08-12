import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashBoardPage';
import StudentListPage from './pages/StudentListPage';
import TeacherListPage from './pages/TeacherListPage';
import SubjectListPage from './pages/SubjectListPage';
import ClassListPage from './pages/ClassListPage';
import GradeEntryPage from './pages/GradeEntryPage';
import MyGradesPage from './pages/MyGradesPage';

import TeacherForm from './form/TeacherForm';
import SubjectForm from './form/SubjectForm';
import ClassForm from './form/ClassForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

        {/* Student */}
        <Route path="/students" element={<ProtectedRoute><StudentListPage /></ProtectedRoute>} />

        {/* Teachers */}
        <Route path="/teachers" element={<ProtectedRoute><TeacherListPage /></ProtectedRoute>} />
        <Route path="/teachers/add" element={<ProtectedRoute><TeacherForm onSuccess={() => window.history.back()} /></ProtectedRoute>} />

        {/* Subjects */}
        <Route path="/subjects" element={<ProtectedRoute><SubjectListPage /></ProtectedRoute>} />
        <Route path="/subjects/add" element={<ProtectedRoute><SubjectForm onSuccess={() => window.history.back()} /></ProtectedRoute>} />

        {/* Classes */}
        <Route path="/classes" element={<ProtectedRoute><ClassListPage /></ProtectedRoute>} />
        <Route path="/classes/add" element={<ProtectedRoute><ClassForm onSuccess={() => window.history.back()} /></ProtectedRoute>} />

        {/* Grades */}
        <Route path="/grades" element={<ProtectedRoute><GradeEntryPage /></ProtectedRoute>} />
        <Route path="/mygrades" element={<ProtectedRoute><MyGradesPage /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
