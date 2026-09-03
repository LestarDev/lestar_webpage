import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';
import dotenv from 'dotenv';
import { jwtVerify, SignJWT } from 'jose';


dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const emailRegex = 

/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/


function isEmailValid(email: string) {
    // Check if the email is defined and not too long
    if (!email || email.length > 254) return false;

    // Use a single regex check for the standard email parts
    if (!emailRegex.test(email)) return false;

    // Split once and perform length checks on the parts
    const parts = email.split("@");
    if (parts[0].length > 64) return false;

    // Perform length checks on domain parts
    const domainParts = parts[1].split(".");
    if (domainParts.some(part => part.length > 63)) return false;

    // If all checks pass, the email is valid
    return true;
}

const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: process.env.DB_PASSWORD || '', 
  database: 'myshibarilife'
};

app.post("/api/form", async(req,res)=>{
  const {name_surname, email, text} = req.body;
  if(!email || !name_surname || !text) return res.status(403).json({error: "Invalid form"});
  if(!isEmailValid(email)) return res.status(400).json({error: "Email not valid"});

  res.status(200).json("Wyslano pomyslnie");

})

const verify_token = async (req: any, res: any) => {
const token = req.headers['authorization']?.split(' ')[1];
  if(!token) {
    res.status(401).json({error: "Invalid token"});
    return false;
  }
  try{
    await jwtVerify(token, new TextEncoder().encode(process.env.SECRET));
    return true;
  }catch(e){
    res.status(401).json({error: "Invalid token"});
    return false;
  }
}

app.get('/api/verify_token', async(req,res)=>{
  const isValid = await verify_token(req,res);
  // console.log("test", req);
  if(isValid){
    res.status(200).json("Zalogowano Pomyślnie")
  }
})

app.listen(port, () => {
  console.log(`Serwer działa na http://localhost:${port}`);
});