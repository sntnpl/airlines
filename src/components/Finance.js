import React from "react";
import Card from "../elements/Card";
import Badge from "../elements/StatusBadge";
import { DivMae, Info, DivCards } from "../styles/dashboard";
import { useContext } from "react";
import { ClienteContext } from "../context/ClienteContext";

function Finance() {
  const { cliente, loading, erro } = useContext(ClienteContext);

  if (loading) return <p>Carregando dados...</p>;
  if (erro) return <p style={{ color: "red" }}>{erro}</p>;
  if (!cliente) return null;
  return (
    <Info>
      <h1>Financeiro</h1>
      <DivCards>
        <Card
          link="/dashboard/financeiro"
          title="Saldo"
          value={`R$ ${cliente.conta.saldo.toFixed(2)}`}
        >
          <Badge status="success">Saldo</Badge>
        </Card>

        <Card
          link="/dashboard/financeiro"
          title="Gasto Mensal"
          value={`R$ ${cliente.financeiroResumo.gastoMes.toFixed(2)}`}
        >
          <Badge status="warning">Mensal</Badge>
        </Card>

        <Card
          link="/dashboard/financeiro"
          title="Gasto Total"
          value={`R$ ${cliente.financeiroResumo.gastoTotal.toFixed(2)}`}
        >
          <Badge status="info">Total</Badge>
        </Card>
      </DivCards>
    </Info>
  );
}

export default Finance;
