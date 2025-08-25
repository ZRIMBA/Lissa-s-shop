
// Injecter le logo dans footer.html ---------------------------------------------------
    fetch('logo2.html')
    .then(response => response.text())
    .then(html => {
        document.getElementById('logo').innerHTML = html;
    })
    .catch(error => console.error('Erreur lors du chargement du logo :', error));