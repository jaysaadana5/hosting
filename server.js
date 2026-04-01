const express = require("express");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());

// Storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

const upload = multer({ storage });

// Serve uploaded files publicly
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Upload route
app.post("/upload", upload.single("image"), (req, res) => {
  const fileUrl = `http://localhost:3000/uploads/${req.file.filename}`;

  res.json({
    success: true,
    url: fileUrl,
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
