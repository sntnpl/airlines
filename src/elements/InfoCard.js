// InfoCard.js
import React from "react";
import {
  InfoCardRoot,
  InfoCardHeader,
  InfoCardBody,
  InfoCardActions,
} from "../styles/infoCard.styles";

function InfoCard({ title, children, actions }) {
  return (
    <InfoCardRoot>
      <InfoCardHeader>{title}</InfoCardHeader>
      <InfoCardBody>{children}</InfoCardBody>
      {actions && <InfoCardActions>{actions}</InfoCardActions>}
    </InfoCardRoot>
  );
}

export default InfoCard;
