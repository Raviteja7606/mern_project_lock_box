import React, { useState } from 'react';
import axios from 'axios';
import crypto from 'crypto';

const FileDecrypt = () => {
  const [fileId, setFileId] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [decryptedFile, setDecryptedFile] = useState(null);

  const handleFileIdChange = (e) => {
    setFileId(e.target.value);
  };

  const handleKeyChange = (e) => {
    setSecretKey(e.target.value);
  };

  const handleDecrypt = async () => {
    if (!fileId || !secretKey) {
      alert('Please provide file ID and secret key');
      return;
    }

    try {
      const response = await axios.get(`/api/files/${fileId}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        responseType: 'arraybuffer',
      });

      const decipher = crypto.createDecipheriv(
        'aes-256-ctr',
        Buffer.from(secretKey),
        Buffer.from(response.data.slice(0, 16))
      );

      const decrypted = Buffer.concat([
        decipher.update(response.data.slice(16)),
        decipher.final(),
      ]);

      const blob = new Blob([decrypted], { type: response.headers['content-type'] });
      const url = URL.createObjectURL(blob);
      setDecryptedFile(url);
    } catch (err) {
      alert('Error decrypting file');
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter file ID"
        value={fileId}
        onChange={handleFileIdChange}
      />
      <input
        type="text"
        placeholder="Enter secret key"
        value={secretKey}
        onChange={handleKeyChange}
      />
      <button onClick={handleDecrypt}>Decrypt File</button>
      {decryptedFile && (
        <a href={decryptedFile} download>
          Download Decrypted File
        </a>
      )}
    </div>
  );
};

export default FileDecrypt;
