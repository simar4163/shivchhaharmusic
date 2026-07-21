document.addEventListener("DOMContentLoaded", () => {
    /* =================================
       MOBILE NAVIGATION
    ================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");

            const menuIcon = menuToggle.querySelector("i");

            if (menuIcon) {
                menuIcon.classList.toggle("fa-bars");
                menuIcon.classList.toggle("fa-xmark");
            }
        });

        navLinks.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navLinks.classList.remove("active");

                const menuIcon = menuToggle.querySelector("i");

                if (menuIcon) {
                    menuIcon.classList.add("fa-bars");
                    menuIcon.classList.remove("fa-xmark");
                }
            });
        });
    }


    /* =================================
       CONTACT FORM
    ================================= */

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) {
        return;
    }

    const emailOption = document.getElementById("emailOption");
    const phoneOption = document.getElementById("phoneOption");

    const emailField = document.getElementById("emailField");
    const phoneField = document.getElementById("phoneField");

    const emailAddress = document.getElementById("email");
    const phoneNumber = document.getElementById("phone");

    const submitButton = document.getElementById("submitButton");
    const formStatus = document.getElementById("formStatus");


    function showSelectedContactField() {
        if (emailOption.checked) {
            emailField.hidden = false;
            phoneField.hidden = true;

            emailAddress.required = true;
            phoneNumber.required = false;

            phoneNumber.value = "";
        } else if (phoneOption.checked) {
            phoneField.hidden = false;
            emailField.hidden = true;

            phoneNumber.required = true;
            emailAddress.required = false;

            emailAddress.value = "";
        } else {
            emailField.hidden = true;
            phoneField.hidden = true;

            emailAddress.required = false;
            phoneNumber.required = false;
        }

        updateSubmitButton();
    }

    emailOption.addEventListener("change", showSelectedContactField);
    phoneOption.addEventListener("change", showSelectedContactField);
    
    showSelectedContactField();


    function updateSubmitButton() {
        const formIsValid = contactForm.checkValidity();

        submitButton.disabled = !formIsValid;

        if (formIsValid) {
            formStatus.textContent = "Your message is ready to send.";
        } else {
            formStatus.textContent =
                "Complete all required fields to send your message.";
        }
    }


    emailOption.addEventListener(
        "change",
        showSelectedContactField
    );

    phoneOption.addEventListener(
        "change",
        showSelectedContactField
    );


    contactForm.addEventListener("input", updateSubmitButton);
    contactForm.addEventListener("change", updateSubmitButton);


    contactForm.addEventListener("submit", (event) => {
        if (!contactForm.checkValidity()) {
            event.preventDefault();
            contactForm.reportValidity();
            return;
        }

        submitButton.disabled = true;

        submitButton.innerHTML = `
            <span>SENDING...</span>
            <i class="fa-solid fa-spinner fa-spin"></i>
        `;

        formStatus.textContent =
            "Please wait while your message is being sent.";
    });


    showSelectedContactField();
    updateSubmitButton();
});