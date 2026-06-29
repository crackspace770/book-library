const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/images');
    },

    filename: (req, file, cb) => {
        const timestamp = new Date().getTime();
        console.log(file);
        const originalName = file.originalname;
        const extension = path.extname(file.originalname);


        cb(null, `${timestamp}-${originalName}${extension}`);
    }
})

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 1024 * 1024 * 3 // 3MB
    }
});

module.exports = upload;