const nodemailer = require('nodemailer')
require('dotenv').config()
let sendEmail=async(email,username)=>{

// s1- Create a Transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, 
  auth: {
    user: 'process.env.GMAILUSER',
    pass:  'process.env.GMAILPASS',
  },
});

//s2 - Compose a Email
  let messageformat ={
    from: "process.env.GMAILUSER", // sender address
    to: email, // list of recipients
    subject: "Account Creation", // subject line
    text: `Hello ${username}, your account created successfully`, // plain text body
    html: `<p>Hello <strong>${username}</strong>, welcome to our platform!</p>`, // HTML body
  };

//s3 - Send the email 
    await transporter.sendMail(messageformat)
    console.log("email sent successfully")
}
module.exports =sendEmail;
