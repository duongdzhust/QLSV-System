import React, { useState } from 'react';
import axios from 'axios';

const SubjectForm = ({ onSuccess }) => {
  const [subject, setSubject] = useState({ name: '', credits: '' });

  const handleChange = (e) => {
    setSubject({ ...subject, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/subjects', subject);
      setSubject({ name: '', credits: '' });
      onSuccess();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input name="name" placeholder="Subject Name" value={subject.name} onChange={handleChange} />
      <input name="credits" placeholder="Credits" value={subject.credits} onChange={handleChange} />
      <button type="submit" className="btn">Add Subject</button>
    </form>
  );
};

export default SubjectForm;