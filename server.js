const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from public directory
app.use(express.static('public'));

// Booking API
app.post("/book", async (req, res) => {

    const {name, email, destination, price} = req.body;

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: "yourgmail@gmail.com",
            pass: "yourapppassword"
        }
    });

    const mailOptions = {
        from: "yourgmail@gmail.com",
        to: "yourgmail@gmail.com",
        subject: "New Travel Booking",
        text: `
        New Booking Received
        
        Name: ${name}
        Email: ${email}
        Destination: ${destination}
        Price: ${price}
        `
    };

    try{
        await transporter.sendMail(mailOptions);
        res.send({message:"Booking Successful"});
    }
    catch(error){
        res.send({message:"Error sending email"});
    }

}); 

app.listen(3000, '0.0.0.0', ()=>{
    console.log("Server running on port 3000");
});