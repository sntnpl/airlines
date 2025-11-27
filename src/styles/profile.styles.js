// Profile.styles.js
import styled from "styled-components";
import { theme } from "../styles/theme";

export const DivMae = styled.div`
  display: flex;
  align-content:center;
  flex-direction: column;
  padding: 1.5vw;
`;

export const Info = styled.div`
  margin-top: 1.5vw;
  color: ${theme.colors.azul};
`;

export const DivCards = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 1vw;
`;

export const ProfileImg = styled.img`
  width: 100px;
  height: 100px;
  border: 3px solid ${theme.colors.azul};
  border-radius: 50%;
`;

export const DivProfile = styled.div`
  display: flex;
  flex-direction: row;
  align-items: stretch; 
  gap: 2rem;
`;

export const Button = styled.button`
  padding: 6px 12px;
  border-radius: 6px;
  border: none;
  font-weight: bold;
  background-color: ${theme.colors.amarelo};
  color: ${theme.colors.branco};
  cursor: pointer;
`;

export const InfoProfile = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;
export const DetailsProfile = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
`;

export const ValueProfile = styled.p`
  font-size: 0.95rem;
  margin: 0.3rem 0;
  color: ${theme.colors.azul};
`;

export const TitleName = styled.span`
  margin: 0;
  font-weight: bold;
  font-size: 1.4rem;
  color: ${theme.colors.azul};
`;

export const Title = styled.h2`
  margin: 0;
  font-size: 1.2rem;
  color: ${theme.colors.azul};
`;
