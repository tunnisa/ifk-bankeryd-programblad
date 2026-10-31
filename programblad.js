(() => {
  "use strict";
  const config = window.PROGRAMBLAD;
  if (!config || !config.current) return;
  const make = (tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    return el;
  };
  // Endast PDF-filer inom denna webbplats får användas.
  function pdfUrl(event) {
    if (!event.pdf) return null;
    const url = new URL(event.pdf, document.baseURI);
    const root = new URL("./", document.baseURI);
    if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname) ||
        !url.pathname.toLowerCase().endsWith(".pdf")) return null;
    if (event.version) url.searchParams.set("v", event.version);
    return url.href;
  }
  function actions(event, url) {
    const box = make("div", "", "actions");
    const open = make("a", "Öppna PDF · " + event.title, "btn secondary");
    open.href = url; open.target = "_blank"; open.rel = "noopener";
    const download = make("a", "Ladda ner PDF · " + event.title, "btn primary");
    download.href = url; download.download = event.pdf.split("/").pop();
    box.append(open, download);
    return box;
  }
  function reader(event, url) {
    const box = make("div");
    const frame = make("iframe");
    frame.src = url + "#view=FitH"; frame.title = "Programblad: " + event.title + " · " + event.details;
    frame.loading = "lazy";
    box.append(frame, make("p", "Om PDF:en inte visas: använd Öppna PDF ovan.", "info"));
    return box;
  }
  const current = config.current;
  document.getElementById("event-title").textContent = current.title;
  document.getElementById("event-details").textContent = current.details;
  const url = pdfUrl(current);
  if (url) {
    document.getElementById("pending").hidden = true;
    const box = document.getElementById("current-actions");
    box.replaceChildren(actions(current, url)); box.hidden = false;
    document.getElementById("current-heading").textContent = "Läs " + current.title;
    document.getElementById("current-reader").append(reader(current, url));
    document.getElementById("current-preview").hidden = false;
  } else {
    document.querySelector("#pending span").textContent =
      "Programbladet för " + current.title + " är ännu inte publicerat. Välkommen tillbaka på samma adress.";
  }
  if (Array.isArray(config.archive)) {
    const archive = document.getElementById("archive");
    const cards = [];
    for (const event of config.archive) {
      const url = pdfUrl(event);
      if (!url) continue;
      const card = make("article", "", "info");
      card.append(make("p", "Tidigare turnering", "eyebrow"), make("h3", event.title),
        make("p", event.details));
      if (event.updated) card.append(make("p", "Programblad uppdaterat " + event.updated + "."));
      card.append(actions(event, url));
      const details = make("details");
      details.append(make("summary", "Läs " + event.title + " på sidan"), reader(event, url));
      card.append(details); cards.push(card);
    }
    if (cards.length) archive.replaceChildren(...cards);
  }
})();
