import express from 'express';
import cors from 'cors';
import {MongoClient} from 'mongodb';

const app = express();
app.use(cors());  //Enable Cross Origin
app.use(express.json()); //Enable JSON for transactions

const url = "mongodb+srv://kpn5848:Pwd100619@cluster0.ecszaax.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const dbName = "erp";
const client = new MongoClient(url); //Object for MongoDB

const PORT = 5000;
app.listen(PORT, ()=>{
    console.log(`Server running on http://localhost:${PORT}`);
});

//Testing Service
app.get("/", async (req, res)=>{
    res.status(200).json("Hello World from Express JS");
});

//SIGN UP OPERATION
app.post("/signup", async (req, res)=>{
    try
    {
        await client.connect(); //Establish connection with MongoDB
        const db = client.db(dbName); //Connecting wit the DB

        const user = await db.collection("users").findOne({email: req.body.email});
        if(user)
            return res.status(200).json("Email ID already exist");

        await db.collection("users").insertOne(req.body); //INSERT

        res.status(200).json("Registered Successfully");
    }catch(err)
    {
        console.log(err);
    }finally
    {
        await client.close(); // Close the Connection
    }
});

//LOGIN OPERATION
app.post("/login", async (req, res)=>{
    try
    {
        await client.connect(); //Establish connection with MongoDB
        const db = client.db(dbName); //Connecting wit the DB

        const user = await db.collection("users").findOne({email: req.body.email, password: req.body.password});
        if(!user)
            return res.status(200).json("301::Invalid Credentials!");

        res.status(200).json("300::Login Success");
    }catch(err)
    {
        console.log(err);
    }finally
    {
        await client.close(); // Close the Connection
    }
});

//MOCK WEATHER API ENDPOINT
app.get("/weather", (req, res) => {
    const city = req.query.q;
    if (!city) {
        return res.status(400).json({ error: "City parameter is required" });
    }

    // Mock data for demonstration
    const mockData = {
        "New York": {
            main: { temp: 22, humidity: 65 },
            weather: [{ main: "Clear" }],
            name: "New York",
            sys: { country: "US" }
        },
        "London": {
            main: { temp: 18, humidity: 70 },
            weather: [{ main: "Cloudy" }],
            name: "London",
            sys: { country: "GB" }
        },
        "Tokyo": {
            main: { temp: 25, humidity: 60 },
            weather: [{ main: "Rainy" }],
            name: "Tokyo",
            sys: { country: "JP" }
        },
        "Paris": {
            main: { temp: 20, humidity: 55 },
            weather: [{ main: "Sunny" }],
            name: "Paris",
            sys: { country: "FR" }
        }
    };

    const data = mockData[city];
    if (!data) {
        return res.status(404).json({ error: "City not found" });
    }

    res.status(200).json(data);
});
