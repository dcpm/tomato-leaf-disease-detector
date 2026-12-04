import { useRef, useState } from 'react'
import { ACCEPTED_TYPES } from '../constants'

export default function UploadPanel({ preview, loading, error, samples, onFileSelected, onAnalyze, onSampleClick }) {
  const inputRef = useRef(null)
  const [dragging, setDragging] = useState(false)

  const openPicker = () => inputRef.current?.click()

  function handleFiles(files) {
    const file = files?.[0]
    if (file) onFileSelected(file)
  }

  return (
    <section className="card">
      <h2>1. Upload a tomato leaf photo</h2>

      <div
        className={`dropzone${dragging ? ' dragging' : ''}`}
        role="button"
        tabIndex={0}
        aria-label="Choose a leaf photo"
        onClick={openPicker}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            openPicker()
          }
        }}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          handleFiles(e.dataTransfer.files)
        }}
      >
        {preview ? (
          <img src={preview} alt="Selected leaf" className="preview" />
        ) : (
          <div className="dropzone-hint">
            <p className="dropzone-title">Drag and drop a photo here</p>
            <p>or click to choose a file (JPEG, PNG or WebP, up to 10 MB)</p>
          </div>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        hidden
        onChange={(e) => {
          handleFiles(e.target.files)
          e.target.value = ''
        }}
      />

      <div className="actions">
        <button className="primary" onClick={onAnalyze} disabled={!preview || loading}>
          {loading ? 'Analyzing…' : 'Analyze leaf'}
        </button>
        {preview && !loading && (
          <button className="secondary" onClick={openPicker}>
            Choose another photo
          </button>
        )}
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {samples.length > 0 && (
        <div className="samples">
          <p>No photo at hand? Try one of these test images (the model never saw them during training):</p>
          <div className="sample-row">
            {samples.map((sample) => (
              <button
                key={sample.file}
                className="sample"
                title={sample.name}
                aria-label={`Try sample: ${sample.name}`}
                disabled={loading}
                onClick={() => onSampleClick(sample)}
              >
                <img src={`/${sample.file}`} alt="" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
