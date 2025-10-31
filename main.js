function agregarCancion() {
    const cancionesDiv = document.getElementById('canciones');
    const nuevaCancion = document.createElement('div');
    nuevaCancion.className = 'cancion';
    nuevaCancion.innerHTML = `
        <input type="text" placeholder="Título de la canción" class="titulo" required>
        <input type="url" placeholder="Link de la canción" class="link" required>
    `;
    cancionesDiv.appendChild(nuevaCancion);
}

document.getElementById('giftForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const carta = document.getElementById('carta').value.trim();
    const titulos = Array.from(document.getElementsByClassName('titulo')).map(input => input.value.trim());
    const links = Array.from(document.getElementsByClassName('link')).map(input => input.value.trim());

    // Validación simple
    if (!carta || titulos.some(t => !t) || links.some(l => !l)) {
        alert('Por favor, llena todos los campos.');
        return;
    }

    // Codifica la información en la URL
    const data = {
        carta,
        canciones: titulos.map((titulo, i) => ({ titulo, link: links[i] }))
    };
    const encoded = encodeURIComponent(JSON.stringify(data));
    const url = `${window.location.origin}${window.location.pathname}?gift=${encoded}`;

    document.getElementById('linkGenerado').value = url;
    document.getElementById('resultado').style.display = 'block';
});

function copiarLink() {
    const link = document.getElementById('linkGenerado');
    link.select();
    link.setSelectionRange(0, 99999); // Para móviles
    document.execCommand('copy');
    alert('¡Link copiado!');
}

// Mostrar carta y canciones si se abre el link generado
window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    if (params.has('gift')) {
        const data = JSON.parse(decodeURIComponent(params.get('gift')));
        document.body.innerHTML = `
            <div class="container">
                <h1>💚 Tu regalo especial 💚</h1>
                <h2>Carta:</h2>
                <div class="carta-mostrada">${data.carta.replace(/\n/g, '<br>')}</div>
                <h2>Canciones:</h2>
                <ul>
                    ${data.canciones.map(c => `<li><a href="${c.link}" target="_blank">${c.titulo}</a></li>`).join('')}
                </ul>
            </div>
        `;
        document.body.style.background = "#e6f9ec";
    }
};