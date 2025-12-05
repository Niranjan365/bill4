// Initialize Stripe
const stripe = Stripe('your-public-key-here');  // Replace with your public Stripe key
const elements = stripe.elements();
const card = elements.create('card');  // Create a Stripe card element

// Add the card element to the DOM
card.mount('#card-element');

// Handle real-time validation errors from the card element
card.addEventListener('change', (event) => {
    const displayError = document.getElementById('card-errors');
    if (event.error) {
        displayError.textContent = event.error.message;
    } else {
        displayError.textContent = '';
    }
});

// Handle form submission
const form = document.getElementById('payment-form');
form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const { token, error } = await stripe.createToken(card);

    if (error) {
        console.error(error);
        document.getElementById('card-errors').textContent = error.message;
    } else {
        // Send the token to your server to charge the payment
        // Here, you would typically make a call to your backend to process the payment
        fetch('/charge', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token: token.id }),
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            if (data.success) {
                alert('Payment Successful!');
            } else {
                alert('Payment failed. Please try again.');
            }
        });
    }
});
