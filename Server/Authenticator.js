const bcrypt = require("bcryptjs");
const hasher = require('./hasher');
const password = require('./password.js');


async function testPassword() {
    const hashedPassword = await hasher.hashPassword(password);
    console.log("Hashed Password:", hashedPassword);

    const isPasswordValid = await hasher.verifyPassword(password, hashedPassword);
    console.log("Is Password Valid:", isPasswordValid);
}

testPassword();

module.exports = {
    testPassword
};