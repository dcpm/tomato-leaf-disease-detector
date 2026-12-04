const percent = (value) => `${(value * 100).toFixed(1)}%`

export default function AboutModel({ info }) {
  return (
    <footer className="about">
      <h2>About the model</h2>
      {info ? (
        <p>
          <strong>{info.model_name}</strong>, trained with PyTorch on {info.images.train.toLocaleString()} images from
          the {info.dataset}. On {info.images.test.toLocaleString()} test images it had never seen, it reached{' '}
          <strong>{percent(info.test_metrics.accuracy)}</strong> accuracy and a macro F1-score of{' '}
          <strong>{percent(info.test_metrics.f1)}</strong>.
        </p>
      ) : (
        <p>Model details will appear when the backend is running.</p>
      )}
      <p className="muted">
        The training photos were taken in a lab, one leaf at a time, on plain backgrounds. Photos taken in a field,
        with many leaves and a busy background, can give less accurate results.
      </p>
      <p className="muted">INFO-6147 Deep Learning with PyTorch, Capstone Project.</p>
    </footer>
  )
}
