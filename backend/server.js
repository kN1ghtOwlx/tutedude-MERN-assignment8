import express, { json } from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

const PORT = 3000

app.use(cors());
app.use(json());

app.get("/", (req, res) => {
    res.send("Api runnig successfully")
})

app.listen(PORT, () => {
    console.log("Server running on port: ", PORT)
})
