import i18n from "@/lib/i18n";

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * Page rules for the paper copy. `@page` cannot be expressed as a utility class, so it lives here, inside the
 * print document itself, and affects nothing in the app.
 */
export const PRINT_CSS = `
  @page { size: A4 portrait; margin: 15mm 15mm 18mm; }
  html, body { margin: 0; padding: 0; }
  body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
`;

/** The full HTML of the print document: the element, the app's own stylesheets (theme tokens, fonts) and PRINT_CSS. */
export function buildPrintDocument(element: HTMLElement, title: string): string {
  const styles = Array.from(document.head.querySelectorAll('link[rel="stylesheet"], style'))
    .map((node) => node.outerHTML)
    .join("");
  return `<!doctype html><html lang="${i18n.language}" dir="${i18n.dir()}"><head><meta charset="utf-8"><title>${escapeHtml(
    title,
  )}</title>${styles}<style>${PRINT_CSS}</style></head><body class="bg-background text-foreground">${
    element.outerHTML
  }</body></html>`;
}

/**
 * Prints one element on its own. The element is copied into a hidden A4-sized iframe together with the app's
 * stylesheets and only that iframe is printed, so the sidebar and header of the app never reach the paper.
 */
export function printElement(element: HTMLElement, title: string) {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.tabIndex = -1;
  // A real A4-sized box (not 0x0): some browsers print an empty page from a zero-sized frame.
  iframe.className = "pointer-events-none fixed -start-[9999px] top-0 h-[297mm] w-[210mm] border-0";
  const cleanup = () => iframe.remove();

  iframe.onload = () => {
    const frameWindow = iframe.contentWindow;
    if (!frameWindow) return cleanup();
    frameWindow.onafterprint = cleanup;
    // Wait for the web fonts so the paper copy does not fall back to another typeface.
    const fontsReady = frameWindow.document.fonts?.ready ?? Promise.resolve();
    void fontsReady.then(() => {
      frameWindow.focus();
      frameWindow.print();
    });
    window.setTimeout(cleanup, 60_000); // safety net if onafterprint never fires
  };
  iframe.srcdoc = buildPrintDocument(element, title);
  document.body.appendChild(iframe);
}
