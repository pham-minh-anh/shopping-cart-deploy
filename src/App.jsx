import { useState } from "react";
import { Outlet, createContext } from "react-router";

export default function App() {
  const [cart, setCart] = useState([]);
  return (
    <>
      <Outlet context={{ cart, setCart }} />
    </>
  );
}
