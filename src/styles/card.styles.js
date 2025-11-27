// src/styles/Card.styles.js
import styled from "styled-components";
import { theme } from "./theme";
import { Link } from "react-router-dom";

export const CardWrapper = styled.div`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  color: ${theme.colors.azul};
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${theme.colors.amareloClaro};
  }
`;

export const Title = styled.h3`
  margin: 0;
  font-size: 1rem;
  color: ${theme.colors.azul};
`;

export const Value = styled.p`
  font-size: 1.4rem;
  font-weight: bold;
  margin: 0.5rem 0;
  color: ${theme.colors.amarelo};
`;

export const StyledLink = styled(Link)`
  font-size: 1.3rem;
  font-weight: bold;
  color: ${theme.colors.azul};
  text-decoration: none;
  cursor: pointer;
  display: inline-block;
`;

