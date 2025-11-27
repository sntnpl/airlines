import React, { useContext } from "react";
import SideBar from "../elements/Header"; // manter nome consistente
import { ClienteContext } from "../context/ClienteContext";
import Profile from "../components/DashboardHome";

function Dashboard() {
  const { cliente, loading, erro } = useContext(ClienteContext);

  return (
    <>
      <SideBar />
      <Profile cliente={cliente} loading={loading} erro={erro} />
    </>
  );
}

export default Dashboard;
