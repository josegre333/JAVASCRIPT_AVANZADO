document.addEventListener("DOMContentLoaded", () => {
    const contenedor = document.getElementById("contenedor-galeria");
    if (!contenedor) return;

    const imagenes = [
        { src: "../images/image1.jpeg", alt: "Entrenamiento de fútbol" },
        { src: "../images/image2.jpeg", alt: "Partido amistoso" },
        { src: "../images/image3.jpeg", alt: "Entrenamiento en gimnasio" },
        { src: "../images/image4.jpeg", alt: "Jugadores en acción" },
        { src: "../images/image5.jpeg", alt: "Jugadores de ocasión" },
        { src: "../images/image6.jpeg", alt: "Jugadores de alto rendimiento" },
    ];

    imagenes.forEach(img => {
        const div = document.createElement("div");
        div.classList.add("item-galeria");

        const image = document.createElement("img");
        image.src = img.src;
        image.alt = img.alt;
        image.loading = "lazy";

        div.appendChild(image);
        contenedor.appendChild(div);
    });
});