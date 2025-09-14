const multer = require('multer');
const { all } = require('../routes/authRoutes');

const storage = multer.diskStorage({
    destination : (req,file,cb) => {
        cb(null,'uploads/');
    },
    filename : (req,file,cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const fileFilter = (req,file,cb) => {
    const allowedTypes = ['image/jpeg','image/png','image/jpg'];
    if(allowedTypes.includes(file.mimetype)) {
        cb(null,true);
    }
    else{
        cb(new Error("other types not allowed"),false);
    }
};

const upload = multer({storage , fileFilter});

module.exports = upload;