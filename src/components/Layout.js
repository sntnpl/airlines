import React from "react";
import Card from "../components/Card";
import Badge from "../components/Badge";
import { DivMae, Info, DivCards } from "../styles/dashboard";

function Layout() {
  return (
    <>
      <DivMae>
        <Info>
          <h1>Voos</h1>
          <DivCards>
            <Card link="/dashboard/voos" title="Viagens Concluidas" value="2">
              <Badge status="success">Concluidas</Badge>
            </Card>

            <Card link="/dashboard/voos" title="Viagens Pendentes" value="1">
              <Badge status="warning">Pendentes</Badge>
            </Card>

            <Card link="/dashboard/voos" title="Proxima Viagem" value="R$ 401,00">
              <Badge status="info">Financeiro</Badge>
            </Card>
          </DivCards>
        </Info>
        <Info>
          <h1>Financeiro</h1>
          <DivCards>
            <Card link="/dashboard/financeiro" title="Saldo" value="2">
              <Badge status="success">Concluidas</Badge>
            </Card>

            <Card link="/dashboard/financeiro" title="Gasto Mensal" value="1">
              <Badge status="warning">Pendentes</Badge>
            </Card>

            <Card link="/dashboard/financeiro" title="Gasto Total" value="R$ 401,00">
              <Badge status="info">Financeiro</Badge>
            </Card>
          </DivCards>
        </Info>
        <Info>
          <h1>Reservas</h1>
          <DivCards>
            <Card link="/dashboard/financeiro" title="Saldo" value="2">
              <Badge status="success">Concluidas</Badge>
            </Card>

            <Card link="/dashboard/financeiro" title="Gasto Mensal" value="1">
              <Badge status="warning">Pendentes</Badge>
            </Card>

            <Card link="/dashboard/financeiro" title="Gasto Total" value="R$ 401,00">
              <Badge status="info">Financeiro</Badge>
            </Card>
          </DivCards>
        </Info>
      </DivMae>
    </>
  );
}

export default Layout;
