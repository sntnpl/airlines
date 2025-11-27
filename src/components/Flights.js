import React from "react";
import Card from "../elements/Card";
import Badge from "../elements/StatusBadge";
import { DivMae, Info, DivCards } from "../styles/dashboard";

function Flights({ cliente, loading, erro }) {
  if (loading) return <p>Carregando dados...</p>;
  if (erro) return <p style={{ color: "red" }}>{erro}</p>;
  if (!cliente) return null;

  return (
    <Info>
      <h1>Voos</h1>
      <DivCards>
        <Card
          link="/dashboard/voos"
          title="Viagens Concluídas"
          value={cliente.viagens.concluidas}
        >
          <Badge status="success">Concluídas</Badge>
        </Card>

        <Card
          link="/dashboard/voos"
          title="Viagens Pendentes"
          value={cliente.viagens.pendentes}
        >
          <Badge status="warning">Pendentes</Badge>
        </Card>

        <Card
          link="/dashboard/voos/"
          title="Próxima Viagem"
          value={cliente.viagens.detalhes[1]?.destino || "—"}
        >
          <Badge status="info">Financeiro</Badge>
        </Card>
      </DivCards>
    </Info>
  );
}

export default Flights;
