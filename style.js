const price = 249;

document.addEventListener("DOMContentLoaded", function () {
  const qtyInput = document.getElementById("qty");
  const totalSpan = document.getElementById("total");
  const form = document.getElementById("orderForm");

  // حساب المجموع تلقائياً
  qtyInput.addEventListener("input", function () {
    let qty = parseInt(qtyInput.value);
    if (isNaN(qty) || qty < 1) {
      qty = 1;
      qtyInput.value = 1;
    }
    totalSpan.textContent = qty * price;
  });

  // إرسال الطلب عبر واتساب
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const prenom = document.getElementById("prenom").value;
    const nom = document.getElementById("nom").value;
    const phone = document.getElementById("phone").value;
    const ville = document.getElementById("ville").value;
    const adresse = document.getElementById("adresse").value;
    const qty = parseInt(qtyInput.value);
    const total = qty * price;

    const message =
      "Commande Moon Lamp%0A%0A" +
      "Prénom: " + prenom + "%0A" +
      "Nom: " + nom + "%0A" +
      "Téléphone: " + phone + "%0A" +
      "Ville: " + ville + "%0A" +
      "Adresse: " + adresse + "%0A" +
      "Quantité: " + qty + "%0A" +
      "Total: " + total + " MAD";

    window.open(
      "https://wa.me/212669306944?text=" + message,
      "_blank"
    );
  });
});