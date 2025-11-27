// infoCard.styles.js
import styled from "styled-components";
import { theme } from "./theme"; // importa seu objeto theme

export const InfoCardRoot = styled.section`
  background-color: #fff;
  border: 1px solid ${theme.colors.azulClaro};
  border-radius: 12px;
  padding: 1.25rem;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.04);
  margin-bottom: 1.5rem;
`;

export const InfoCardHeader = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${theme.colors.azul};
  margin-bottom: 0.75rem;
`;

export const InfoCardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  color: ${theme.colors.text};
`;

export const InfoCardActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 0.5rem;
`;
