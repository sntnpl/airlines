import React, { createContext, useEffect, useState } from "react";
import { getCliente } from "../services/api";

export const ClienteContext = createContext(null);

export function ClienteProvider({ children }) {
  const [cliente, setCliente] = useState(null);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    getCliente(1)
      .then((data) => setCliente(data))
      .catch((e) => setErro(e?.message || "Erro ao carregar cliente"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <ClienteContext.Provider value={{ cliente, loading, erro }}>
      {children}
    </ClienteContext.Provider>
  );
}
