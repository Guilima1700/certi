// Contato comercial público da CERTI. Permite substituir por ambiente.
export const numero = (import.meta.env.VITE_WHATSAPP_COMERCIAL || "5522992634895").replace(/\D/g, "");
export const direto = /^55\d{10,11}$/.test(numero);
