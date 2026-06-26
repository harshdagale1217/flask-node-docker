const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Contact Form</title>
            <style>
                body { font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
                input, textarea { width: 100%; padding: 8px; margin: 8px 0; box-sizing: border-box; }
                button { background: #007bff; color: white; padding: 10px 20px; border: none; cursor: pointer; }
            </style>
        </head>
        <body>
            <h1>Contact Form</h1>
            <form action="/submit" method="POST">
                <label>Name:</label>
                <input type="text" name="name" placeholder="Enter your name" required>
                <label>Email:</label>
                <input type="email" name="email" placeholder="Enter your email" required>
                <label>Message:</label>
                <textarea name="message" placeholder="Enter your message" rows="4" required></textarea>
                <button type="submit">Submit</button>
            </form>
        </body>
        </html>
    `);
});

app.post('/submit', async (req, res) => {
    try {
        const { name, email, message } = req.body;
        const response = await axios.post('http://localhost:5000/submit', {
            name, email, message
        });
        res.send(`
            <h2>Success!</h2>
            <p>${response.data.message}</p>
            <a href="/">Go Back</a>
        `);
    } catch (error) {
        res.send(`
            <h2>Error!</h2>
            <p>Could not connect to backend</p>
            <a href="/">Go Back</a>
        `);
    }
});

app.listen(3000, () => {
    console.log('Frontend running on port 3000');
});
