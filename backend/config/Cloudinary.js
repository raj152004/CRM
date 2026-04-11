const cloudinary = require("cloudinary").v2;

// Using CLOUDINARY_URL from .env
cloudinary.config({
  secure: true,
});

module.exports = cloudinary;