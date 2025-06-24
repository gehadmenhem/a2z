const express = require("express");
const cors = require("cors");
const http = require("http");
const {
  app: { PORT },
} = require("./config");
const bodyParser = require("body-parser");
const app = express();
const webServiceRouter = require("./routes/webServices");
app.use(bodyParser.json({ limit: "50mb", extended: true }));
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
const corsOptions = {
  origin: [
    "http://192.168.1.119:3000",
    "http://localhost:3000",
    "http://localhost:8080",
  ],
  credential: true,
  authenticate: true,
  authorization: true,
  optionsSuccessStatus: 200,
};
app.use(cors(corsOptions));
app.use((req, res, next) => {
  next();
});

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
setInterval(() => {
  
  console.log('Memory Usage:', getMemoryUsage());
}, 2000)

httpServer.listen(PORT, () => {
  console.log("http server is running on port: ", PORT);
  console.log("http server is running on process: ", process.pid);
});
