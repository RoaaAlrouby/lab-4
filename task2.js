import express from "express";
// modules --> node 
import path from "path";
import { fileURLToPath } from "url";

// create server 
const app = express();  // create server 
app.use(express.json());


app.get("/file", (req, res) => {
    let filePath = fileURLToPath(import.meta.url);
    console.log(filePath);
    let dirName = path.dirname(filePath);
    console.log(dirName);
    res.sendFile(path.join(dirName ,"index.html"))
})
