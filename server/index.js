import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();    

const app = express();
app.use(cors());
app.use(express.json());


const PORT = process.env.PORT  

const connectDB = async () => {
    const conn=await mongoose.connect(process.env.MONGO_URI,{
       
        
    }); 
    if (conn)  {
        console.log("MongoDB connected successfully");
    }
    else {
        console.log("MongoDB connection failed");   }
};

app.get('/',(req,res)=>{
    res.send('API is running...');
});

app.get('/about',(req,res)=>{
    res.send('This is the about page');
}); 


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});     