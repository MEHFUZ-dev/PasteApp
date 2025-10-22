import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromPastes } from "../redux/pasteSlice";

import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";



function Paste() {
  const pastes = useSelector((state) => state.paste.pastes);

  const [searchTerm, setSearchTerm] = React.useState("");

  const dispatch = useDispatch();

  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())

  
  );
  
const navigate = useNavigate();

  function handleDelete(pasteID) {
    dispatch(removeFromPastes(pasteID));
  }

  function handleShare(paste) {
    const shareData = `${window.location.origin}/pastes/${paste._id}`;
    navigator.clipboard.writeText(shareData)
    .then(() => {
    toast.success("Link copied to clipboard")})
    .catch((err) => {
      toast.error("Failed to copy link: " + err);
    });
  }

  function handleEdit(paste) {
  navigate(`/?pasteId=${paste._id}`);
}
    


  return (
    <div>
      
      <input
        type="search"
        placeholder="Search pastes..."
        value={searchTerm}    
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <div>
        {
          filteredPastes.length > 0 && 
          filteredPastes.map((paste) => {
            return (
              <div className="border" key={paste._id}>
                <div>
                {paste.title}

                  </div>
                <div>
                {paste.content}

                  </div>
                  <div className="flex flex-row gap-4 place-content-evenly">
                    <button
                    onClick={() => handleEdit(paste)}>
                      Edit
                    </button>
                    <button
                    onClick={() => navigate(`/pastes/${paste._id}`)}>
                      View
                    </button>
                    <button onClick={() => handleDelete(paste?._id)}>
                      Delete
                    </button>
                    <button onClick={() => {
                      navigator.clipboard.writeText(paste?.content)
                      toast.success("Copied to clipboard")
                    }}>
                      Copy
                    </button>
                    <button
                    className="btn btn-sm btn-outline-warning"
                    onClick={() =>handleShare(paste)}>
                      Share
                    </button>
                    </div>
                    <div>
                      {paste.createdAt}
                      </div>
              </div>
            )
          })
        }
      </div>
    </div>
  );
}
export default Paste;