import React from "react";
import { CardWrapper, Title, Value } from "../styles/dashboard";

function Card({ title, value, children, link }) {
  return (
    <CardWrapper href={link}>
      <Title>{title}</Title>
      <Value>{value}</Value>
      {children}
    </CardWrapper>
  );
}

export default Card;
