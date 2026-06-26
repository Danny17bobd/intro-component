const first = document.getElementById('firstName');
const last = document.getElementById('lastName');
const email = document.getElementById('email');
const pass = document.getElementById('password');
const form = document.getElementById('formContainer');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const inputs = [first, last, email, pass];

    let isFormValid = true;
    inputs.forEach(input => {
        const parent = input.parentElement;
        let existingError = parent.querySelector('.error-msg');
        let existingIcon = parent.querySelector('.error-icon');

        if (input.value.trim() === "") {
            isFormValid = false;
            input.style.borderColor = 'hsl(0, 100%, 74%)';

            if (!existingError) {
                let errorMessageText = "";

                if (input.id === 'email') {
                    errorMessageText = "Looks like this is not an email";
                } else {
                    errorMessageText = `${input.placeholder} cannot be empty`;
                }
                
                input.insertAdjacentHTML('afterend', `
                    <label class="error-msg">${errorMessageText}</label>
                `);
            } 
        
            if (!existingIcon) {
                input.insertAdjacentHTML('afterend', `
                    <img src="images/icon-error.svg" class="error-icon" alt="Error">
                `);
            }
        } else {
            input.style.borderColor = 'hsl(246, 25%, 77%)'; 
            if (existingError) existingError.remove();
            if (existingIcon) existingIcon.remove();
        }
    });

    if (isFormValid) {
        alert("Success! All fields are filled out correctly.");
        form.reset();
    }
});
