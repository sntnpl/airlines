import React from "react";
import { useContext } from "react";
import { ClienteContext } from "../context/ClienteContext";
import Flights from "../components/Flights";
import SideBar from "../elements/Header";

function Voos() {
  const cliente = useContext(ClienteContext);
  return (
    <>
      <SideBar />
      <Flights
        cliente={cliente.cliente}
        loading={cliente.loading}
        erro={cliente.erro}
      />
    </>
  );
}

export default Voos;
