import * as dotenv from "dotenv";
import express from "express";

dotenv.config();

const bootstrap = async () => {
  const app = express();

  app.get("/", (_req, res) => {
    res.status(200).send("Hello world!");
  });

  // порт приложения
  const PORT = process.env.PORT || "";

  if (process.env.VERCEL !== "1") {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  }

  return app;
};

bootstrap();
