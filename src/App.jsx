import { Fragment } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./page/Home"
import ShowallRunning from "./page/ShowallRunning";
import AddRunning from "./page/AddRunning";
import Edit from "./page/Edit";

export default function App() {
  return (
    <Fragment>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/All" element={<ShowallRunning />} />
          <Route path="/Add" element={<AddRunning/>} />
          <Route path="/Edit/:id" element={<Edit />} />
        </Routes>
      </BrowserRouter>
    </Fragment>
  );
}