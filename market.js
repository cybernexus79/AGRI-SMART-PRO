async function getMarket() {
  let crop = document.getElementById("crop").value;
  document.getElementById("marketResult").innerHTML =
    `Average ${crop} price: KSh 4,500 per bag (Sample Data)`;
}
