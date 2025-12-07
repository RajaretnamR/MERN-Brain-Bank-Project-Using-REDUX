import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";


//Routes ah inga call pannnum : final Ah :
import thoughtRoutes from "./routes/thoughtRoutes.js"

//Dotenv ah Call panure ipa :
dotenv.config();

//Connect to MongoDB :
connectDB();



// Express ah call panure :
const app = express();

// Middleware :
// Indha rendu rmba important epavum ellathukum :
app.use(cors());
app.use(express.json());


// Route ah use panna soli call pannum namma .
app.use("/api/thoughts", thoughtRoutes);


//Test Route :
app.get("/" , (req, res) => {
    res.json({
        message:"Brain Bank API",
        status:"sucess"
    });
});

// PORT ah set pannanum da :
const PORT = process.env.PORT || 4000 ;

// Ipa APP ah listen pannanum :
app.listen(PORT, () => {
    console.log(`Server is Started in ${PORT}`)
})

