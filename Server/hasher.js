const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

dotenv.config();

const SECRET_KEY = process.env.PASSWORD_SECRET;

async function hashPassword(password) {
    return await bcrypt.hash(
        password + SECRET_KEY,
        10
    );
}

async function verifyPassword(password, hash) {
    return await bcrypt.compare(
        password + SECRET_KEY,
        hash
    );
}

module.exports = {
    hashPassword,
    verifyPassword
};