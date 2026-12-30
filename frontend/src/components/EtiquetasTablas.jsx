// Pone a cada celda de las tablas "tabla-movil" el título de su columna (data-label), para
// que en el celular se vean como tarjetas con "Título: dato" (estilos en ui/tokens.css).
// Observa la página: funciona también con tablas que se cargan o cambian después.
import { useEffect } from "react";

const etiquetar = (tabla) => {
  const titulos = [...tabla.querySelectorAll("thead tr:last-child th")].flatMap((th) =>
    Array(parseInt(th.getAttribute("colspan")) || 1).fill(th.textContent.trim())
  );
  if (!titulos.length) return;
  tabla.querySelectorAll("tbody tr, tfoot tr").forEach((tr) => {
    let col = 0;
    [...tr.children].forEach((td) => {
      if (!td.hasAttribute("data-label")) td.setAttribute("data-label", titulos[col] || "");
      col += parseInt(td.getAttribute("colspan")) || 1;
    });
  });
};

export default function EtiquetasTablas() {
  useEffect(() => {
    let pendiente = null;
    const revisar = () => {
      pendiente = null;
      document.querySelectorAll("table.tabla-movil").forEach(etiquetar);
    };
    revisar();
    const obs = new MutationObserver(() => {
      if (!pendiente) pendiente = requestAnimationFrame(revisar);
    });
    obs.observe(document.body, { childList: true, subtree: true });
    return () => {
      obs.disconnect();
      if (pendiente) cancelAnimationFrame(pendiente);
    };
  }, []);
  return null;
}
