require("dotenv").config();
const PORT = process.env.PORT || 4000;

const express = require("express");

const userRoutes = require("./routes/user-route.js");
const bookRoutes = require("./routes/book-route.js");
const dropdownRoutes = require("./routes/dropdown-route.js");
const borrowRoutes = require("./routes/borrow-routes.js");
const dashboardRoutes = require("./routes/dashboard-route.js");
const middlewareLogRequest = require("./middleware/logs.js");
const upload = require("./middleware/multer.js");
const cors = require("cors");


const app = express();

app.use(cors());

app.use(middlewareLogRequest);
app.use(express.json());
app.use('/assets', express.static('public/images'));


app.use(express.urlencoded({ extended: true }));

app.use('/user', userRoutes); 
app.use('/dashboard', dashboardRoutes); 
app.use('/book', bookRoutes);
app.use('/dropdown', dropdownRoutes);
app.use('/borrow', borrowRoutes);

app.use('/upload', upload.single('image'), (req, res) => {
  res.json({
    message: "Upload route"
  })
});


app.use((err, req, res, next) => {

  console.error(err);

  res.status(500).json({
    success: false,
    message: "Something went wrong!",
    error: err.message
  });

});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});