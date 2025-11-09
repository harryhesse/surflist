import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import NewAdForm from "./components/ads/NewAdForm";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <NewAdForm />
    </>
  );
}

export default App;
