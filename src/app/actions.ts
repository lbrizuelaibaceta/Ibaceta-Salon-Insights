
import { addLeadToFirestore } from "@/lib/firebase";
import type { LeadFormData } from "@/types";

interface ActionResult {
  success: boolean;
  message: string;
  error?: string;
}

// Esta función se llama directamente desde el cliente (navegador)
// para que Firebase tenga acceso al token de autenticación del usuario
export async function saveLeadAction(leadData: LeadFormData): Promise<ActionResult> {
  try {
    if (!leadData.userName || !leadData.salonName) {
      return { success: false, message: "Error: Faltan datos del vendedor o del salón. Por favor, inicie sesión de nuevo." };
    }

    const result = await addLeadToFirestore(leadData);
    if (result.success) {
      return { success: true, message: "Consulta registrada exitosamente." };
    } else {
      return { success: false, message: result.error || "Error desconocido al registrar la consulta." };
    }
  } catch (error: any) {
    console.error("Error en saveLeadAction: ", error);
    const errorMessage = error.message || "Error interno procesando la solicitud.";
    return { success: false, message: errorMessage };
  }
}
