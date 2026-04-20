"use client";

import { useEffect, useState, useMemo } from "react";
import NoteForm  from "./components/NoteForm";
import NoteCard  from "./components/NoteCard";
import NoteSearch  from "./components/NoteSearch";
import NoteSkeletons from "./components/NoteSkeletons";

export default function Home() {
  const [notes, setNotes]      = useState([]);
  const [title, setTitle]      = useState("");
  const [content, setContent]    = useState("");
  const [editId, setEditId]     = useState(null);
  const [search, setSearch]     = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [loadingFetch, setLoadingFetch]  = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);

  const fetchNotes = async () => {
    setLoadingFetch(true);
    try {
      const res  = await fetch("/api/notes");
      const data = await res.json();
      setNotes(data);
    } finally {
      setLoadingFetch(false);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const submitNote = async () => {
    if (!title.trim()) return;
    setLoadingSubmit(true);
    try {
      if (editId) {
        await fetch("/api/notes", { method: "PUT",    body: JSON.stringify({ id: editId, title, content }) });
        setEditId(null);
      } else {
        await fetch("/api/notes", { method: "POST",   body: JSON.stringify({ title, content }) });
      }
      setTitle(""); setContent("");
      await fetchNotes();
    } finally {
      setLoadingSubmit(false);
    }
  };

  const deleteNote = async (id) => {
    setDeletingId(id);
    try {
      await fetch("/api/notes", { method: "DELETE", body: JSON.stringify({ id }) });
      await fetchNotes();
    } finally {
      setDeletingId(null);
    }
  };

  const editNote = (note) => {
    setEditId(note._id);
    setTitle(note.title);
    setContent(note.content);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => { setEditId(null); setTitle(""); setContent(""); };

  const filteredNotes = useMemo(() =>
    notes.filter(n => n.title.toLowerCase().includes(search.toLowerCase())),
    [notes, search]
  );

  return (
    <main className="page">

      {/* Header */}
      <div className="header">
        <p className="header-eyebrow">Your personal workspace</p>
        <h1 className="header-title">My <em>Notes</em></h1>
        <div className="header-rule" />
      </div>

      {/* Form */}
      <NoteForm
        title={title}         setTitle={setTitle}
        content={content}     setContent={setContent}
        editId={editId}
        loadingSubmit={loadingSubmit}
        onSubmit={submitNote}
        onCancel={cancelEdit}
      />

      {/* Search */}
      <NoteSearch search={search} setSearch={setSearch} />

      {/* List */}
      {loadingFetch ? (
        <NoteSkeletons />
      ) : (
        <>
          <div className="notes-meta">
            <span className="notes-count">
              {filteredNotes.length} {filteredNotes.length === 1 ? "note" : "notes"}
              {search ? ` for "${search}"` : ""}
            </span>
          </div>

          {filteredNotes.length === 0 ? (
            <div className="empty">
              <div className="empty-icon">{search ? "🔍" : "📄"}</div>
              <p className="empty-text">{search ? "No notes match your search." : "No notes yet."}</p>
              <p className="empty-sub">{search ? "Try a different keyword." : "Create your first note above."}</p>
            </div>
          ) : (
            filteredNotes.map((note, i) => (
              <NoteCard
                key={note._id}
                note={note}
                index={i}
                deletingId={deletingId}
                loadingSubmit={loadingSubmit}
                onEdit={editNote}
                onDelete={deleteNote}
              />
            ))
          )}
        </>
      )}
    </main>
  );
}