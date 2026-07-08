const multer = require('multer');
const path = require('path');
const crypto = require("crypto");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/images');
    },

    filename: (req, file, cb) => {
        const timestamp = new Date().getTime();
        console.log(file);
        const originalName = file.originalname;
        const extension = path.extname(file.originalname);


        cb(
    null,
    `${Date.now()}-${crypto.randomUUID()}${path.extname(file.originalname)}`
);
    }
})

const upload = multer({
    storage,
    limits: {
        fileSize: 3 * 1024 * 1024
    },
    fileFilter(req, file, cb) {

        const allowed = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowed.includes(file.mimetype)) {
            return cb(new Error("Only image files are allowed."));
        }

        cb(null, true);
    }
});

module.exports = upload;