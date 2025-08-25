

// Injecter le logo dans login.html ---------------------------------------------------
    fetch('logo2.html')
    .then(response => response.text())
    .then(html => {
        document.getElementById('logo').innerHTML = html;
    })
    .catch(error => console.error('Erreur lors du chargement du logo :', error));

    
// Fonctionnalité pour afficher/masquer le mot de passe
document.addEventListener('DOMContentLoaded', function() {
    const eyeIcons = document.querySelectorAll('.box-input i');
    eyeIcons.forEach(function(icon) {
        icon.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            if (input.type === 'password') {
                input.type = 'text';
                this.classList.remove('fa-eye-slash');
                this.classList.add('fa-eye');
            } else {
                input.type = 'password';
                this.classList.remove('fa-eye');
                this.classList.add('fa-eye-slash');
            }
        });
    });
});

// Validation JS du formulaire
    const popUp = document.querySelector(".pop-up");
    const form = document.getElementById("signupForm");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirm_password");
    const errorMsg = document.getElementById("passwordError");

    form.addEventListener("submit", function(event) {
      if (password.value !== confirmPassword.value) {
        errorMsg.style.display = "block";
        event.preventDefault(); // Bloque l'envoi
      } else {
        errorMsg.style.display = "none";
        alert("🎉 Compte créé avec succès !");
      }
    });