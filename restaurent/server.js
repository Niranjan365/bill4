const express = require('express');
const stripe = require('stripe')('your-secret-key-here');  // Replace with your Stripe secret key
const bodyParser = require('body-parser');
const app = express();

// Middleware
app.use(bodyParser.json());

// Handle the charge request
app.post('/charge', async (req, res) => {
    const { token } = req.body;

    try {
        // Create a charge with the token
        const charge = await stripe.charges.create({
            amount: 5000,  // Amount in cents (e.g., $50.00)
            currency: 'usd',
            description: 'Test charge',
            source: token,
        });

        res.json({ success: true, charge });
    } catch (error) {
        console.error('Payment Error: ', error);
        res.json({ success: false, error: error.message });
    }
});

// Start the server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});


