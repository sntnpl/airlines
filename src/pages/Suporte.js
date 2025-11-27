import React, { useContext } from "react";
import Header from "../elements/Header";
import { ClienteContext } from "../context/ClienteContext";
import Suport from "../components/Suport";

function Suporte() {
  const { cliente, loading, erro } = useContext(ClienteContext);

  return (
    <>
      <Header />
      <Suport cliente={cliente} loading={loading} erro={erro} />
    </>
  );
}

export default Suporte;
