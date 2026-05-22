import express from "express";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Привет! Твой бэкенд на JS работает!");
});

app.listen(PORT, () => {
  console.log("==================================");
  console.log("СЕРВЕР ЗАПУЩЕН!");
  console.log("==================================");
});
