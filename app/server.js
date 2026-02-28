const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Express App Deployed with Terraform + Ansible + Nginx 🚀");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});