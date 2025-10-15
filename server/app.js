import express from 'express'
import cors from 'cors'
import userRoutes from "./Routes/userRoutes.js"
import ProductRouter from './Routes/productRoutes.js'
// Create Express server
const app = express();

// Using Middleware
app.use(cors());
app.use(express.json());
app.use('/api/v1',userRoutes);
app.use('/api/v1/Products', ProductRouter); 

// Dummy request
app.get("/", (req, res, next)=>{
  res.send("Server Started")
})

export default app;