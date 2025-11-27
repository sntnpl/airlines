// Account.js
import React from "react";
import {
  DivMae,
  Info,
  Title,
  ValueProfile,
  Button,
  ProfileImg,
  InfoProfile,
} from "../styles/profile.styles";
import { Link } from "react-router-dom";
import InfoCard from "../elements/InfoCard";
import StatusBadge from "../elements/StatusBadge";
import EditSection from "../elements/EditSection";

function Account({ cliente }) {
  if (!cliente || !cliente.perfil) return <p>Dados não disponíveis</p>;
  const perfil = cliente.perfil;

  return (
    <DivMae>
      <Info>
        {/* Cabeçalho com foto */}
        <InfoProfile>
          <ProfileImg src={perfil.fotoPerfil} alt="Foto de perfil" />
          <Link to="/dashboard/editar-perfil">
            <Button>Editar Foto</Button>
          </Link>
        </InfoProfile>

        <Title>Conta</Title>

        {/* Dados pessoais */}
        <InfoCard title="Dados Pessoais" actions={<EditSection title={'Editar'} />}>
          <ValueProfile>Nome: {perfil?.nome || "Não informado"}</ValueProfile>
          <ValueProfile>Email: {perfil?.email || "Não informado"}</ValueProfile>
          <ValueProfile>
            Telefone: {perfil?.telefone?.numeroE164 || "Não informado"} (
            {perfil?.telefone?.tipo || "tipo não informado"}){" "}
            <StatusBadge active={perfil?.telefone?.verificado}>
              {perfil?.telefone?.verificado ? "Verificado" : "Não verificado"}
            </StatusBadge>
          </ValueProfile>
          <ValueProfile>
            Documento: {perfil?.documento?.valor || "Não informado"} (
            {perfil?.documento?.tipo || "tipo não informado"}){" "}
            <StatusBadge active={perfil?.documento?.verificado}>
              {perfil?.documento?.verificado ? "Verificado" : "Não verificado"}
            </StatusBadge>
          </ValueProfile>
        </InfoCard>

        {/* Fidelidade */}
        <InfoCard title="Programa de Fidelidade" actions={<EditSection title={'Editar'} />}>
          <ValueProfile>Nível: {perfil?.fidelidade?.nivel}</ValueProfile>
          <ValueProfile>Pontos: {perfil?.fidelidade?.pontos}</ValueProfile>
          <ValueProfile>
            Expira em: {perfil?.fidelidade?.expiraEm || "Não informado"}
          </ValueProfile>
        </InfoCard>

        {/* Endereço */}
        <InfoCard title="Endereço" actions={<EditSection title={'Editar'} />}>
          <ValueProfile>
            {perfil?.endereco?.logradouro}, {perfil?.endereco?.complemento} -{" "}
            {perfil?.endereco?.bairro}, {perfil?.endereco?.cidade} -{" "}
            {perfil?.endereco?.estado}, {perfil?.endereco?.pais}, CEP{" "}
            {perfil?.endereco?.cep}
          </ValueProfile>
        </InfoCard>

        {/* Preferências */}
        <InfoCard title="Preferências" actions={<EditSection title={'Editar'} />}>
          <ValueProfile>Idioma: {perfil?.preferencias?.idioma}</ValueProfile>
          <ValueProfile>
            Fuso horário: {perfil?.preferencias?.fusoHorario}
          </ValueProfile>
          <ValueProfile>
            Moeda: {perfil?.preferencias?.moeda?.simbolo} (
            {perfil?.preferencias?.moeda?.codigo})
          </ValueProfile>
          <ValueProfile>Tema: {perfil?.preferencias?.tema}</ValueProfile>
          <ValueProfile>
            Acessibilidade:
            <StatusBadge
              active={perfil?.preferencias?.acessibilidade?.altoContraste}
            >
              Alto contraste
            </StatusBadge>
            <StatusBadge
              active={perfil?.preferencias?.acessibilidade?.fonteMaior}
            >
              Fonte maior
            </StatusBadge>
            <StatusBadge
              active={perfil?.preferencias?.acessibilidade?.reduzirAnimacoes}
            >
              Reduzir animações
            </StatusBadge>
          </ValueProfile>
          <ValueProfile>
            Notificações:
            <StatusBadge active={perfil?.preferencias?.notificacoes?.email}>
              Email
            </StatusBadge>
            <StatusBadge active={perfil?.preferencias?.notificacoes?.sms}>
              SMS
            </StatusBadge>
            <StatusBadge active={perfil?.preferencias?.notificacoes?.push}>
              Push
            </StatusBadge>
          </ValueProfile>
        </InfoCard>

        {/* Privacidade */}
        <InfoCard title="Privacidade" actions={<EditSection title={'Editar'} />}>
          <ValueProfile>
            Compartilhar dados parceiros:{" "}
            <StatusBadge
              active={perfil?.privacidade?.compartilharDadosParceiros}
            >
              {perfil?.privacidade?.compartilharDadosParceiros ? "Sim" : "Não"}
            </StatusBadge>
          </ValueProfile>
          <ValueProfile>
            Marketing Email:{" "}
            <StatusBadge active={perfil?.privacidade?.marketingEmail}>
              {perfil?.privacidade?.marketingEmail ? "Sim" : "Não"}
            </StatusBadge>
          </ValueProfile>
          <ValueProfile>
            Marketing SMS:{" "}
            <StatusBadge active={perfil?.privacidade?.marketingSms}>
              {perfil?.privacidade?.marketingSms ? "Sim" : "Não"}
            </StatusBadge>
          </ValueProfile>
          <ValueProfile>
            Uso de dados para análise:{" "}
            <StatusBadge active={perfil?.privacidade?.usoDadosAnalise}>
              {perfil?.privacidade?.usoDadosAnalise ? "Sim" : "Não"}
            </StatusBadge>
          </ValueProfile>
          <ValueProfile>
            Consentimentos:{" "}
            {perfil?.privacidade?.consentimentos?.map((c, i) => (
              <span key={i}>
                {c.tipo} (versão {c.versao},{" "}
                {new Date(c.data).toLocaleDateString("pt-BR")})
                {i < perfil.privacidade.consentimentos.length - 1 ? ", " : ""}
              </span>
            ))}
          </ValueProfile>
        </InfoCard>

        {/* Auditoria */}
        <InfoCard title="Auditoria">
          <ValueProfile>
            Último login:{" "}
            {new Date(perfil?.ultimoLogin).toLocaleString("pt-BR")}
          </ValueProfile>
          <ValueProfile>
            Criado em: {new Date(perfil?.criadoEm).toLocaleDateString("pt-BR")}
          </ValueProfile>
          <ValueProfile>
            Atualizado em:{" "}
            {new Date(perfil?.atualizadoEm).toLocaleDateString("pt-BR")}
          </ValueProfile>
        </InfoCard>
      </Info>
    </DivMae>
  );
}

export default Account;
