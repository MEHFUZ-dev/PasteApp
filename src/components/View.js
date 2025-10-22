import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

function View() {
  const { id } = useParams();
  const pastes = useSelector((state) => state.paste.pastes);
  
  // Find the paste with the matching ID
  const paste = pastes.find(p => p._id === id);

  if (!paste) {
    return (
      <div className="p-4">
        <h2>Paste not found</h2>
        <p>The paste you're looking for doesn't exist or has been deleted.</p>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2>{paste.title}</h2>
      <div className="border p-3 bg-light rounded mt-3">
        <pre style={{ whiteSpace: 'pre-wrap' }}>{paste.content}</pre>
      </div>
      <div className="mt-3 text-muted">
        <small>Created: {new Date(paste.createdAt).toLocaleString()}</small>
      </div>
    </div>
  );
}

export default View;