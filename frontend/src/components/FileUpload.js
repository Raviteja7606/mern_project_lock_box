import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = () => {
  const [file, setFile] = useState(null);
  const [secretKey, setSecretKey] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleKeyChange = (e) => {
    setSecretKey(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !secretKey) {
      alert('Please provide a file and secret key');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('secretKey', secretKey);

    try {
      await axios.post('/api/files/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      alert('File uploaded successfully');
    } catch (err) {
      alert('Error uploading file');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="file" onChange={handleFileChange} />
      <input
        type="text"
        placeholder="Enter secret key"
        value={secretKey}
        onChange={handleKeyChange}
      />
      <button type="submit">Upload File</button>
    </form>
  );
};

export default FileUpload;
