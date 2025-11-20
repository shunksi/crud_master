import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import clientRouter from "./routes/clientsRoutes.js";
dotenv.config();
const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());
app.use('/clients', clientRouter);
app.listen(PORT, () => {
    console.log("okay you done it right shank");
});
//# sourceMappingURL=index.js.map