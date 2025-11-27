import React from "react";
import { CardWrapper, Title, Value, StyledLink } from "../styles/card.styles.js";

function Card({ title, value, children, link,Type }) {
  return (
    <StyledLink to={link}>
      {Type}
      <CardWrapper>
        <Title>{title}</Title>
        <Value>{value}</Value>
        {children}
      </CardWrapper>
    </StyledLink>
  );
}

export default Card;
