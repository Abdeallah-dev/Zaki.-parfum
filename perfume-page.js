const selectedPerfumeId = new URLSearchParams(window.location.search).get("id");
const selectedPerfume = perfumes.find((perfume) => perfume.id === selectedPerfumeId);
const detailLayout = document.querySelector("#perfume-details");
const detailNotFound = document.querySelector("#detail-not-found");

function renderPerfumePage() {
  if (!selectedPerfume) {
    detailLayout.hidden = true;
    detailNotFound.hidden = false;
    document.title = `${translate("detailMissing")} — Zaki Parfum`;
    return;
  }

  document.querySelector("#detail-image").src = selectedPerfume.image;
  document.querySelector("#detail-image").alt = selectedPerfume.imageAlt[language];
  document.querySelector("#detail-code").textContent = selectedPerfume.id;
  document.querySelector("#detail-brand").textContent = translate(selectedPerfume.brand);
  document.querySelector("#detail-name").textContent = selectedPerfume.name[language];
  document.querySelector("#detail-description").textContent = selectedPerfume.description[language];
  document.querySelector("#detail-notes").textContent = translate("notesMissing");
  document.querySelector("#detail-size").textContent = translate("sizeMissing");

  const orderMessage = language === "ar"
    ? `السلام عليكم، بغيت نطلب ${selectedPerfume.name.ar} (المرجع ${selectedPerfume.id}). واش متوفر؟`
    : `Bonjour, je souhaite commander ${selectedPerfume.name.fr} (réf. ${selectedPerfume.id}). Est-il disponible ?`;
  document.querySelector("#detail-order").href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage)}`;
  document.title = `${selectedPerfume.name[language]} — Zaki Parfum`;
}

window.addEventListener("site-language-change", renderPerfumePage);
renderPerfumePage();
