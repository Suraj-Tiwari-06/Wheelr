const mongoose = require("mongoose");
const express = require("express");
const fs = require("fs");
const multer = require("multer");
const Car = require("./models/car");
const User = require("./models/user");
const Enquiry = require("./models/enquiry");

const storage = multer.diskStorage({
destination: function(req, file, cb){
cb(null, "public/uploads/");
},
filename: function(req, file, cb){
cb(null, Date.now() + "-" + file.originalname);
}
});

const upload = multer({ storage: storage });


mongoose.connect("mongodb://127.0.0.1:27017/wheelr")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const app = express();
app.use(express.json());
const PORT = 3000;
app.use(express.static("public"));

app.get("/", (req,res)=>{
res.sendFile(__dirname + "/public/landing.html");
});

// Home route
// app.get("/", (req, res) => {
//     res.send("🚗 AutoHub Server Running");
// });

// Add car
app.post("/add-car", upload.single("image"), async (req, res) => {

const newCar = new Car({
name: req.body.name,
brand: req.body.brand,
price: req.body.price,
city: req.body.city,
fuel: req.body.fuel,
image: req.file.filename,
seller: req.body.seller,

vehicleNumber: req.body.vehicleNumber,
year: req.body.year,
kmsDriven: req.body.kmsDriven
});

await newCar.save();

res.send("Car added successfully");

});

// View cars
app.get("/cars", async (req, res) => {

  const cars = await Car.find();

  res.json(cars);

});
app.delete("/delete-car/:id", async (req, res) => {

    const id = req.params.id;

    await Car.findByIdAndDelete(id);

    res.send("Car deleted successfully");

});

app.post("/register", async (req, res) => {

const newUser = req.body;

const exists = await User.findOne({ username: newUser.username });

if(exists){
return res.send("User already exists");
}

const user = new User(newUser);

await user.save();

res.send("Registration successful");

});

app.post("/login", async (req, res) => {

const {username, password} = req.body;

const user = await User.findOne({ username, password });

if(!user){
return res.send({success:false});
}

res.send({
success:true,
role:user.role,
username:user.username
});

});

app.post("/contact-seller", async (req, res) => {

try {

const car = await Car.findById(req.body.carId);

const enquiry = new Enquiry({
carName: car.name,
vehicleNumber: car.vehicleNumber,
seller: car.seller,
buyer: req.body.buyer,
phone: req.body.phone,
message: req.body.message
});

await enquiry.save();

res.send("Message sent to seller");

} catch(err){
console.log(err);
res.send("Error sending enquiry");
}

});

app.get("/enquiries", async (req,res)=>{

const enquiries = await Enquiry.find();

res.json(enquiries);

});

app.put("/update-car/:id", async (req,res)=>{

const id = req.params.id;

await Car.findByIdAndUpdate(id, req.body);

res.send("Car updated successfully");

});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
}); 



