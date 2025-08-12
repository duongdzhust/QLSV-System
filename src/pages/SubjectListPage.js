import React, { useEffect, useState } from 'react';
import axios from 'axios';

const SubjectListPage = () => {
  const [subjects, setSubjects] = useState([]);

  const fetchSubjects = async () => {
    try {
      const res = await axios.get('/api/subjects');
      setSubjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteSubject = async (id) => {
    try {
      await axios.delete(`/api/subjects/${id}`);
      fetchSubjects();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Subject List</h2>
      <table className="table-auto w-full">
        <thead>
          <tr>
            <th>Name</th><th>Credits</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.credits}</td>
              <td>
                <button className="text-blue-500">Edit</button>
                <button className="text-red-500 ml-2" onClick={() => deleteSubject(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SubjectListPage;
