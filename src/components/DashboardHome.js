// Profile.js
import React from "react";
import Card from "../elements/Card";
import {
  DivMae,
  Info,
  DivCards,
  ProfileImg,
  DivProfile,
  Button,
  InfoProfile,
  ValueProfile,
  TitleName,
  Title,
  DetailsProfile,
} from "../styles/profile.styles";
import { Link } from "react-router-dom";
import { StyledLink } from "../styles/card.styles";

function Profile({ cliente, loading, erro }) {
  if (loading) return <p>Carregando dados...</p>;
  if (erro) return <p style={{ color: "red" }}>{erro}</p>;
  if (!cliente) return null;

  return (
    <DivMae>
      {/* Perfil */}
      <DivProfile>
        <InfoProfile>
          <ProfileImg src={cliente.perfil.fotoPerfil} alt="Foto de perfil" />
          <Link to="/dashboard/editar-perfil">
            <Button>Editar Perfil</Button>
          </Link>
        </InfoProfile>
        <DetailsProfile>
          <TitleName>{cliente.perfil.nome}</TitleName>
          <ValueProfile>Email: {cliente.perfil.email}</ValueProfile>
          <ValueProfile>
            Telefone: {cliente.perfil.telefone?.numeroE164 || "Não informado"}
          </ValueProfile>
          <ValueProfile>
            Documento: {cliente.perfil.documento?.valor} (
            {cliente.perfil.documento?.tipo})
          </ValueProfile>
        </DetailsProfile>
      </DivProfile>

      {/* Conta - dados cadastrais */}
      <Info>
        <StyledLink to="/dashboard/conta">Conta</StyledLink>
        <DivCards>
          <Card
            link="/dashboard/conta"
            title="Email"
            value={cliente.perfil.email}
          />
          <Card
            link="/dashboard/conta"
            title="Telefone"
            value={cliente.perfil.telefone?.numeroE164 || "Não informado"}
          />
          <Card
            link="/dashboard/conta"
            title={`Documento - ${cliente.perfil.documento?.tipo}`}
            value={cliente.perfil.documento?.valor}
          />
          <Card
            link="/dashboard/conta"
            title="Endereço"
            value={`${cliente.perfil.endereco.logradouro} - ${cliente.perfil.endereco.cidade}`}
          />
        </DivCards>
      </Info>

      {/* Financeiro */}
      <Info>
        <StyledLink to="/dashboard/financeiro">Financeiro</StyledLink>
        <DivCards>
          <Card
            link="/dashboard/financeiro/"
            title="Saldo disponível"
            value={`${cliente.perfil.preferencias.moeda.simbolo} ${cliente.conta.saldo}`}
          />
          <Card
            link="/dashboard/financeiro/-mes"
            title="Gasto do mês"
            value={`${cliente.perfil.preferencias.moeda.simbolo} ${cliente.financeiroResumo.gastoMes}`}
          />
          <Card
            link="/dashboard/financeiro/"
            title="Limite de alerta mensal"
            value={`${cliente.perfil.preferencias.moeda.simbolo} ${cliente.financeiroResumo.limites.alertaMensal}`}
          />
          <Card
            link="/dashboard/financeiro/"
            title="Cashback acumulado"
            value={`${cliente.perfil.preferencias.moeda.simbolo} ${cliente.conta.beneficios.cashbackAcumulado}`}
          />
          <Card
            link="/dashboard/financeiro/"
            title="Histórico de pagamentos"
            value={`${cliente.conta.historicoPagamentos.length} registros`}
          />
          <Card
            link="/dashboard/financeiro/"
            title="Formas de pagamento"
            value={`${cliente.conta.formasPagamento.length} métodos`}
          />
        </DivCards>
      </Info>

      {/* Viagens */}
      <Info>
        <StyledLink to="/dashboard/viagens">Viagens</StyledLink>
        <DivCards>
          <Card
            link="/dashboard/viagens"
            title="Próxima viagem"
            value={cliente.viagens.detalhes[1]?.destino || "Nenhuma pendente"}
          />
          <Card
            link="/dashboard/viagens"
            title="Viagens concluídas"
            value={`${cliente.viagens.concluidas} concluídas`}
          />
          <Card
            link="/dashboard/viagens"
            title="Viagens pendentes"
            value={`${cliente.viagens.pendentes} pendentes`}
          />
        </DivCards>
      </Info>

      {/* Dispositivos */}
      <Info>
        <StyledLink to="/dashboard/dispositivos">Dispositivos</StyledLink>
        <DivCards>
          <Card
            link="/dashboard/dispositivos"
            title="Dispositivos vinculados"
            value={`${cliente.dispositivos.length} dispositivos`}
          />
        </DivCards>
      </Info>

      {/* Segurança */}
      <Info>
        <StyledLink to="/dashboard/seguranca">Segurança</StyledLink>
        <DivCards>
          <Card
            link="/dashboard/seguranca"
            title="Autenticação 2FA"
            value={cliente.seguranca.autenticacao2FA ? "Ativa" : "Desativada"}
          />
          <Card
            link="/dashboard/seguranca"
            title="Sessões ativas"
            value={`${cliente.seguranca.sessoesAtivas.length} sessões`}
          />
          <Card
            link="/dashboard/seguranca"
            title="Alertas de segurança"
            value={`${cliente.seguranca.alertasSeguranca.length} alertas`}
          />
        </DivCards>
      </Info>

      {/* Comunicação & Suporte */}
      <Info>
        <StyledLink to="/dashboard/suporte">Suporte</StyledLink>
        <DivCards>
          <Card
            link="/dashboard/suporte"
            title="Tickets abertos"
            value={`${cliente.comunicacaoSuporte.tickets.length} tickets`}
          />
          <Card
            link="/dashboard/suporte"
            title="Mensagens recebidas"
            value={`${cliente.comunicacaoSuporte.mensagens.length} mensagens`}
          />
        </DivCards>
      </Info>
    </DivMae>
  );
}

export default Profile;
