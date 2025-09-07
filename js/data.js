window.addEventListener('DOMContentLoaded', function() {
    const dato = localStorage.getItem('dato');
    const p = document.createElement('p');
    p.textContent = dato !== null ? dato : 'No se han guardado datos.';
    document.body.appendChild(p);
});