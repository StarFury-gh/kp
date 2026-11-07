import express from "express";

const APP_PORT = 8000;

const app = express();

app.listen(APP_PORT, () => {
  console.log(`Server started: :${APP_PORT}`);
});
