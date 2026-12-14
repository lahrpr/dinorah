// Shared content for the three options
const DR = {
  phone: "17879557416",
  tel: "tel:+17879557416",
  phoneTxt: "787-955-7416",
  hours: "Lunes a viernes, 8 a.m. a 5 p.m.",
  email: "droman@eagleinsurancepr.com",
  main: "Hola Dinorah. Necesito ayuda con un seguro. Mi nombre es: ",
  help: [
    {t:"Plan médico para mis empleados", s:"Planes grupales para tu empresa", i:"med",
     m:"Hola Dinorah. Busco un plan médico para los empleados de mi negocio. Mi nombre y mi negocio son: "},
    {t:"Tengo un problema con mi plan", s:"Reclamaciones, preautorizaciones, duplicado de tarjeta, certificación de cubierta, entre otros", i:"alert",
     m:"Hola Dinorah. Tengo un problema con mi plan médico. Mi nombre y mi aseguradora son: "},
    {t:"Seguro para mi negocio o vehículos", s:"Propiedad, local o flota", i:"home",
     m:"Hola Dinorah. Busco seguro para mi negocio o mis vehículos. Mi nombre y mi negocio son: "},
    {t:"Otro asunto", s:"Cualquier otra pregunta", i:"chat",
     m:"Hola Dinorah. Tengo una pregunta. Mi nombre es: "}
  ],
  med: [["triples","Triple-S Salud"],["mcs","MCS"],["firstmedical","First Medical"],["mapfre","MAPFRE"],["menonita","Plan de Salud Menonita"]],
  pc:  [["triples-propiedad","Triple-S Propiedad"],["mapfre","MAPFRE"],["onealliance","One Alliance"],["multinational","Multinational"],["universal","Universal"]],
  icons: {
    wa:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"/></svg>',
    call:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    save:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 12.5-6.6M19 16v6M16 19h6"/></svg>',
    arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    med:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-4.4-9.2-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.2 12C19 16.6 12 21 12 21Z"/><path d="M12 10v5M9.5 12.5h5"/></svg>',
    alert:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.5h.01"/></svg>',
    home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/></svg>',
    chat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4Z"/><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/></svg>'
  }
};
DR.wa = m => `https://wa.me/${DR.phone}?text=${encodeURIComponent(m)}`;
DR.logo = ([f,n], cls) => `<div class="${cls}${f.startsWith("triples") ? " wide" : ""}"><img src="logos/${f}.webp" alt="${n}" loading="lazy"></div>`;
DR.wire = () => {
  document.querySelectorAll("[data-wa-main]").forEach(a => { a.href = DR.wa(DR.main); a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll("[data-tel]").forEach(a => a.href = DR.tel);
  document.querySelectorAll("[data-ico]").forEach(el => el.insertAdjacentHTML("afterbegin", DR.icons[el.dataset.ico]));
  document.querySelectorAll("[data-save]").forEach(b => b.addEventListener("click", () => {
    const vcf = ["BEGIN:VCARD","VERSION:3.0","N:Román;Dinorah;;;","FN:Dinorah Román","ORG:Eagle Insurance Agency, Inc.",
      "TITLE:Corredora de Seguros · Salud y Propiedad y Contingencia","TEL;TYPE=CELL,VOICE:+1-787-955-7416",
      "EMAIL;TYPE=WORK:" + DR.email,"NOTE:" + DR.hours,"END:VCARD"].join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([vcf], {type:"text/vcard"})); a.download = "Dinorah-Roman.vcf";
    document.body.appendChild(a); a.click(); a.remove();
  }));
  document.querySelectorAll("[data-share]").forEach(b => b.addEventListener("click", async () => {
    try {
      if (navigator.share) { await navigator.share({title:"Dinorah Román", url:location.href}); return; }
      await navigator.clipboard.writeText(location.href);
      const t = b.textContent; b.textContent = "Enlace copiado"; setTimeout(() => b.textContent = t, 1800);
    } catch (e) {}
  }));
};
