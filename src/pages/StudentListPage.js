import React, { useEffect, useState } from 'react';
import axios from 'axios';

const StudentListPage = () => {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get('/api/students');
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`/api/students/${id}`);
      fetchStudents();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Student List</h2>
      <table className="table-auto w-full">
        <thead>
          <tr>
            <th>Code</th><th>Name</th><th>Gender</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.studentCode}</td>
              <td>{s.fullName}</td>
              <td>{s.gender}</td>
              <td>
                <button className="text-blue-500">Edit</button>
                <button className="text-red-500 ml-2" onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentListPage;