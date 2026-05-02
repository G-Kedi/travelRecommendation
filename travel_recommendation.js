const resultDiv = document.getElementById("resultDiv");
const heroContent = document.querySelector(".hero-content");
const resultSection = document.getElementById("resultSection");
resultSection.style.display = "none";

let searchBtn = document.getElementById("searchBtn");
let clearBtn = document.getElementById("clearInputBtn");
let searchInput = document.getElementById("searchInput");

let data = null;

function normalizeInput(input) {
  const map = {
    country: "countries",
    countries: "countries",
    beach: "beaches",
    beaches: "beaches",
    temple: "temples",
    temples: "temples",
  };

  return map[input] || input;
}

//Charger une seule fois
fetch("travel_recommendation_api.json")
  .then((response) => response.json())
  .then((json) => {
    data = json;
  })
  .catch((error) => console.error(error));

async function searchDestination() {
  let input = searchInput.value;

  if (input !== "" && input.trim() !== "") {
    input = normalizeInput(input.toLowerCase());

    //Recherche par catégorie
    for (const key in data) {
      if (key.toLowerCase().includes(input)) {
        displayDestination(data[key]);
        return;
      }
    }

    //Recherche par pays
    for (let i = 0; i < data.countries.length; i++) {
      if (data.countries[i].name.toLowerCase().includes(input)) {
        displayDestination(data.countries[i].cities);
        return;
      }
    }

    //Recherche dans villes / lieux
    for (const key in data) {
      for (let i = 0; i < data[key].length; i++) {
        if (data[key][i].cities) {
          for (let j = 0; j < data[key][i].cities.length; j++) {
            if (data[key][i].cities[j].name.toLowerCase().includes(input)) {
              displayDestination(data[key][i].cities[j]);
              return;
            }
          }
        }

        if (data[key][i].name.toLowerCase().includes(input)) {
          displayDestination(data[key][i]);
          return;
        }
      }
    }

    //Aucun résultat
    resultDiv.innerHTML = "<p>Aucune destination trouvée</p>";
    resultSection.style.display = "flex";
    heroContent.style.display = "none";
  } else {
    alert("entrez un mot clé pour voir les destinations");
  }
}

function clearSearch() {
  resultSection.style.display = "none";
  heroContent.style.display = "flex";
  resultDiv.innerHTML = "";
  searchInput.value = "";
}

function displayDestination(data) {
  resultDiv.innerHTML = "";

  if (Array.isArray(data)) {
    data.forEach((destination) => {
      if (destination.cities) {
        destination.cities.forEach((city) => {
          let div = document.createElement("div");
          div.classList.add("destination");

          let h3 = document.createElement("h3");
          h3.innerText = city.name;

          let img = document.createElement("img");
          img.setAttribute("src", city.imageUrl);

          let p = document.createElement("p");
          p.innerText = city.description;

          div.appendChild(h3);
          div.appendChild(img);
          div.appendChild(p);

          resultDiv.appendChild(div);
        });
      } else {
        let div = document.createElement("div");
        div.classList.add("destination");

        let h3 = document.createElement("h3");
        h3.innerText = destination.name;

        let img = document.createElement("img");
        img.setAttribute("src", destination.imageUrl);

        let p = document.createElement("p");
        p.innerText = destination.description;

        div.appendChild(h3);
        div.appendChild(img);
        div.appendChild(p);

        resultDiv.appendChild(div);
      }
    });
  } else {
    let div = document.createElement("div");
    div.classList.add("destination");

    let h3 = document.createElement("h3");
    h3.innerText = data.name;

    let img = document.createElement("img");
    img.setAttribute("src", data.imageUrl);

    let p = document.createElement("p");
    p.innerText = data.description;

    div.appendChild(h3);
    div.appendChild(img);
    div.appendChild(p);

    resultDiv.appendChild(div);
  }

  resultSection.style.display = "flex";
  heroContent.style.display = "none";
}

searchBtn.addEventListener("click", searchDestination);
clearBtn.addEventListener("click", clearSearch);
