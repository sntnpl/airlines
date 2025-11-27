// Suport.js
import React, { useState } from "react";
import {
  DivMae,
  Info,
  Title,
  ValueProfile,
  InfoProfile,
  ProfileImg,
  Button,
} from "../styles/profile.styles";
import InfoCard from "../elements/InfoCard";
import StatusBadge from "../elements/StatusBadge";
import { theme } from "../styles/theme";

// Mapeia status de tickets para badges semânticas
const mapTicketStatus = (raw) => {
  const s = (raw || "").toLowerCase();
  if (s === "resolvido") return { label: "Resolvido", status: "success" };
  if (s === "em andamento") return { label: "Em andamento", status: "info" };
  if (s === "aberto" || s === "pendente")
    return { label: s === "aberto" ? "Aberto" : "Pendente", status: "warning" };
  if (s === "fechado") return { label: "Fechado", status: "neutral" };
  return { label: raw || "Indefinido", status: "neutral" };
};

// Mapeia tipo da mensagem para badge
const mapMessageType = (tipo) => {
  const t = (tipo || "").toLowerCase();
  if (t === "suporte") return { label: "Suporte", status: "info" };
  if (t === "chatbot") return { label: "Chatbot", status: "neutral" };
  return { label: tipo || "Indefinido", status: "neutral" };
};

function Suport({ cliente, onChangePreferencias }) {
  if (!cliente) return <p>Dados não disponíveis</p>;

  const perfil = cliente.perfil;
  const suporte = cliente.comunicacaoSuporte;

  if (!perfil) return <p>Perfil não disponível</p>;
  if (!suporte) return <p>Sem dados de suporte</p>;

  // Estado para expandir listas
  const [showAllTickets, setShowAllTickets] = useState(false);
  const [showAllMessages, setShowAllMessages] = useState(false);
  const [showAllNotifs, setShowAllNotifs] = useState(false);

  // Canal preferido editável
  const [canalPreferido, setCanalPreferido] = useState(
    suporte.preferenciasContato?.canalPreferido || "email"
  );
  const canaisDisponiveis = ["email", "chat", "telefone"];

  const handleSalvarPreferencias = () => {
    if (typeof onChangePreferencias === "function") {
      onChangePreferencias({ canalPreferido });
    }
  };

  // Helpers para limitar a 3 itens
  const limitList = (list, showAll) => (showAll ? list : list.slice(0, 3));

  return (
    <DivMae>
      <Info>
        {/* Cabeçalho */}
        <InfoProfile>
          <ProfileImg src={perfil.fotoPerfil} alt="Foto de perfil" />
          <ValueProfile>{perfil?.nome || "Não informado"}</ValueProfile>
        </InfoProfile>

        <Title>Suporte</Title>

        {/* Tickets */}
        <InfoCard
          title="Tickets"
          actions={
            suporte.tickets?.length > 3 && (
              <Button onClick={() => setShowAllTickets(!showAllTickets)}>
                {showAllTickets ? "Ver menos" : "Ver todos"}
              </Button>
            )
          }
        >
          {suporte.tickets?.length ? (
            limitList(suporte.tickets, showAllTickets).map((ticket) => {
              const { label, status } = mapTicketStatus(ticket.status);
              return (
                <ValueProfile key={ticket.id}>
                  #{ticket.id} — {ticket.assunto} —{" "}
                  <StatusBadge status={status}>{label}</StatusBadge>
                  {"  "}
                  Prioridade: {ticket.prioridade} • Canal: {ticket.canal} •
                  Aberto:{" "}
                  {new Date(ticket.dataAbertura).toLocaleString("pt-BR")}
                  {ticket.dataFechamento
                    ? ` • Fechado: ${new Date(
                        ticket.dataFechamento
                      ).toLocaleString("pt-BR")}`
                    : ""}
                </ValueProfile>
              );
            })
          ) : (
            <ValueProfile>Nenhum ticket aberto</ValueProfile>
          )}
        </InfoCard>

        {/* Mensagens */}
        <InfoCard
          title="Mensagens"
          actions={
            suporte.mensagens?.length > 3 && (
              <Button onClick={() => setShowAllMessages(!showAllMessages)}>
                {showAllMessages ? "Ver menos" : "Ver todas"}
              </Button>
            )
          }
        >
          {suporte.mensagens?.length ? (
            limitList(suporte.mensagens, showAllMessages).map((msg) => {
              const { label, status } = mapMessageType(msg.tipo);
              return (
                <ValueProfile key={msg.id}>
                  {new Date(msg.data).toLocaleString("pt-BR")} —{" "}
                  <StatusBadge status={status}>{label}</StatusBadge>
                  {"  "}
                  {msg.conteudo}
                </ValueProfile>
              );
            })
          ) : (
            <ValueProfile>Sem mensagens recentes</ValueProfile>
          )}
        </InfoCard>

        {/* Notificações */}
        <InfoCard
          title="Notificações"
          actions={
            suporte.notificacoes?.length > 3 && (
              <Button onClick={() => setShowAllNotifs(!showAllNotifs)}>
                {showAllNotifs ? "Ver menos" : "Ver todas"}
              </Button>
            )
          }
        >
          {suporte.notificacoes?.length ? (
            limitList(suporte.notificacoes, showAllNotifs).map((texto, i) => (
              <ValueProfile key={`${i}-${texto}`}>{texto}</ValueProfile>
            ))
          ) : (
            <ValueProfile>Nenhuma notificação</ValueProfile>
          )}
        </InfoCard>

        {/* Preferências de contato */}
        <InfoCard
          title="Preferências de contato"
          actions={
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <Button onClick={handleSalvarPreferencias}>Salvar</Button>
            </div>
          }
        >
          <ValueProfile>
            Canal preferido:{" "}
            <select
              value={canalPreferido}
              onChange={(e) => setCanalPreferido(e.target.value)}
              style={{
                marginLeft: "0.5rem",
                padding: "0.35rem 0.5rem",
                borderRadius: "6px",
                border: `1px solid ${theme.colors.azulClaro}`,
                background: theme.colors.branco,
                color: theme.colors.text,
              }}
            >
              {canaisDisponiveis.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </ValueProfile>
          <ValueProfile>
            Horário preferido:{" "}
            {suporte.preferenciasContato?.horarioPreferido || "Não informado"}
          </ValueProfile>
          <ValueProfile>
            Língua preferida:{" "}
            {suporte.preferenciasContato?.linguaPreferida || "Não informado"}
          </ValueProfile>
        </InfoCard>
      </Info>
    </DivMae>
  );
}

export default Suport;
