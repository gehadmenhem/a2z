const express = require("express");
const cors = require("cors");
const http = require("http");
const {
  app: { PORT },
} = require("./config");
const bodyParser = require("body-parser");
const app = express();
const cookieParser = require('cookie-parser');
const webServiceRouter = require("./routes/webServices");
const authRoutes = require("./routes/authServices");
app.use(bodyParser.json({ limit: "50mb", extended: true }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
const corsOptions = {
  origin: [
    "http://192.168.1.119:3000",
    "http://localhost:3000",
    "http://localhost:8080",
    "http://192.168.1.71:3000",
    "http://192.168.1.65:3000",
    "https://a2z-1-j255.onrender.com"
   
  ],
   credentials: true, // ✅ correct spelling
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));
app.use((req, res, next) => {
  next();
});
app.use(express.json())
app.use(cookieParser())

app.set("etag", false);

process.on("uncaughtException", (err, origin) => {
  console.log(err);
  process.exit(0);
});

process.on("SIGTERM", (err, origin) => {
  console.log(err);
  process.exit(0);
});
process.on("SIGINT", (err, origin) => {
  console.log(err);
  process.exit(0);
});
app.use("/auth", authRoutes);
app.use("/", webServiceRouter);
const httpServer = http.createServer(app);
function getMemoryUsage() {
  const memoryUsage = process.memoryUsage();

  const toMB = (bytes) => (bytes / 1024 / 1024).toFixed(2); // Convert bytes to MB

  return {
    rss: `${toMB(memoryUsage.rss)} MB`,
    heapTotal: `${toMB(memoryUsage.heapTotal)} MB`,
    heapUsed: `${toMB(memoryUsage.heapUsed)} MB`,
    external: `${toMB(memoryUsage.external)} MB`,
    arrayBuffers: `${toMB(memoryUsage.arrayBuffers)} MB`
  };
}
// setInterval(() => {
  
//   console.log('Memory Usage:', getMemoryUsage());
// }, 2000)

httpServer.listen(PORT, () => {
  console.log("HTTP server is running on port: ", PORT);
  console.log("HTTP server is running on process: ", process.pid);
});
