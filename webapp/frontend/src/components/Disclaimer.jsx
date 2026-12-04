export default function Disclaimer() {
  return (
    <aside className="disclaimer" role="note">
      <p>
        <strong>This app only works for tomato leaves.</strong> The model was trained only on photos of tomato
        leaves, so it always answers with one of the 10 classes below, even for a photo of something else.
      </p>
      <p>
        For best results, upload a close-up of a <strong>single leaf</strong> on a plain background, in good light.
        This is a student project for learning purposes, not a replacement for an expert diagnosis.
      </p>
    </aside>
  )
}
