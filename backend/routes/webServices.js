const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const router = express.Router();
const multer =require("multer")
const { registerInventory, getUser } = require("../db/dbOperations");
const {storeImagebase64}=require("../controller/storeImages/storeImage")
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use("/", router);
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });
router.use((req, res, next) => {
  next();
});
router.route("/").get((req, res) => {
  res.send("server is up and running cannot Get");
});

router.route("/register").post(upload.array("files", 10), async (req, res) => {
  try {
    console.log("Body:", req.body); // text fields
    console.log("Files:", req.files); // image files
    const {
      make,
      mileage,
      engine,
      transmission,
      model,
      year,
      vin_number,
      modified_by,
      created_by,
    } = req.body;

    if (
      !make ||
      !mileage ||
      !engine ||
      !transmission ||
      !model ||
      !year ||
      !vin_number
    ) {
      throw new Error(
        "validation error: all fields are required"
      );
    }
    const carData=req?.body
    if(!req.files || req.files.length===0 ){
      throw new Error("image is empty")
    }
    const base64Images = req.files.map(file => file.buffer.toString('base64'));

   
    const result = await registerInventory(carData,base64Images);

    res.status(200).json(result);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: error?.message || error });
  }
});

router.route("/register").get(async (req, res) => {
  try {
    const result = await getUser();
    res.status(200).json(result);
  } catch (error) {
    console.log(error);
    res.status(400).send(error);
  }
});

module.exports = router;
