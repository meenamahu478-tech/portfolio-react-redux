import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [
    { id: "1", title: "E-Commerce App", desc: "MERN stack project" },
    { id: "2", title: "Portfolio Website", desc: "React + Tailwind" },
     { id: "1", title: "E-Commerce App", desc: "MERN stack project" },
    { id: "2", title: "Portfolio Website", desc: "React + Tailwind" },
     { id: "1", title: "E-Commerce App", desc: "MERN stack project" },
    { id: "2", title: "Portfolio Website", desc: "React + Tailwind" },
  ],
};

const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {},
});

export default projectSlice.reducer;