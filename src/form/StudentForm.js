import React, { useState } from 'react';
import axios from 'axios';

const StudentForm = ({ onSuccess }) => {
  const [student, setStudent] = useState({ fullName: '', dob: '', gender: '' });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/students', student);
      setStudent({ fullName: '', dob: '', gender: '' });
      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input name="fullName" placeholder="Full Name" value={student.fullName} onChange={handleChange} />
      <input name="dob" placeholder="Date of Birth" value={student.dob} onChange={handleChange} />
      <input name="gender" placeholder="Gender" value={student.gender} onChange={handleChange} />
      <button type="submit" className="btn">Add Student</button>
    </form>
  );
};

export default StudentForm;
