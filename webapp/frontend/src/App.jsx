import { useEffect, useState } from 'react'
import AboutModel from './components/AboutModel'
import Disclaimer from './components/Disclaimer'
import DiseaseGrid from './components/DiseaseGrid'
import ResultCard from './components/ResultCard'
import UploadPanel from './components/UploadPanel'
import { ACCEPTED_TYPES, MAX_BYTES } from './constants'
import './App.css'

const SERVER_DOWN = 'Cannot reach the model server. Start the backend first (see README).'

export default function App() {
  const [info, setInfo] = useState(null) // model details from /api/info
  const [samples, setSamples] = useState([]) // test images exported by the notebook
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [sampleName, setSampleName] = useState(null) // real class, when a sample image is used
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/info')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error())))
      .then(setInfo)
      .catch(() => setError(SERVER_DOWN))
    fetch('/samples/samples.json')
      .then((res) => (res.ok ? res.json() : []))
      .then(setSamples)
      .catch(() => setSamples([]))
  }, [])

  // Free the memory used by the previous preview image
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview])

  function selectFile(newFile, realClass = null) {
    if (!ACCEPTED_TYPES.includes(newFile.type)) {
      setError('Please choose a JPEG, PNG or WebP image.')
      return false
    }
    if (newFile.size > MAX_BYTES) {
      setError('The image is larger than 10 MB.')
      return false
    }
    setFile(newFile)
    setPreview(URL.createObjectURL(newFile))
    setSampleName(realClass)
    setResult(null)
    setError('')
    return true
  }

  async function analyze(fileToSend = file) {
    if (!fileToSend) return
    setLoading(true)
    setError('')
    try {
      const form = new FormData()
      form.append('file', fileToSend)
      const res = await fetch('/api/predict', { method: 'POST', body: form })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.detail || 'The prediction failed. Please try again.')
      setResult(data)
    } catch (err) {
      setError(err instanceof TypeError ? SERVER_DOWN : err.message)
    } finally {
      setLoading(false)
    }
  }

  async function trySample(sample) {
    const blob = await fetch(`/${sample.file}`).then((res) => res.blob())
    const sampleFile = new File([blob], sample.file.split('/').pop(), { type: blob.type || 'image/jpeg' })
    if (selectFile(sampleFile, sample.name)) analyze(sampleFile)
  }

  return (
    <div className="page">
      <header className="hero">
        <h1>Tomato Leaf Disease Detector</h1>
        <p>
          Upload a photo of a tomato leaf. A deep learning model (ResNet18, trained with PyTorch) will tell you whether
          the leaf is healthy or which of 9 common diseases it has.
        </p>
      </header>

      <main>
        <Disclaimer />

        <div className="workspace">
          <UploadPanel
            preview={preview}
            loading={loading}
            error={error}
            samples={samples}
            onFileSelected={(newFile) => selectFile(newFile)}
            onAnalyze={() => analyze()}
            onSampleClick={trySample}
          />
          <ResultCard result={result} sampleName={sampleName} threshold={info?.confidence_threshold ?? 0.6} />
        </div>

        <DiseaseGrid samples={samples} />
      </main>

      <AboutModel info={info} />
    </div>
  )
}
