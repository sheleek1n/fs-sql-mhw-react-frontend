export default function ErrorState({ message }) {
  return (
    <div className="error-state">
      <div className="error-badge">!</div>
      <p>{message || "Something went wrong."}</p>
    </div>
  );
}


