const verifierFormulaire = (event) => {
            event.preventDefault();

            const nom = document.getElementById("nom").value.trim();
            const email = document.getElementById("client-email").value.trim();
            const tel = document.getElementById("tel").value.trim();
            const demandeSelect = document.getElementById("demande");
            const demandeTexte = demandeSelect.options[demandeSelect.selectedIndex].text;
            const feedback = document.getElementById("form-feedback");

            if (nom === "" || email === "" || tel === "") {
                feedback.style.color = "#e74c3c";
                feedback.textContent = "Erreur : Veuillez remplir le nom, l'email et le téléphone.";
            } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
                feedback.style.color = "#e74c3c";
                feedback.textContent = "Erreur : Veuillez entrer une adresse email valide.";
            } else {
                feedback.style.color = "#2ecc71";
                feedback.textContent = "Merci " + nom + " ! Votre demande (" + demandeTexte + ") a bien été envoyée.";
                document.getElementById("reservation-form").reset();
            }
        };

        const verifierNewsletter = () => {
            const emailFooter = document.getElementById("email").value.trim();

            if (emailFooter === "" || emailFooter.indexOf("@") === -1) {
                alert("Veuillez entrer une adresse email valide.");
            } else {
                alert("Merci ! L'adresse " + emailFooter + " est bien inscrite.");
                document.getElementById("email").value = "";
            }
        };

        const form = document.getElementById("reservation-form");
        if (form) {
            form.addEventListener("submit", (event) => verifierFormulaire(event));
        }

        const btnOk = document.getElementById("ok");
        if (btnOk) {
            btnOk.addEventListener("click", () => verifierNewsletter());
        }