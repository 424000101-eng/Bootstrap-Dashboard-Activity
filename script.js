/**
 * Part B: Wire Bootstrap validation JS
 * Logic: Checks validity on submit and prevents default action if invalid.
 */
(() => {
    'use strict'

    // Fetch the form we want to apply custom Bootstrap validation styles to
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', event => {
        // Use form.checkValidity() + add .was-validated as per "Quick-Start Hints"
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            alert('Form submitted successfully!');
        }

        form.classList.add('was-validated');
    }, false);
})();