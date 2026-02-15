const express = require("express");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT;

app.get("/", (req, res) => {
    res.send(`
        <h1>Environment: ${process.env.ENV} </h1>
        <p>Name: ${process.env.FIRST_NAME} ${process.env.LAST_NAME}</p>
        <p>Student ID: ${process.env.STUDENT_ID}</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});