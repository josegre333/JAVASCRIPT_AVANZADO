document.addEventListener('DOMContentLoaded', () => {
    fetch('../js/data/noticias.json')
        .then(response => {
            if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
            return response.json();
        })
        .then(data => {
            const contenedor = document.getElementById('contenedor-noticias');

            if (!data.noticias || !Array.isArray(data.noticias)) {
                contenedor.innerHTML = '<p>No hay noticias disponibles.</p>';
                return;
            }

            data.noticias.forEach(noticia => {
                const div = document.createElement('div');
                div.classList.add('noticia');
                div.innerHTML = `
                    <h3>${noticia.titulo || 'Sin título'}</h3>
                    <p>${noticia.descripcion || 'Sin descripción'}</p>
                `;
                contenedor.appendChild(div);
            });
        })
        .catch(error => {
            console.error('Error cargando noticias:', error);
            document.getElementById('contenedor-noticias').innerHTML =
                '<p>Error al cargar las noticias.</p>';
        });
});

