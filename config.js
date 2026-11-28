/* ============================================================
   EDITOR PRO · CONFIGURACIÓN
   ============================================================ */
window.EDITOR_PRO = {
  // WhatsApp de ventas (solo números, con indicativo del país)
  whatsapp: "573002607250",
  // Mensaje que se envía al tocar "Comprar" ({nombre} se reemplaza por el nombre del cliente)
  mensaje: "¡Hola! Soy {nombre}. Quiero comprar el Mega Pack Editor Pro por $39.900 COP. ¿Cómo puedo hacer el pago?",
  // Link de la comunidad Editor Pro
  comunidad: "https://chat.whatsapp.com/Bp0vtUn25yyEdZi78uRp0c",

  // Supabase (para guardar los datos de los clientes). Son datos públicos: va la clave "anon" o "publishable", NUNCA la "service_role" ni la "secret".
  supabaseUrl: "",
  supabaseKey: "",
  supabaseTabla: "clientes"
};

(function () {
  var c = window.EDITOR_PRO;
  // Sin JavaScript extra, los botones igual llevan a WhatsApp con el mensaje (sin nombre).
  var link = "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(c.mensaje.replace("Soy {nombre}. ", ""));
  document.querySelectorAll("[data-checkout]").forEach(function (a) { a.href = link; a.target = "_blank"; a.rel = "noopener noreferrer"; });
  if (c.comunidad) document.querySelectorAll("[data-community]").forEach(function (a) { a.href = c.comunidad; });
  else document.querySelectorAll("[data-community]").forEach(function (a) { a.removeAttribute("target"); });
})();
