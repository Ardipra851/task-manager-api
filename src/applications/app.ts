import express from "express";
import { errorMiddleware } from "../middlewares/error.middleware";
import publicApi from "../routers/public.router";
import api from "../routers/auth.router";

const app = express();
app.use(express.json());

app.use("/api", publicApi);
app.use("/api", api);

app.use(errorMiddleware);

export default app;
