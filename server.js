const app = require("./app");
const mongoDB = require("./config/db");
const dotenv = require("dotenv");

dotenv.config();

mongoDB();

app.get("/test", (req, res) => {
  res.send("Server is working");
});
const PORT = 8080;

app.listen(PORT, () => {
  console.log("Server is running on port", PORT);
});
