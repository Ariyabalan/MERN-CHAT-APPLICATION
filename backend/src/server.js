import express from "express";
import cors from "cors";
import http from "http";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import connectDB from "./Database/db.js";
import messageRouter from "./routes/messageRoutes.js";
import userRouter from "./routes/userRoutes.js";
import {Server} from "socket.io";
dotenv.config();

//create Express app and HTTP SERVER
const app = express();
const server = http.createServer(app)


//Initilize socket.io server
export const io = new Server(server, {
  cors: {origin: "*"}
});


//store online users
export const userSocketMap = {}; // {userId : socketId}


//Socket.io connection handler
io.on("connection", (socket)=>{
  const userId = socket.handshake.query.userId;
  console.log("User connected", userId);

  if(userId) userSocketMap[userId] = socket.id;

  //emit online users to all connected client
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("Disconnect", ()=>{
    console.log("User disconnected", userId);
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap))
  })
})


//middleware
app.use(express.json({limit: "4mb"}));
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",  
    credentials: true,
  })
);
app.use(express.urlencoded({ limit: "10mb", extended: true }));


//API ENDPOINTS
app.get("/", (req, res) => res.status(201).send("API is Working Correctly!"));
app.use("/api/auth", userRouter)
app.use("/api/messages", messageRouter)

//DATABASE
connectDB();

const PORT = process.env.PORT || 5001
server.listen(PORT, () => 
  console.log(`Server running at http://localhost:${PORT}`)
);

