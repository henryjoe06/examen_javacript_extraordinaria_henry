const listaTrabajos = [
    {
        titulo: "FRONT-END DEVELOPER  DROPBOX",
        fecha: "Feb. 2020 - Present",
        descripcion: "Tum dicere exorsus est cur verear; ne ad id omnia referri oporteat, ipsum per se ipsum optabilem..."
    },
    {
        titulo: "VISUAL DESIGNER OUTBOUNDENGINE",
        fecha: "Sept. 2017 - Mar. 2020",
        descripcion: "Tum dicere exorsus est cur verear; ne ad id omnia referri oporteat, ipsum per se ipsum optabilem..."
    },
    {
        titulo: "LEAD DESIGNER  SCRYPT, INC.",
        fecha: "Jun. 2014 - Sept. 2017",
        descripcion: "Tum dicere exorsus est cur verear; ne ad id omnia referri oporteat, ipsum per se ipsum optabilem..."
    }
];

const contenedor = document.querySelector("experiencia");

for (let i = 0; i < listaTrabajos.length; i++) {
    let trabajo = listaTrabajos[i];

    contenedor.innerHTML += `
        <div class="trabajo">
            <div class="item-header">
                <span class="titulo">${trabajo.titulo}</span>
                <span class="fecha">${trabajo.fecha}</span>
            </div>
            <p>${trabajo.descripcion}</p>
        </div>
    `;
}