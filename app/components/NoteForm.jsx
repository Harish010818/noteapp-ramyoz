import Spinner from "./Spinner";
import { EditIcon, XIcon } from "./icons";

export default function NoteForm({
  title, setTitle,
  content, setContent,
  editId,
  loadingSubmit,
  onSubmit,
  onCancel,
}) {
  return (
    <div className="card">
      {editId && (
        <div className="edit-banner">
          <EditIcon /> Editing note
        </div>
      )}

      <div className="form-group">
        <label className="form-label">Title</label>
        <input
          className="form-input"
          placeholder="Give your note a title…"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !e.shiftKey && onSubmit()}
          disabled={loadingSubmit}
        />
      </div>

      <div className="form-group">
        <label className="form-label">Content</label>
        <textarea
          className="form-textarea"
          placeholder="Write something worth remembering…"
          rows={4}
          value={content}
          onChange={e => setContent(e.target.value)}
          disabled={loadingSubmit}
        />
      </div>

      <div className="form-actions">
        <button
          onClick={onSubmit}
          disabled={loadingSubmit || !title.trim()}
          className="btn btn-primary"
        >
          {loadingSubmit
            ? <><Spinner size={14} color="#fff" /> {editId ? "Updating…" : "Creating…"}</>
            : editId ? "Update Note" : "Create Note"
          }
        </button>
        {editId && (
          <button onClick={onCancel} className="btn btn-ghost">
            <XIcon /> Cancel
          </button>
        )}
      </div>
    </div>
  );
}