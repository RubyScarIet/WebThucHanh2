const express = require("express");
const path = require("path");
const app = express();
const cors = require("cors");
const dbConnect = require("./db/dbConnect");
const UserRouter = require("./routes/UserRouter");
const PhotoRouter = require("./routes/PhotoRouter");

dbConnect();

app.use(cors());
app.use(express.json());

// API routes theo yêu cầu Lab 2:
// GET /user/list           → UserRouter
// GET /user/:id            → UserRouter
// GET /photosOfUser/:id    → PhotoRouter
app.use("/user", UserRouter);
app.use("/", PhotoRouter);

// Serve React frontend build (cho CodeSandbox và production)
const clientBuildPath = path.join(__dirname, "client", "build");
app.use(express.static(clientBuildPath));

// Mọi route không phải API → trả về React app
app.get("*", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"));
});

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
