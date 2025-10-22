import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { addToPastes, updateToPastes } from "../redux/pasteSlice";




function Home() {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteID = searchParams.get("pasteId");
  const dispatch = useDispatch();
    const pastes = useSelector((state) => state.paste.pastes);

  function createPaste() {
    const paste = {
      title : title,
      content: value,
      _id: pasteID || Date.now().toString(),
      createAt: new Date().toISOString(),

    };
    if(pasteID){
      // create new paste
      dispatch(updateToPastes(paste));
    }
    else{
      dispatch(addToPastes(paste));
    }

    setTitle("");
    setValue("");
    setSearchParams({});
  }

    useEffect(() => {
    if (pasteID) {
      const existingPaste = pastes.find(p => p._id === pasteID);
      if (existingPaste) {
        setTitle(existingPaste.title);
        setValue(existingPaste.content);
      }
    }
     }, [pasteID, pastes]);

  return (
    <nav className="p-3">
      <div className="input-group flex-nowrap mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Username"
          aria-label="Username"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-describedby="addon-wrapping"
        />
        <button
        onClick={createPaste}
        type="button" className="btn btn-primary">
          {pasteID ? "Update Paste" : "Create New Paste"}
        </button>
      </div>

      <div className="form-floating">
        <textarea
          className="form-control"
          placeholder="Leave a comment here"
          id="floatingTextarea2"
          style={{ height: "100px" }}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        ></textarea>
        <label htmlFor="floatingTextarea2">enter content here</label>
      </div>
    </nav>
  );
}

export default Home;
