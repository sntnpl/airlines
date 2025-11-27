import styled from "styled-components";
import { Link } from "react-router-dom";

export const theme = {
  colors: {
    amarelo: "#e88f33",
    amareloClaro: "#fbf7f3",
    azulClaro: "#f3f8fb",
    azul: "#264e5a",
    warning: "#e24a4a",
    success: "#4ae290",
    branco: "#f9fafb",
    text: "#333",
  },
};

/* Header */
export const Logo = styled.div`
  font-weight: bold;
  font-size: 1.2rem;
  color: ${theme.colors.branco};
`;

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  a {
    color: #fff;
    margin-left: 1rem;
    text-decoration: none;
  }
`;

export const ValueNav = styled(Link)`
  flex: 1 1 120px; /* cresce, encolhe, largura mínima */
  text-align: center;
  text-decoration: none;
  color: ${theme.colors.branco};
  transition: all 0.3s ease;

  &:hover {
    color: ${theme.colors.amarelo};
    font-size: 1.1rem;
  }
`;

export const InfoNav = styled.span`
  font-size: 0.8rem;
  font-weight: normal;
  color: ${theme.colors.branco};
`;

/* Dashboard containers */
export const DivMae = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  align-content: flex-start;
`;

export const Info = styled.div`
  max-width: 1200px;
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #305460;
`;

export const DivCards = styled.div`
  max-width: 1200px;
  padding: 0 1rem;
  display: flex;
  align-content: flex-start;
  justify-content: flex-start;
  flex-direction: row;
  gap: 20px;
`;

/* Perfil */
export const ProfileImg = styled.img`
  width: 100px;
  height: 100px;
  border: 3px solid ${theme.colors.azul};
  border-radius: 50%;
`;

export const DivProfile = styled(Info)`
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
`;

export const Button = styled.button`
  margin-top: 8px;
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  font-weight: bold;
  background-color: ${theme.colors.amarelo};
  color: ${theme.colors.branco};
  cursor: pointer;
`;

export const InfoProfile = styled(Info)`
  max-width: 1200px;
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: ${theme.colors.azul};
`;

export const ValueProfile = styled.span`
  display: flex;
  align-items: baseline;
  font-size: 0.95rem;
  font-weight: normal;
  margin: 0.5rem 0;
  color: ${theme.colors.azul};
`;
