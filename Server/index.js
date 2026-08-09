const express = require("express");
const app = express();
const port = 3000;
const Authenticator = require("./Authenticator");   


const hasher = require("./hasher");

app.use(express.json());

Authenticator.testPassword();


app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});