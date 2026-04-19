const express = require("express");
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

app.get("/", (request, response) => {
  response.send({ message: "Hello from photo-sharing app API!" });
});

app.listen(8081, () => {
  console.log("server listening on port 8081");
});
