import Spinner from "./Spinner";
import { EditIcon, TrashIcon } from "./icons";
import TimeFormat from "../lib/timeformat";

export default function NoteCard({ note, index, deletingId, loadingSubmit, onEdit, onDelete }) {
  const isDeleting = deletingId === note._id;

  return (
    <div
      className={`note-card${isDeleting ? " deleting" : ""}`}
      style={{ animationDelay: `${index * 0.04}s` }}
    >
      <h2 className="note-title">{note.title}</h2>
      {note.content && <p className="note-content">{note.content}</p>}

      <div className="note-footer">
        <span className="note-date">{TimeFormat(note.createdAt)}</span>
        <div className="note-actions">
          <button
            onClick={() => onEdit(note)}
            disabled={!!deletingId || loadingSubmit}
            className="action-btn action-btn-edit"
          >
            <EditIcon /> Edit
          </button>
          <button
            onClick={() => onDelete(note._id)}
            disabled={!!deletingId || loadingSubmit}
            className="action-btn action-btn-delete"
          >
            {isDeleting
              ? <><Spinner size={11} color="currentColor" /> Deleting…</>
              : <><TrashIcon /> Delete</>
            }
          </button>
        </div>
      </div>
    </div>
  );
}