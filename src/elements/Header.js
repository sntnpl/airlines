import React from "react";
import { useContext } from "react";
import { ClienteContext } from "../context/ClienteContext.js";
import {
  HeaderWrapper,
  HeaderSection,
  Logo,
  NavItem,
  InfoGroup,
  InfoItem,
  LogoImg,
  LogoText,
  InfoTitle,
} from "../styles/header.styles.js";

function Header() {
  const { cliente, loading, erro } = useContext(ClienteContext);

  if (loading) return <p>Carregando dados...</p>;
  if (erro) return <p style={{ color: "red" }}>{erro}</p>;
  if (!cliente) return null;

  return (
    <HeaderWrapper>
      {/* Seção 1: Logo */}
      <Logo to={"/dashboard"}>
        <LogoImg src={cliente.logoEmpresa} alt="Foto de Logo"></LogoImg>{" "}
        <LogoText>{cliente.nomeEmpresa}</LogoText>
      </Logo>

      {/* Seção 2: Navegação */}
      <HeaderSection>
        <NavItem to="/dashboard">Perfil</NavItem>
        <NavItem to="/dashboard/voos">Voos</NavItem>
        <NavItem to="/dashboard/financeiro">Financeiro</NavItem>
        <NavItem to="/dashboard/suporte">Suporte</NavItem>
        <NavItem to="/dashboard/Conta">Conta</NavItem>
      </HeaderSection>

      {/* Seção 3: Informações */}
      <InfoGroup>
        <InfoItem>
          Moeda:
          <InfoTitle>
            {cliente.perfil.preferencias.moeda.simbolo} (
            {cliente.perfil.preferencias.moeda.codigo})
          </InfoTitle>
        </InfoItem>
        <InfoItem>
          Idioma:
          <InfoTitle>{cliente.perfil.preferencias.idioma}</InfoTitle>
        </InfoItem>
      </InfoGroup>
    </HeaderWrapper>
  );
}
{
}
export default Header;
