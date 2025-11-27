import React, { useContext } from "react";
import { ClienteContext } from "../context/ClienteContext";
import Profile from "../components/DashboardHome";
import Header from "../elements/Header";
import Account from "../components/Account";

function Dashboard() {
  const { cliente, loading, erro } = useContext(ClienteContext);

  if (loading) return <p>Carregando dados...</p>;
  if (erro) return <p style={{ color: "red" }}>{erro}</p>;
  if (!cliente) return null;
  return (
    <>
      <Header />
      <Account cliente={cliente} loading={loading} erro={erro} />
    </>
  );
}

export default Dashboard;
