import React from "react";
import styled from "styled-components";
import { HeaderWrapper, Logo, Nav } from "../styles/dashboard";
function Header() {
  return (
    <HeaderWrapper>
      <Logo>Viage+</Logo>
      <Nav>
        <a href="/dashboard/voos">Voos</a>
        <a href="/dashboard/financeiro">Financeiro</a>
        <a href="/dashboard/perfil">Perfil</a>
      </Nav>
    </HeaderWrapper>
  );
}

export default Header;
