import express from "express";
import userRoutes from "./routes/userRoutes.js";
import postRoutes from "./routes/postRouter.js";
import commentRoutes from "./routes/commentRouter.js";

const app = express();
app.use(express.json());

app.use(userRoutes);
app.use(postRoutes);
app.use(commentRoutes);

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});