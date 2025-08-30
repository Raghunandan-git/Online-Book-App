import bookRoutes from "./Routes/bookRoutes.js";
import authRoutes from "./Routes/authRoutes.js";
import reviewRoutes from "./Routes/reviewroutes.js";
import express from "express";
import dotenv from 'dotenv';
const app = express();

dotenv.config();

app.use(express.json());
app.use((err, req, res, next) => {
        console.error(err.stack);
        res.status(500).json({ message: "Something went wrong!" });
});

app.use('/api/books',bookRoutes);
app.use('/api/auth',authRoutes);
app.use('/api/review',reviewRoutes);
app.get('/',(req,res)=>{
    res.send('Server is running!');
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server is running on Port: http://localhost:${PORT}`));






























// import express from "express";
// import dbConnection from "./Config/DB_Connection.js";
// import dotenv from "dotenv";
// import cors from "cors";
// import users from "./routes/users.js";

// dotenv.config();

// const app=express();

// app.use(express.json());

// app.use(cors({ origin: "http://localhost:3000", credentials: true })); 

// dbConnection();

// app.use('/users',users);

// app.get('/',(req,res)=>{
//     res.send("Travel_Nook Server is running...")
// });

// app.use((err, req, res, next) => {
//     console.error(err.stack);
//     res.status(500).json({ message: "Something went wrong!" });
//   });

// const PORT=5000;
// app.listen(PORT,()=>console.log(`Server running in port http://localhost:${PORT}`));
