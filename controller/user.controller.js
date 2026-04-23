const studentModel = require('../model/usermodel')
const nodemailer = require('nodemailer')
const dotenv = require('dotenv')
dotenv.config()

const pass = process.env.pass
const user = process.env.user
const getSignUp = ((req, res) => {
res.render('signup')
})
const postSignUp = ((req, res) => {
       const {email} = req.body
        console.log(req.body);
     let form = studentModel(req.body)
    
    form.save().then(() => {
        console.log('data save successfully');
  


      console.log('somebody try to send a mail');
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: user,
            pass: pass
        }
    })

    let mailoptions = {
        from : user,
        to : email,
        subject: 'Testing Nodemailer',
        text: 'The body of the message',
       html: `
<div style="background-color: #000000; margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #ffffff;">
    <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #000000;">
        <tr>
            <td align="left" style="padding: 20px 40px;">
                <h1 style="color: #E50914; font-size: 32px; margin: 0; text-transform: uppercase; letter-spacing: 2px;">NETFLIX</h1>
            </td>
        </tr>
        
        <tr>
            <td align="center">
                <img src="https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bca1-07e3f8eb14b8/web/NG-en-20220502-popsignuptwoweeks-perspective_alpha_website_large.jpg" alt="Welcome" width="100%" style="display: block; border: none; opacity: 0.8;">
            </td>
        </tr>

        <tr>
            <td style="padding: 40px; text-align: left;">
                <h2 style="font-size: 24px; font-weight: bold; margin-bottom: 20px;">Welcome to the family.</h2>
                <p style="font-size: 16px; line-height: 24px; color: #cccccc; margin-bottom: 30px;">
                    Thanks for joining! We're excited to have you. You're now ready to watch thousands of movies and TV shows anytime, anywhere.
                </p>
                
                <table border="0" cellpadding="0" cellspacing="0">
                    <tr>
                        <td align="center" bgcolor="#E50914" style="border-radius: 4px;">
                            <a href="https://yourwebsite.com/login" target="_blank" style="padding: 15px 30px; font-size: 16px; font-family: Helvetica, Arial, sans-serif; color: #ffffff; text-decoration: none; font-weight: bold; display: inline-block;">
                                FINISH SETTING UP
                            </a>
                        </td>
                    </tr>
                </table>

                <p style="font-size: 14px; color: #8c8c8c; margin-top: 40px;">
                    Questions? Visit our Help Center or contact us now.
                </p>
            </td>
        </tr>

        <tr>
            <td style="padding: 20px 40px; background-color: #000000; border-top: 2px solid #333333;">
                <p style="font-size: 12px; color: #8c8c8c; text-align: center;">
                    This is an automated message. Please do not reply to this email.<br>
                    © 2026 Your Brand Name, Inc.
                </p>
            </td>
        </tr>
    </table>
</div>
`
    }

    transporter.sendMail(mailoptions)
    .then((info) => {
        console.log(info);
        console.log('mail sent sucessfully');
        
        res.redirect('dashboard')
        
    })
    .catch((err) => {
        console.log(err);
        console.log('mail not sent sucessfully');
    })
        
    })  .catch((err) => {
    console.error('error saving datat' , err);
    res.send('error saving  ')
    
    })
})

const getDashBoard = ((req, res) => {
 studentModel.find().then((students) => {
        console.log(students);
        res.render('dashboard', {students})
        
    }).catch((err) => {
console.error('error fetching from the database' , err);

    })
}) 
const deleteStudent = ((req, res) => {
    let id = req.body.id
        console.log(id);
        
        studentModel.findByIdAndDelete(id).then((id) => {
    console.log(id);
        }).then(() => {
    console.log(`sucessfuly deleted ${id} account`);
    res.redirect('/student/dashboard')
        })
        .catch((err)=> {
    console.error(err);
    
        })
})
const editStudent = ((req, res) => {
    let studentId = req.body.id;
    console.log(studentId);
    
    // We pass req.body directly because it contains the updated fields
   studentModel.findByIdAndUpdate(studentId, { $set: req.body })
        .then(() => {
            res.redirect('/student/dashboard');
        })
        .catch(err => console.log(err));
})
const sendMail = ((req, res) => {
  
})
module.exports = {getSignUp, postSignUp, getDashBoard, deleteStudent, editStudent, sendMail}