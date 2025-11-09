import { useState } from "react";
import NewAdForm from "./components/ads/NewAdForm";
import Navbar from "./components/layout/Navbar";
import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl grow space-y-10 px-2 py-14 lg:px-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
        {/* <NewAdForm /> */}
      </main>
      <footer className="bg-slate-100 px-4 py-8">Footer</footer>
    </>
  );
}

export default App;
