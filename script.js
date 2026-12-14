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

