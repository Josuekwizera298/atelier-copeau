const prices = {
pine: 95,
oak: 180,
walnut: 240,
};


function estimate(surface, pricePerM2, withInstallation) { let total = surface * pricePerM2;
    
    if (withInstallation) { 
        total = total + surface * 40;
    }

    return total;

}

const woodSelect = document.querySelector("#wood");
const surfaceInput = document.querySelector("#surface");
const installationBox = document.querySelector("#installation");
const totalOutput = document.querySelector("#total");

function update() {
  const surface = Number(surfaceInput.value);

  if (Number.isNaN(surface) || surface <= 0) {
    totalOutput.textContent = "indiquez une surface supérieure à 0";
    return;
  }

  const total = estimate(surface, prices[woodSelect.value], installationBox.checked);

  totalOutput.textContent = total.toLocaleString("fr-FR", {
    style: "currency",
    currency: "EUR",
  });
}

document.querySelector("#calculator").addEventListener("input", update);
update();

const contactForm = document.querySelector("#contact-form");
const confirmation = document.querySelector("#confirmation");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name").value;
  confirmation.textContent = `Merci ${name}. Site d'exercice : votre message n'a pas été envoyé.`;
  confirmation.hidden = false;
  contactForm.reset();
});

const boutons = document.querySelectorAll("#realisations button");
const realisations = document.querySelectorAll("#realisations article");

for (const bouton of boutons) {
  bouton.addEventListener("click", function () {
    const filtre = bouton.dataset.filtre;

    for (const autreBouton of boutons) {
      autreBouton.setAttribute("aria-pressed", "false");
    }
    bouton.setAttribute("aria-pressed", "true");

    for (const realisation of realisations) {
      if (filtre === "tous" || realisation.dataset.categorie === filtre) {
        realisation.hidden = false;
      } else {
        realisation.hidden = true;
      }
    }
  });
}