import { useEffect, useState } from "react";

const DEMO_TODAY = "2026-10-17";

export function useToday() {
  const [today, setToday] = useState(DEMO_TODAY);

  useEffect(() => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    setToday(local.toISOString().slice(0, 10));
  }, []);

  return today;
}

export function useGreeting() {
  const [greeting, setGreeting] = useState("Olá");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Bom dia");
    else if (hour < 18) setGreeting("Boa tarde");
    else setGreeting("Boa noite");
  }, []);

  return greeting;
}

export function useLongDate() {
  const [label, setLabel] = useState("17 de outubro de 2026");

  useEffect(() => {
    setLabel(
      new Date().toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    );
  }, []);

  return label;
}
