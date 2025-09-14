const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3000;

app.use(bodyParser.json());

// Utility: Validate Indian mobile number
function isValidMobileNumber(number) {
    return /^\+91\d{10}$/.test(number);
}

// POST endpoint
app.post('/sendSMS', (req, res) => {
    const { From, To, Content } = req.body;

    // Check for empty fields
    if (!From || !To || !Content) {
        return res.status(400).json({
            rate: 0.0,
            messageId: null,
            status: 11,
            networkId: null,
            clientReference: null,
            statusDescription: "Invalid SenderId (From)"
        });
    }

    // Invalid mobile number
    if (!isValidMobileNumber(To)) {
        return res.status(400).json({
            rate: 0.0,
            messageId: "cb05d3dc-8065-49c8-9e56-d8884c963e08",
            status: 1,
            networkId: null,
            clientReference: null,
            statusDescription: "Invalid Recipient Phone Number"
        });
    }

    // Success
    return res.status(201).json({
        rate: 1.568,
        messageId: "4198bec5-17b7-47bf-aa56-f79c91e99f20",
        status: 0,
        networkId: "",
        clientReference: null,
        statusDescription: "request submitted successfully"
    });
});

app.listen(port, () => {
    console.log(`🚀 Mock API running at http://localhost:${port}/sendSMS`);
});
