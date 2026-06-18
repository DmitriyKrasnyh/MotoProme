import { useState, useRef } from 'react';
import { uploadImages } from '../../api/admin.js';
import styles from './ImageUpload.module.css';

export default function ImageUpload({ onUploaded }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  async function handleFiles(files) {
    if (!files.length) return;
    setUploading(true);
    setError(null);
    try {
      const urls = await uploadImages(files);
      onUploaded(urls);
    } catch (err) {
      setError(err.message);
    }
    setUploading(false);
  }

  function onDrop(e) {
    e.preventDefault();
    setDragging(false);
    handleFiles([...e.dataTransfer.files]);
  }

  function onDragOver(e) {
    e.preventDefault();
    setDragging(true);
  }

  return (
    <div
      className={`${styles.zone} ${dragging ? styles.dragging : ''} ${uploading ? styles.uploading : ''}`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={() => setDragging(false)}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        multiple
        className={styles.fileInput}
        onChange={e => handleFiles([...e.target.files])}
      />
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="17 8 12 3 7 8"/>
        <line x1="12" y1="3" x2="12" y2="15"/>
      </svg>
      <span className={styles.text}>
        {uploading ? 'Загрузка...' : 'Перетащите фото или нажмите для выбора'}
      </span>
      <span className={styles.hint}>JPG, PNG, WebP · до 5 МБ · до 10 файлов</span>
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
