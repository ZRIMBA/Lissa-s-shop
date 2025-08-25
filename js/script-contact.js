
// Injecter le footer dans contact.html ---------------------------------------------------
    fetch('footer.html')
    .then(response => response.text())
    .then(html => {
        document.getElementById('footer').innerHTML = html;
        // Charger dynamiquement le script du footer
        const script = document.createElement('script');
        script.src = './js/script-footer.js';
        document.body.appendChild(script);
    })
    .catch(error => console.error('Erreur lors du chargement du header :', error));