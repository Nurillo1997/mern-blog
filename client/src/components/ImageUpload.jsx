import { useState, useRef, useEffect } from 'react'
import { uploadImage } from '../services/uploadService'
import styles from './ImageUpload.module.css'

const ImageUpload = ({ value, onChange, onUploadStart, onUploadEnd }) => {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState(null)
  const [preview, setPreview] = useState(null)
  const inputRef = useRef(null)

  useEffect(() => {
    setPreview(value || null)
  }, [value])

  const handleFileChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => setPreview(reader.result)
    reader.readAsDataURL(file)

    setUploading(true)
    setError(null)
    onUploadStart?.()
    try {
      const res = await uploadImage(file)
      onChange(res.data.url)
    } catch (err) {
      setError('Rasm yuklashda xato')
      setPreview(null)
    } finally {
      setUploading(false)
      onUploadEnd?.()
    }
  }

  const handleRemove = () => {
    setPreview(null)
    onChange('')
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className={styles.container}>
      {preview ? (
        <div className={styles.preview}>
          <img src={preview} alt="Preview" className={styles.previewImg} />
          {!uploading && (
            <button type="button" onClick={handleRemove} className={styles.removeBtn}>
              ✕ Rasmni olib tashlash
            </button>
          )}
        </div>
      ) : (
        <div className={styles.dropzone} onClick={() => !uploading && inputRef.current?.click()}>
          {uploading ? (
            <p className={styles.uploading}>Yuklanmoqda...</p>
          ) : (
            <>
              <div className={styles.icon}>🖼️</div>
              <p className={styles.text}>Muqova rasmini yuklang</p>
              <p className={styles.hint}>JPG, PNG, WEBP — max 5MB</p>
            </>
          )}
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  )
}

export default ImageUpload