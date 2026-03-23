import express from "express"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.route.js"
import {connectDB} from "./lib/db.js"
import cookieParser from "cookie-parser"
import messageRoutes from "./routes/message.route.js"
import cors from 'cors'
dotenv.config()
const PORT = process.env.PORT
import {app,server} from './lib/socket.js'

// const app = express();


app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true, // allow the cookies to be sent
    })
);

app.use(express.json({ limit: "50mb" }))
app.use(express.urlencoded({ limit: "50mb", extended: true }))
app.use(cookieParser())

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);


server.listen(PORT, () => {
    console.log("server is runnig on port:"+PORT);
    connectDB();
})