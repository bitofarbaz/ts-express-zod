// load .env
require("dotenv").config();

import cors from "cors";
import express from "express";
import usersRouter from "./routes/example/users.routes"; // example router

const PORT = process.env.PORT || 3000;

const app = express();

// register middlewares
app.use(express.json());
app.use(cors());

// register routes
app.use("/users", usersRouter); // example router

app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
