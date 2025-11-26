import React from "react";
import styled, { css } from "styled-components";

// Badge.js
export const BadgeWrapper = styled.span`
  display: inline-block;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 500;
  ${({ status }) =>
    status === "success" &&
    css`
      background: #e6f9ed;
      color: #22c55e;
    `}
  ${({ status }) =>
    status === "warning" &&
    css`
      background: #fff7e6;
      color: #f59e0b;
    `}
  ${({ status }) =>
    status === "info" &&
    css`
      background: #e6f0ff;
      color: #215cff;
    `}
`;
// Card.js
export const CardWrapper = styled.a`
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
  align-content: space-around;
  align-items: self-start;
  justify-content: space-around;
  text-decoration: none;
  color: black;
`;
export const Title = styled.h3`
  margin: 0;
  font-size: 1rem;
  color: #333;
`;
export const Value = styled.p`
  font-size: 1.4rem;
  font-weight: bold;
  margin: 0.5rem 0;
`;

// Header.js
export const HeaderWrapper = styled.header`
  background: #264e5a;
  padding: 1rem;
  display: flex;
  justify-content: space-between;
`;
export const Logo = styled.div`
  font-weight: bold;
  font-size: 1.2rem;
  color: #e88f33;
`;
export const Nav = styled.nav`
  a {
    color: #fff;
    margin-left: 1rem;
    text-decoration: none;
    &:hover {
      text-decoration: underline;
    }
  }
`;

export const DivMae = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  display: flex;
  align-items: space-between;
  flex-direction: column;
`;
export const Info = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: #305460;
`;
export const DivCards = styled.div`
  max-width: 1200px;
  margin: 2rem auto;
  padding: 0 1rem;
  display: flex;
  align-items: space-between;
  justify-content: space-between;
  flex-direction: row;
  background-color: none;
  gap: 20px;
`;
