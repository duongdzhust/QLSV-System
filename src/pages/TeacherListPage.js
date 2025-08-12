import React, { useEffect, useState } from 'react';
import axios from 'axios';

const TeacherListPage = () => {
  const [teachers, setTeachers] = useState([]);

  const fetchTeachers = async () => {
    try {
      const res = await axios.get('/api/teachers');
      setTeachers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTeacher = async (id) => {
    try {
      await axios.delete(`/api/teachers/${id}`);
      fetchTeachers();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Teacher List</h2>
      <table className="table-auto w-full">
        <thead>
          <tr>
            <th>Full Name</th><th>Email</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.id}>
              <td>{t.fullName}</td>
              <td>{t.email}</td>
              <td>
                <button className="text-blue-500">Edit</button>
                <button className="text-red-500 ml-2" onClick={() => deleteTeacher(t.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TeacherListPage;