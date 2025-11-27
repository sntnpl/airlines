import styled from "styled-components";
import { Link } from "react-router-dom";
import { theme } from "./theme";

export const HeaderWrapper = styled.header`
  width: 100%;
  background: ${theme.colors.azul};
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-sizing: border-box;
  padding: 0.5rem 1rem;
`;

export const InfoGroup = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  min-width: 0;
`;

/* Seção central de navegação */
export const HeaderSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  flex: 1 1 auto;
  min-width: 0;
`;

/* Logo com imagem e texto */
export const Logo = styled(Link)`
  display: flex;
  align-items: center;
  text-decoration: none;
  color: ${theme.colors.branco};
  font-weight: bold;
  font-size: 1.4rem;
  flex-shrink: 0;
`;

export const LogoImg = styled.img`
  width: 50px;
  height: 50px;
  border: 3px solid ${theme.colors.azul};
  border-radius: 50%;
  object-fit: cover;
`;

export const LogoText = styled.span`
  margin-left: 0.5rem;
  font-size: 1.2rem;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.1);
  }
`;

/* Navegação central */
export const NavLinks = styled.nav`
  display: flex;
  flex-direction: row;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;
  min-width: 0;
`;

export const NavItem = styled(Link)`
  text-align: center;
  text-decoration: none;
  color: ${theme.colors.branco};
  font-size: 0.95rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color 0.2s ease, transform 0.2s ease;

  &:hover {
    color: ${theme.colors.amarelo};
    transform: translateY(-1px);
  }
`;

/* Informações de moeda e idioma */
export const InfoTitle = styled.span`
  font-size: 0.7rem;
  font-weight: 500;
  margin-left: 0.2vw;
  color: ${theme.colors.branco};
`;

export const InfoItem = styled.span`
  font-size: 0.7rem;
  color: ${theme.colors.branco};
  white-space: nowrap;
`;
