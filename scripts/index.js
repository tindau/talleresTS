import { Series } from "./data.js";
let tabla = document.getElementById('series');
let promedio = document.getElementById('promedio');
function mostrarSeries() {
    Series.forEach(serie => {
        let row = document.createElement("tr");
        row.innerHTML = `
      <td>${serie.id}</td>
      <td><a href="#">${serie.name}</a></td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>`;
        row.style.backgroundColor = "#f2f2f2";
        row.addEventListener("click", () => {
            mostrarDetalle(serie);
        });
        tabla.appendChild(row);
    });
}
function mostrarDetalle(serie) {
    let card = document.getElementById('card');
    card.innerHTML =
        `<div class="card" style="width: 18rem;">
          <img src="img/${serie.id}.jpeg" class="card-img-top">
          <div class="card-body">
            <h5 class="card-title">${serie.name}</h5>
            <p class="card-text">${serie.description}</p>
            <a href="${serie.link}" target="_blank">${serie.link}</a>
          </div>
        </div>`;
}
function mostrarPromedio() {
    let x = 0;
    Series.forEach(serie => {
        x += serie.seasons;
    });
    promedio.innerHTML = `${x / Series.length}`;
}
mostrarSeries();
mostrarPromedio();
//# sourceMappingURL=index.js.map