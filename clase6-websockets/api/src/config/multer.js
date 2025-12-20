const multer = require('multer');
const path = require('path');

//Config de almacenamiento de MULTER

const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null, path.join(__dirname, '../../uploads'));
    },
    filename: (req, file, cb) =>{
        const timestamp = Date.now();
        const ext = path.extname(file.originalname);
        cb(null, `${file.fieldname}-${timestamp}${ext}`);
    }
})

const upload = multer({storage: storage});

module.exports = upload;
