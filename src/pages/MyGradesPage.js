import React, { useEffect, useState } from 'react';
import axios from 'axios';

const MyGradesPage = () => {
  const [grades, setGrades] = useState([]);

  useEffect(() => {
    const fetchGrades = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/grades/mine', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGrades(res.data);
    };
    fetchGrades();
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">My Grades</h2>
      <table className="table-auto w-full">
        <thead>
          <tr><th>Subject</th><th>Semester</th><th>Score</th></tr>
        </thead>
        <tbody>
          {grades.map((g, i) => (
            <tr key={i}>
              <td>{g.subjectName}</td>
              <td>{g.semester}</td>
              <td>{g.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MyGradesPage;
