import { DISEASES } from '../data/diseases'

const percent = (value) => `${(value * 100).toFixed(1)}%`

export default function ResultCard({ result, sampleName, threshold }) {
  if (!result) {
    return (
      <section className="card result empty">
        <h2>2. Result</h2>
        <p className="muted">Upload a photo and click “Analyze leaf”. The diagnosis will appear here.</p>
      </section>
    )
  }

  const { prediction, top3, is_healthy: isHealthy, low_confidence: lowConfidence } = result
  const disease = DISEASES[prediction.key]

  return (
    <section className="card result" aria-live="polite">
      <h2>2. Result</h2>

      <div className="result-header">
        <span className={`badge ${isHealthy ? 'badge-healthy' : 'badge-diseased'}`}>
          {isHealthy ? 'Healthy leaf' : 'Disease detected'}
        </span>
        <h3>{disease?.name ?? prediction.name}</h3>
        <p className="confidence">{percent(prediction.confidence)} confidence</p>
      </div>

      {lowConfidence && (
        <p className="warning">
          The model is not sure about this photo (confidence below {percent(threshold)}). Is it a single tomato leaf,
          in focus and in good light? Try another photo.
        </p>
      )}

      {sampleName && (
        <p className="muted">
          Real class of this sample: <strong>{sampleName}</strong>
        </p>
      )}

      <h4>Top 3 predictions</h4>
      <ul className="bars">
        {top3.map((item) => (
          <li key={item.key}>
            <span className="bar-label">{item.name}</span>
            <span className="bar">
              <span className="bar-fill" style={{ width: percent(item.confidence) }} />
            </span>
            <span className="bar-value">{percent(item.confidence)}</span>
          </li>
        ))}
      </ul>

      {disease && (
        <div className="details">
          <p>
            <span className={`type type-${disease.type.toLowerCase().replace(' ', '-')}`}>{disease.type}</span>{' '}
            {disease.cause}
          </p>
          <h4>What it looks like</h4>
          <p>{disease.symptoms}</p>
          <h4>What you can do</h4>
          <ul>
            {disease.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}
