import { DISEASES } from '../data/diseases'

export default function DiseaseGrid({ samples }) {
  const imageFor = (key) => samples.find((sample) => sample.key === key)?.file

  return (
    <section className="card">
      <h2>What can this app recognize?</h2>
      <p className="muted">
        The model knows <strong>10 classes</strong> of tomato leaves: 9 diseases and healthy leaves. It cannot
        recognize other plants or other tomato problems.
      </p>
      <div className="disease-grid">
        {Object.entries(DISEASES).map(([key, disease]) => (
          <article key={key} className="disease-card">
            {imageFor(key) && <img src={`/${imageFor(key)}`} alt={`Tomato leaf: ${disease.name}`} loading="lazy" />}
            <div className="disease-card-body">
              <h3>{disease.name}</h3>
              <span className={`type type-${disease.type.toLowerCase().replace(' ', '-')}`}>{disease.type}</span>
              <p>{disease.symptoms}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
