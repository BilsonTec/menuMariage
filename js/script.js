
        (function() {
            // Éléments du DOM
            const accueil = document.getElementById('accueil');
            const menu = document.getElementById('menu');
            const voirMenuBtn = document.getElementById('voirMenuBtn');
            const retourBtn = document.getElementById('retourBtn');

            // Fonctions de navigation
            function ouvrirMenu() {
                accueil.classList.add('hidden');
                menu.classList.remove('menu'); // Enlève display:none de base
                menu.style.display = 'block';
                window.scrollTo(0, 0);
            }

            function fermerMenu() {
                accueil.classList.remove('hidden');
                menu.style.display = 'none';
                window.scrollTo(0, 0);
            }

            // Event listeners
            voirMenuBtn.addEventListener('click', ouvrirMenu);
            retourBtn.addEventListener('click', fermerMenu);

            // Gestion du bouton retour du navigateur (optionnel)
            window.addEventListener('popstate', function(event) {
                if (menu.style.display === 'block') {
                    fermerMenu();
                }
            });
        })();