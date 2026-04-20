import { NextResponse } from "next/server";
import connectDB  from "../../lib/db";
import Note from "../../models/Note";

// GET - fetch notes
export async function GET() {
  await connectDB();
  const notes = await Note.find().sort({ createdAt: -1 });
  return NextResponse.json(notes);
}

// POST - create note
export async function POST(req) {
  await connectDB();
  const { title, content } = await req.json();
  const note = await Note.create({ title, content });
  return NextResponse.json(note);
}

// PUT - update note
export async function PUT(req) {
  await connectDB();
  const { id, title, content } = await req.json();
  const note = await Note.findByIdAndUpdate(
    id,
    { title, content },
    { new: true }
  );
  return NextResponse.json(note);
}

// DELETE - delete note
export async function DELETE(req) {
  await connectDB();
  const { id } = await req.json();
  await Note.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}
