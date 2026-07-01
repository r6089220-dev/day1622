const express = require("express")
const mongoose = require("mongoose")
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("DB Connected Successfully"))
.catch((err)=>{console.log("Unable to connect DB ",err)});

app.use("/api/auth",authRoutes);
app.use("/api/post",postRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT,()=>{
    console.log("Server Started at "+PORT);
})