// import moment from 'moment'  // <= bu modul js,  // common js const moment = require('moment')
import dns from "node:dns";

dns.setServers(["8.8.8.8", "1.1.1.1"]);
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import app from "./app";

mongoose
  .connect(process.env.MONGO_URL as string, {})
  .then((data) => {
    console.log("MongoDB conncetion succeed");
    const PORT = process.env.PORT ?? 4000;
    app.listen(PORT, function () {
      console.info(
        `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`,
      );
      console.info(`Admin project on http://localhost:${PORT}/admin \n`);
    });
  })
  .catch((err) => console.log("Error on connection MongoDB", err));
