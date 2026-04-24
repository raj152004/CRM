// const express = require("express");
// const dotenv = require("dotenv");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const path = require("path");
// const http = require("http");
// const socketIo = require("socket.io");
// const Notification = require("./models/Notification")


// dotenv.config();

// const app = express();

// const server = http.createServer(app);
// const io = socketIo(server, {
//   cors: {
//     origin: "*",
//   },
// });


// app.use(cors());
// app.use(express.json());
// app.use("/uploads", express.static(path.join(__dirname, "uploads/tasks")));


// const connectedUsers = new Map();

// io.on("connection", (socket) => {
//   console.log("New client connected");

//   socket.on("register", (userId) => {
//     connectedUsers.set(userId, socket.id);
//   });

//   socket.on("send_notification", async ({ receiverId, message, type }) => {
//     console.log("🔔 Notification received to send:", receiverId, message);

//     try {
//       const Notification = require("./models/Notification");
//       const notification = await Notification.create({
//         userId: receiverId,
//         message,
//         type,
//       });

//       const receiverSocketId = connectedUsers.get(receiverId);
//       if (receiverSocketId) {
//         io.to(receiverSocketId).emit("new_notification", notification);
//         console.log(" Notification sent to:", receiverId);
//       } else {
//         console.log(" Receiver is offline:", receiverId);
//       }
//     } catch (err) {
//       console.error(" Error handling notification:", err.message);
//     }
//   });

//   socket.on("disconnect", () => {
//     for (let [key, value] of connectedUsers.entries()) {
//       if (value === socket.id) {
//         connectedUsers.delete(key);
//         break;
//       }
//     }
//     console.log("Client disconnected");
//   });
// });


// app.use((req, res, next) => {
//   req.io = io;
//   req.connectedUsers = connectedUsers;
//   next();
// });

// const authRoutes = require("./routes/authRoutes");
// const adminRoutes = require("./routes/adminRoutes");
// const taskRoutes = require("./routes/taskRoute");
// const employeeRoutes = require("./routes/employeeRoutes");
// const userRoutes = require("./routes/userRoutes");
// const attendanceRoutes = require("./routes/attendance");
// const profileRoutes = require("./routes/profile");
// const resetPassword = require("./routes/resetPassword");
// const excelRoutes = require("./routes/excelRoutes");
// const reportRoutes = require("./routes/reportRoutes");
// const leadRoutes = require('./routes/leadRoutes');
// const notificationRoutes = require("./routes/notificationRoutes");
// const listingRoutes = require("./routes/listingRoutes");
// const leaveRoutes = require("./routes/leaveRoutes");
// const documentRoutes =require("./routes/DocumentRoutes")
// const hrRoutes=require("./routes/hrRoutes")
// const projectRoutes=require("./routes/projectRoutes")




// app.use("/api/documents", documentRoutes);
// app.use("/api/auth", authRoutes);       
// app.use("/api/admin", adminRoutes);    
// app.use("/api/tasks", taskRoutes);
// app.use("/api/employees", employeeRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/attendance", attendanceRoutes);
// app.use("/api/profile", profileRoutes);
// app.use("/api/reset-password", resetPassword);
// // app.use("/api/excel", excelRoutes);
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.use("/api/report", reportRoutes);
// app.use('/api/lead', leadRoutes);
// app.use('/api/reports', reportRoutes);
// app.use("/api/notifications", notificationRoutes);
// app.use("/api/listings", listingRoutes);
// app.use("/api/leave",leaveRoutes);
// app.use("/api/hr",hrRoutes);
// app.use("/api/projects",projectRoutes)

// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
//   .then(() => console.log(" MongoDB connected"))
//   .catch((err) => console.error(" MongoDB connection error:", err));

// // Start server
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

const express = require("express");
const dotenv = require("dotenv");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const http = require("http");
const socketIo = require("socket.io");
const Notification = require("./models/Notification");
const cron = require("node-cron"); // ⬅️ Biometric ke liye add kiya
const syncBiometric = require("./utils/biometricSync"); // ⬅️ Biometric logic import

dotenv.config();

const app = express();

const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
  },
});

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads/tasks")));

const connectedUsers = new Map();

io.on("connection", (socket) => {
  console.log("New client connected");

  socket.on("register", (userId) => {
    connectedUsers.set(userId, socket.id);
  });

  socket.on("send_notification", async ({ receiverId, message, type }) => {
    console.log("🔔 Notification received to send:", receiverId, message);

    try {
      const Notification = require("./models/Notification");
      const notification = await Notification.create({
        userId: receiverId,
        message,
        type,
      });

      const receiverSocketId = connectedUsers.get(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("new_notification", notification);
        console.log(" Notification sent to:", receiverId);
      } else {
        console.log(" Receiver is offline:", receiverId);
      }
    } catch (err) {
      console.error(" Error handling notification:", err.message);
    }
  });

  socket.on("disconnect", () => {
    for (let [key, value] of connectedUsers.entries()) {
      if (value === socket.id) {
        connectedUsers.delete(key);
        break;
      }
    }
    console.log("Client disconnected");
  });
});

app.use((req, res, next) => {
  req.io = io;
  req.connectedUsers = connectedUsers;
  next();
});

// Routes
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const taskRoutes = require("./routes/taskRoute");
const employeeRoutes = require("./routes/employeeRoutes");
const userRoutes = require("./routes/userRoutes");
const attendanceRoutes = require("./routes/attendance");
const profileRoutes = require("./routes/profile");
const resetPassword = require("./routes/resetPassword");
const excelRoutes = require("./routes/excelRoutes");
const reportRoutes = require("./routes/reportRoutes");
const leadRoutes = require('./routes/leadRoutes');
const notificationRoutes = require("./routes/notificationRoutes");
const listingRoutes = require("./routes/listingRoutes");
const leaveRoutes = require("./routes/leaveRoutes");
const documentRoutes = require("./routes/DocumentRoutes");
const hrRoutes = require("./routes/hrRoutes");
const projectRoutes = require("./routes/projectRoutes");

app.use("/api/documents", documentRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/users", userRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/reset-password", resetPassword);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/report", reportRoutes);
app.use('/api/lead', leadRoutes);
app.use('/api/reports', reportRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/leave", leaveRoutes);
app.use("/api/hr", hrRoutes);
app.use("/api/projects", projectRoutes);

// --- BIOMETRIC AUTO-SYNC SETUP ---
// Ye har 10 minute mein automatic machine se data khichega
cron.schedule("*/10 * * * *", () => {
  console.log("⏰ Running Biometric Auto-Sync...");
  syncBiometric();
});
// ---------------------------------

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log(" MongoDB connected");
    // Server start hote hi ek baar biometric check karne ke liye (Optional)
    // syncBiometric(); 
  })
  .catch((err) => console.error(" MongoDB connection error:", err));

// Start server
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});