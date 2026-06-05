// const express = require("express");
import express from "express";
// 4.4 import the movieRoute
import movieRoute from "./routes/movieRoute.js";

const app = express();

// 4.5 use the movieRoute
app.use("/movies", movieRoute);

const PORT = 5000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, () => {
  console.log(`Example app listening at http://localhost:${PORT}`);
});
