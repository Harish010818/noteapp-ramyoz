export default function NoteSkeletons() {
  return (
    <>
      {[1, 2, 3].map(i => (
        <div key={i} className="skeleton-card">
          <div className="skeleton sk-title" />
          <div className="skeleton sk-line" />
          <div className="skeleton sk-line-sm" />
          <div className="skeleton sk-footer" />
        </div>
      ))}
    </>
  );
}