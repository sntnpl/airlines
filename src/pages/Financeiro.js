import React, { useContext } from "react";
import SideBar from "../elements/Header";
import { ClienteContext } from "../context/ClienteContext";
import Finance from "../components/Finance";

function Financeiro() {
  const { cliente, loading, erro } = useContext(ClienteContext);

  return (
    <>
      <SideBar />
      <Finance cliente={cliente} loading={loading} erro={erro} />
    </>
  );
}

export default Financeiro;
