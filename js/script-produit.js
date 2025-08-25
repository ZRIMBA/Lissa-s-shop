    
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

// Injecter le footer dans produit.html ---------------------------------------------------
    fetch('footer.html')
    .then(response => response.text())
    .then(html => {
        document.getElementById('footer').innerHTML = html;
        // Charger dynamiquement le script du header
        const script = document.createElement('script');
        script.src = './js/script-footer.js';
        document.body.appendChild(script);
    })
    .catch(error => console.error('Erreur lors du chargement du footer :', error));

// Dropdown menu -----------------------------------------------------------------------------
    const btnDrop = document.querySelector('.dropdown-menu');
    const optionList = document.querySelector('.option');
    let textBox = document.getElementById('textbox');
    const chevron = document.querySelector('.fa-chevron-down');

    btnDrop.addEventListener('click', function () {
        if (optionList.style.display === 'none' || optionList.style.display === '') {
            optionList.style.display = 'flex';
            chevron.style.transform = 'rotate(-180deg)';
        }else{
            optionList.style.display = 'none';
            chevron.style.transform = 'rotate(0)';
        }
    });

    function show(anything) {
        textBox.value = anything;
        textBox.style.fontWeight = 'bold';
    }
