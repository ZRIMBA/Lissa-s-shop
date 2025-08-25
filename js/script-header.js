
// Hamburger menu ---------------------------------------------------
    const btnMenu = document.querySelector('.fa-bars');
    const menu = document.querySelector('.navigation ul');
    isOpen = false;
    btnMenu.addEventListener('click', function () {
        if (!isOpen) {
            menu.style.transform = "translate(0)";
            isOpen = true;
            this.classList.remove('fa-bars');
            this.classList.add('fa-xmark');
        }else{
            menu.style.transform = "translate(2000px)";
            isOpen = false;
            this.classList.remove('fa-xmark');
            this.classList.add('fa-bars');
        }
    });

// bouton recherche ---------------------------------------------------
    const btnSearch = document.querySelector('.btn-search');
    const inputBox = document.querySelector('.icon-search');

    // Afficher/masquer la barre de recherche avec la loupe principale
    btnSearch.addEventListener('click', function () {
        if (inputBox.style.width === '40px' || inputBox.style.width === '') {
            inputBox.style.width = '300px';
        }else{
            inputBox.style.width = '40px'
        }
    });
    
// Inscription Connexion --------------------------------------------------
    const btnUser = document.getElementById('user');
    btnUser.addEventListener('click', function () {
        window.location.href = 'login.html';
    });

