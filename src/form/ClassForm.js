import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ClassForm = ({ onSuccess }) => {
  const [classData, setClassData] = useState({ classCode: '', name: '', subjectId: '', teacherId: '', semester: '' });
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);

  useEffect(() => {
    axios.get('/api/subjects').then(res => setSubjects(res.data));
    axios.get('/api/teachers').then(res => setTeachers(res.data));
  }, []);

  const handleChange = (e) => {
    setClassData({ ...classData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/classes', classData);
      setClassData({ classCode: '', name: '', subjectId: '', teacherId: '', semester: '' });
      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input name="classCode" placeholder="Class Code" value={classData.classCode} onChange={handleChange} />
      <input name="name" placeholder="Class Name" value={classData.name} onChange={handleChange} />
      <select name="subjectId" value={classData.subjectId} onChange={handleChange}>
        <option value="">Select Subject</option>
        {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
      </select>
      <select name="teacherId" value={classData.teacherId} onChange={handleChange}>
        <option value="">Select Teacher</option>
        {teachers.map((t) => <option key={t.id} value={t.id}>{t.fullName}</option>)}
      </select>
      <input name="semester" placeholder="Semester" value={classData.semester} onChange={handleChange} />
      <button type="submit" className="btn">Add Class</button>
    </form>
  );
};

export default ClassForm;
