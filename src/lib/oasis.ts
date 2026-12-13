export const oasisCompanies = [
  { id: "900", name: "Eminser" },
  { id: "903", name: "UT" },
] as const;

type OasisProgram = "errcl" | "enrco" | "enrcr" | "erpst";

const BASE_URL = "https://app.oasiscom.com";

/**
 * Genera el enlace de Oasiscom para un programa y lo abre en una pestaña nueva.
 * - "login": abre la página generada, que muestra la ventana de login de Oasiscom (certificados).
 * - "resource": lee de la página generada la dirección final (routeFrame) y abre esa, sin login (formulario de postulación).
 * La pestaña se abre antes de las consultas para que el navegador no la bloquee.
 */
export async function openOasisLink(programId: OasisProgram, companyId: string, mode: "login" | "resource") {
  const tab = window.open("", "_blank");
  if (!tab) throw new Error("Ventana emergente bloqueada");
  tab.opener = null;
  try {
    const params = new URLSearchParams({ context: "OasisCom2", programId, apiCompanyId: companyId, retrive: "true", apiShowNavbar: "true", apiUserId: "25373" });
    const response = await fetch(`${BASE_URL}/ExternalViewer/GenerateEncryptedUrl?${params}`);
    const generatedUrl = (await response.text()).trim();
    if (!response.ok || !generatedUrl.startsWith(`${BASE_URL}/`)) throw new Error("Enlace no válido");

    let target = generatedUrl;
    if (mode === "resource") {
      const page = await fetch(generatedUrl);
      const route = /let routeFrame = '([^']+)'/.exec(await page.text())?.[1];
      if (!page.ok || !route?.startsWith("/")) throw new Error("No se encontró el enlace del recurso");
      target = `${BASE_URL}${route}`;
    }
    tab.location.replace(target);
  } catch (error) {
    tab.close();
    throw error;
  }
}
