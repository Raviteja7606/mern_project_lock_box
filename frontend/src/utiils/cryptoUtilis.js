import crypto from 'crypto';


export const encryptFile = (fileBuffer, secretKey) => {

  const key = crypto.createHash('sha256').update(secretKey).digest();

  const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv('aes-256-ctr', key, iv);


  const encrypted = Buffer.concat([cipher.update(fileBuffer), cipher.final()]);

  
  return Buffer.concat([iv, encrypted]);
};


export const decryptFile = (encryptedBuffer, secretKey) => {
  
  const key = crypto.createHash('sha256').update(secretKey).digest();

  const iv = encryptedBuffer.slice(0, 16);

  const encrypted = encryptedBuffer.slice(16);

  
  const decipher = crypto.createDecipheriv('aes-256-ctr', key, iv);

  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);

  return decrypted; 
};
    