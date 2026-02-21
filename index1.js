import express from 'express';

const app = express();

// Middleware (good practice)
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.status(200).send("Server is running perfectly 🚀");
});

// Another test route
app.get('/about', (req, res) => {
    res.json({
        message: "This is the about route",
        status: "Success"
    });
});

// Use dynamic port (prevents conflicts)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
});
