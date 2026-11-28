/* ============================================================
   EDITOR PRO · Formulario antes de WhatsApp
   Al tocar "Comprar" se piden nombre y WhatsApp, se guardan en Supabase
   y se abre WhatsApp. Si Supabase falla, igual se abre WhatsApp.
   ============================================================ */
(function () {
  var c = window.EDITOR_PRO || {};
  var dlg = document.getElementById("lead");
  if (!dlg || typeof dlg.showModal !== "function") return; // navegador antiguo: los botones van directo a WhatsApp

  var form = document.getElementById("lead-form");
  var nombre = document.getElementById("lead-nombre");
  var tel = document.getElementById("lead-tel");
  var ok = document.getElementById("lead-ok");
  var err = document.getElementById("lead-err");
  var btn = document.getElementById("lead-btn");

  function waLink(n) {
    var msg = (c.mensaje || "").replace("{nombre}", n || "").replace("Soy . ", "");
    return "https://wa.me/" + c.whatsapp + "?text=" + encodeURIComponent(msg);
  }

  function origen() {
    var p = new URLSearchParams(location.search), out = [];
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid"].forEach(function (k) {
      if (p.get(k)) out.push(k + "=" + p.get(k).slice(0, 60));
    });
    return (out.join("&") || document.referrer || "directo").slice(0, 300);
  }

  function guardar(n, t) {
    if (!c.supabaseUrl || !c.supabaseKey) return;
    try {
      fetch(c.supabaseUrl.replace(/\/$/, "") + "/rest/v1/" + (c.supabaseTabla || "clientes"), {
        method: "POST",
        keepalive: true, // el registro se completa aunque la página cambie a WhatsApp
        headers: { apikey: c.supabaseKey, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ nombre: n, whatsapp: t, origen: origen() })
      }).catch(function () {});
    } catch (e) {}
  }

  document.querySelectorAll("[data-checkout]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      err.hidden = true;
      dlg.showModal();
      setTimeout(function () { nombre.focus(); }, 50);
    });
  });

  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  document.getElementById("lead-cerrar").addEventListener("click", function () { dlg.close(); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var n = nombre.value.trim().replace(/\s+/g, " ");
    var t = tel.value.replace(/[^\d+]/g, "");
    var digitos = t.replace(/\D/g, "");
    if (n.length < 2) { err.textContent = "Escribe tu nombre."; err.hidden = false; nombre.focus(); return; }
    if (digitos.length < 7 || digitos.length > 15) { err.textContent = "Escribe un número de WhatsApp válido."; err.hidden = false; tel.focus(); return; }
    if (!ok.checked) { err.textContent = "Para continuar, acepta el tratamiento de tus datos."; err.hidden = false; return; }
    if (t.charAt(0) !== "+" && digitos.length === 10 && digitos.charAt(0) === "3") t = "+57" + digitos; // celular colombiano sin indicativo
    btn.disabled = true;
    guardar(n.slice(0, 80), t.slice(0, 20));
    var link = waLink(n.split(" ")[0]);
    dlg.close();
    btn.disabled = false;
    var w = window.open(link, "_blank");
    if (w) { try { w.opener = null; } catch (x) {} } else { location.href = link; }
  });
})();
