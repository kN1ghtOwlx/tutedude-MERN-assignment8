import express, { json } from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDb } from "./src/config/db.js";
import todoRoutes from "./src/routes/todoRoutes.js"

dotenv.config();

const app = express();

const PORT = 3000

app.use(cors());
app.use(json());

app.get("/", (req, res) => {
    res.send("Api runnig successfully")
})

app.use("/api", todoRoutes);

connectDb().then(() =>{
    app.listen(PORT, () => {
        console.log("Server running on port: ", PORT)
    })
})
