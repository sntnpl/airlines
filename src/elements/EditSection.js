// elements/EditSection.js
import React from "react";
import { Button } from "../styles/profile.styles";

function EditSection({ onEdit, title }) {
  return <Button onClick={onEdit}>{title}</Button>;
}

export default EditSection;
