const nodemailer = require('nodemailer');
const {emaiSender} = require ("../config")

async function EmailSender(body,receiver) {
  try {
 const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: emaiSender.senderEmail,           // your Gmail address
    pass: emaiSender.password  // NOT your Gmail password
  }
});

const mailOptions = {
  from: emaiSender.senderEmail,
  to: receiver,
  subject: 'a2z email sender',
  html: body
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.error('Error sending email:', error);
  }
  console.log('Email sent:', info.response);
  return "Email has been sent Successfuly"
});
    } catch (error) {
        throw new Error(error)
    
 }
}


module.exports={EmailSender}
