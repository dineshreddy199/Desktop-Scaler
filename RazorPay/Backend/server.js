import app from './app.js'
import dotenv from 'dotenv'
 dotenv.config({path:'Backend/config/config.env'})

app.listen(process.env.PORT,(req,res)=>{
    console.log(`Server Started on http://localhost:${process.env.PORT}`);
    
})