import React from 'react';
import Papa from 'papaparse';

const BulkUpload = ({ onUpload }) => {
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        fetch("http://localhost:5000/api/bulk-upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: result.data }),
        })
          .then((res) => res.json())
          .then(() => onUpload());
      },
    });
  };

  return (
    <div>
      <h3>Bulk Upload (CSV)</h3>
      <input type="file" accept=".csv" onChange={handleFileChange} />
    </div>
  );
};

export default BulkUpload;
