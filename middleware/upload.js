const multer = require("multer");
const path = require("path");
const fs = require("fs");

const pastaUploads = path.join(__dirname, "..", "uploads");

// Garante que a pasta de uploads existe
if (!fs.existsSync(pastaUploads)) {
    fs.mkdirSync(pastaUploads, { recursive: true });
}

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, pastaUploads);
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

module.exports = multer({ storage });
