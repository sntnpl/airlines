// elements/StatusBadge.js
import styled from "styled-components";
import { theme } from "./theme";

export const BadgeWrapper = styled.span`
  display: inline-block;
  padding: 0.25rem 0.6rem;
  border-radius: 8px;
  font-size: 0.85rem;
  font-weight: 500;
  color: ${({ active }) =>
    active ? theme.colors.success : theme.colors.warning};
  background-color: ${({ active }) =>
    active ? theme.colors.azulClaro : theme.colors.amareloClaro};
`;
