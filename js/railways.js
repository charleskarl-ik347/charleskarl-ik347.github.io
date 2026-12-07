
const maps = [
    "1FGpgHjjXvTlBFflNqpm2-dMUYsrQFbiJ",
    "1fsyvykMWk7wkmm1aYVtmH3nsiPzO4PEl",
    "14GnYY-E0mh-qgk6QFVMUvIULWFsP06iE",
    "1vVw73qAbnHbyhE6OBvs_TngkcDk-8Yu9",
    "1ROWn7cQUrKtMLFJHwpjnyY_guu1hXP7d",
    "1BQdjJDy2HcKbBZn91Mu5dK91i4H8J_g",
    "1TrRf-cJRItHodkUoFn_BSMQW7f-eEZM",
    "1mQoTzdIRI1FjmTJshPood3Bi7G1rBkQ",
    "18RwfieFH6BDrY3yTbFR28FLdBIGWejM"
];

const selector = document.getElementById("map-selector");
const frame = document.getElementById("railway-map");

maps.forEach((id, index) => {
    const option = document.createElement("option");

    option.value = id;
    option.textContent =
        `Network R${String(index + 1).padStart(3, "0")}`;

    selector.appendChild(option);
});

function loadMap() {
    document.getElementById("map-open").href = `https://www.google.com/maps/d/viewer?mid=${encodeURIComponent(selector.value)}`;
    frame.src =
        `https://www.google.com/maps/d/embed?mid=${selector.value}`;
}

selector.addEventListener("change", loadMap);

// Display the newest network by default.
selector.selectedIndex = maps.length - 1;
loadMap();
