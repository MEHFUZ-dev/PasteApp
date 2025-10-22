import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
  pastes:localStorage.getItem("pastes") ? JSON.parse(localStorage.getItem("pastes")) : [],

}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPastes: (state,action) => {
        const paste = action.payload;
        state.pastes.push(paste);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast("Paste created successfully ")

    },
    updateToPastes: (state,action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((p) => p._id === paste._id);
      if(index >= 0){

        state.pastes[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste updated successfully ")
      }
      
    },
    resetAllPastes: (state, action) => {
      state.pastes = [];
      
    },
    removeFromPastes: (state, action) => {
      const pasteId = action.payload;

      console.log("Removing paste with ID:", pasteId);
      const index = state.pastes.findIndex((p) => p._id === pasteId);
      if(index >= 0){

        state.pastes = state.pastes.filter((p) => p._id !== pasteId);
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste deleted successfully ")
      }
      
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPastes, updateToPastes, resetAllPastes, removeFromPastes } = pasteSlice.actions;


export default pasteSlice.reducer