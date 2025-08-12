import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ClassListPage = () => {
  const [classes, setClasses] = useState([]);

  const fetchClasses = async () => {
    try {
      const res = await axios.get('/api/classes');
      setClasses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteClass = async (id) => {
    try {
      await axios.delete(`/api/classes/${id}`);
      fetchClasses();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Class List</h2>
      <table className="table-auto w-full">
        <thead>
          <tr>
            <th>Code</th><th>Name</th><th>Semester</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c) => (
            <tr key={c.id}>
              <td>{c.classCode}</td>
              <td>{c.name}</td>
              <td>{c.semester}</td>
              <td>
                <button className="text-blue-500">Edit</button>
                <button className="text-red-500 ml-2" onClick={() => deleteClass(c.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClassListPage;