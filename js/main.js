
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    header.classList.toggle('fijo', window.scrollY > 0);
});


fetch('../js/data/noticias.json')
    .then(response => {
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        const contenedor = document.getElementById('contenedor-noticias');

        if (!data.noticias || !Array.isArray(data.noticias)) {
            contenedor.innerHTML = '<p>No hay noticias disponibles en este momento.</p>';
            return;
        }

        data.noticias.forEach(noticia => {
            const div = document.createElement('div');
            div.classList.add('noticia');
            div.innerHTML = `
                <h3>${noticia.titulo || 'Sin título'}</h3>
                <p>${noticia.descripcion || 'Sin descripción disponible'}</p>
            `;
            contenedor.appendChild(div);
        });
    })
    .catch(error => {
        console.error('Error al cargar las noticias:', error);
        document.getElementById('contenedor-noticias').innerHTML =
            '<p>Error al cargar las noticias. Intenta más tarde.</p>';
    });


