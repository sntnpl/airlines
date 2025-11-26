import React from "react";
import { BadgeWrapper } from "../styles/dashboard";

function Badge({ status, children }) {
  return <BadgeWrapper status={status}>{children}</BadgeWrapper>;
}

export default Badge;
