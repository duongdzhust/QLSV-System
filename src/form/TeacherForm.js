import React, { useState } from 'react';
import axios from 'axios';

const TeacherForm = ({ onSuccess }) => {
  const [teacher, setTeacher] = useState({ fullName: '', email: '' });

  const handleChange = (e) => {
    setTeacher({ ...teacher, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/teachers', teacher);
      setTeacher({ fullName: '', email: '' });
      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input name="fullName" placeholder="Full Name" value={teacher.fullName} onChange={handleChange} />
      <input name="email" placeholder="Email" value={teacher.email} onChange={handleChange} />
      <button type="submit" className="btn">Add Teacher</button>
    </form>
  );
};

export default TeacherForm;