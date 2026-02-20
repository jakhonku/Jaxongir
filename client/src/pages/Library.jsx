import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMaqoms } from '../api';

const Library = () => {
  const [maqoms, setMaqoms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMaqoms()
      .then(response => {
        setMaqoms(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching maqoms:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loading">Loading library...</div>;

  return (
    <div className="library-page">
      <h2>Maqom Library</h2>
      <div className="maqom-grid">
        {maqoms.map(maqom => (
          <div key={maqom.id} className="maqom-card">
            <h3>{maqom.title}</h3>
            <p>{maqom.description}</p>
            <Link to={`/play/${maqom.id}`} className="btn-secondary">Listen & View</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Library;
