
// Injecter le header dans index.html ---------------------------------------------------
    fetch('header.html')
    .then(response => response.text())
    .then(html => {
        document.getElementById('header').innerHTML = html;
        // Charger dynamiquement le script du header
        const script = document.createElement('script');
        script.src = './js/script-header.js';
        document.body.appendChild(script);
    })
    .catch(error => console.error('Erreur lors du chargement du header :', error));

// Injecter le footer dans index.html ---------------------------------------------------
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

// Ouvrir produit.html
    const btnBuy = document.querySelector('.buy');
    btnBuy.addEventListener('click', function () {
        window.location.href = 'produit.html';
    });

// bouton UP/DOWN
    const btnDown = document.querySelector('.btn-down');
    const btnUp = document.querySelector('.btn-up');
    const showPP = document.querySelector('#footer');
    const showPP2 = document.querySelector('.banner');
    btnDown.addEventListener('click', function () {
        showPP.scrollIntoView({ behavior: 'smooth' });
        btnDown.style.display = "none";
        btnUp.style.display = "flex";
    });
    btnUp.addEventListener('click', function () {
        showPP2.scrollIntoView({ behavior: 'smooth' });
        btnDown.style.display = "flex";
        btnUp.style.display = "none";
    });