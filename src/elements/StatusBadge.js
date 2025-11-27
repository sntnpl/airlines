// elements/StatusBadge.js
import React from "react";
import { BadgeWrapper } from "../styles/StatusBadge.styles";

function StatusBadge({ active, children }) {
  return <BadgeWrapper active={active}>{children}</BadgeWrapper>;
}

export default StatusBadge;
