import React, { useEffect, useState } from 'react';
import axios from 'axios';

const GradeEntryPage = () => {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [newGrade, setNewGrade] = useState({ studentId: '', subjectId: '', semester: '', score: '' });

  useEffect(() => {
    axios.get('/api/students').then(res => setStudents(res.data));
    axios.get('/api/subjects').then(res => setSubjects(res.data));
    axios.get('/api/grades').then(res => setGrades(res.data));
  }, []);

  const handleChange = (e) => {
    setNewGrade({ ...newGrade, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post('/api/grades', newGrade);
      setNewGrade({ studentId: '', subjectId: '', semester: '', score: '' });
      const res = await axios.get('/api/grades');
      setGrades(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Enter Grades</h2>

      <div className="space-x-2 mb-4">
        <select name="studentId" value={newGrade.studentId} onChange={handleChange}>
          <option value="">Select Student</option>
          {students.map((s) => <option key={s.id} value={s.id}>{s.fullName}</option>)}
        </select>
        <select name="subjectId" value={newGrade.subjectId} onChange={handleChange}>
          <option value="">Select Subject</option>
          {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <input name="semester" placeholder="Semester" value={newGrade.semester} onChange={handleChange} />
        <input name="score" placeholder="Score" value={newGrade.score} onChange={handleChange} />
        <button onClick={handleSubmit} className="btn">Submit</button>
      </div>

      <ul>
        {grades.map((g, i) => (
          <li key={i}>Student #{g.studentId} - Subject #{g.subjectId} - {g.semester}: {g.score}</li>
        ))}
      </ul>
    </div>
  );
};

export default GradeEntryPage;