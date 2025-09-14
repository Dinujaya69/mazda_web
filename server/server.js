const express = require("express")
const nodemailer = require("nodemailer")
const bodyParser = require("body-parser")
const cors = require("cors")
const multer = require("multer")
const path = require("path")
const fs = require("fs")
const { EMAIL_USER, EMAIL_PASS } = require("./config")

const app = express()
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// Configure multer for file uploads (CV)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = 'uploads/cvs'
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true })
    }
    cb(null, uploadDir)
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, 'CV-' + uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = ['.pdf', '.doc', '.docx']
    const fileExtension = path.extname(file.originalname).toLowerCase()
    if (allowedTypes.includes(fileExtension)) {
      cb(null, true)
    } else {
      cb(new Error('Only PDF, DOC, and DOCX files are allowed'))
    }
  }
})

// Recipient mapping
const recipients = {
  general: "kavindudinujaya3@gmail.com",
  sales_manager: "kavindudinujaya3@gmail.com",
  spare_parts_manager: "kavindudinujaya3@gmail.com",
}

// Job Application Endpoint
app.post("/submitJobApplication", upload.single('cv'), async (req, res) => {
  try {
    const { name, email, position, coverLetter } = req.body
    const cvFile = req.file

    // Validation
    if (!name || !email || !position) {
      return res.status(400).json({ 
        status: "error", 
        message: "Missing required fields: name, email, or position" 
      })
    }

    if (!cvFile) {
      return res.status(400).json({ 
        status: "error", 
        message: "CV file is required" 
      })
    }

    // Configure Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    })

    // Email to applicant (confirmation)
    const applicantMailOptions = {
      from: `"Mazda Careers" <${EMAIL_USER}>`,
      to: email,
      subject: "🎯 Application Received - Mazda Careers",
      html: generateApplicantConfirmationEmail({ name, position }),
    }

    // Email to company (application details with CV attachment)
    const companyMailOptions = {
      from: `"Mazda Careers System" <${EMAIL_USER}>`,
      to: "kavindudinujaya3@gmail.com", // Your HR email
      subject: `📋 New Job Application - ${position}`,
      html: generateCompanyApplicationEmail({
        name,
        email,
        position,
        coverLetter,
        fileName: cvFile.originalname,
        fileSize: (cvFile.size / 1024).toFixed(2) // KB
      }),
      attachments: [
        {
          filename: cvFile.originalname,
          path: cvFile.path,
        }
      ]
    }

    // Send both emails
    await Promise.all([
      transporter.sendMail(applicantMailOptions),
      transporter.sendMail(companyMailOptions)
    ])

    console.log(`Job application received for ${position} from ${name}`)
    res.json({ 
      status: "success", 
      message: "Your application has been submitted successfully! We'll be in touch soon." 
    })

    // Optional: Delete the file after sending 
     setTimeout(() => {
       fs.unlink(cvFile.path, (err) => {
         if (err) console.error('Error deleting CV file:', err)
       })
     }, 60000) 

  } catch (err) {
    console.error("Job application error:", err)
    
    // Clean up uploaded file on error
    if (req.file) {
      fs.unlink(req.file.path, (unlinkErr) => {
        if (unlinkErr) console.error('Error deleting file on error:', unlinkErr)
      })
    }
    
    res.status(500).json({ 
      status: "error", 
      message: "Failed to submit application. Please try again." 
    })
  }
})

function generateApplicantConfirmationEmail({ name, position }) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Application Received</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #f8f9fa;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #e40000 0%, #b30000 100%); padding: 30px 40px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;">
            Mazda Careers
          </h1>
          <p style="color: #ffffff; margin: 8px 0 0 0; font-size: 16px; opacity: 0.9;">
            Application Received Successfully
          </p>
        </div>

        <!-- Main Content -->
        <div style="padding: 40px;">
          <h2 style="color: #0a0a0a; margin: 0 0 20px 0; font-size: 24px; font-weight: 700;">
            Thank you, ${name}!
          </h2>
          
          <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 30px 0;">
            We have successfully received your application for the <strong>${position}</strong> position. Our HR team will review your application and contact you within the next few business days.
          </p>

          <!-- Application Details Card -->
          <div style="background-color: #f8f9fa; border-left: 4px solid #e40000; padding: 25px; margin: 30px 0; border-radius: 8px;">
            <h3 style="color: #e40000; margin: 0 0 20px 0; font-size: 18px; font-weight: 700; text-transform: uppercase;">
              Application Summary
            </h3>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600; width: 140px;">Position:</td>
                <td style="padding: 8px 0; color: #333333; font-weight: 700;">${position}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600;">Application Date:</td>
                <td style="padding: 8px 0; color: #333333;">${new Date().toLocaleDateString('en-GB')}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600;">Status:</td>
                <td style="padding: 8px 0; color: #28a745; font-weight: 700;">Under Review</td>
              </tr>
            </table>
          </div>

          <!-- Next Steps -->
          <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 20px; margin: 30px 0; border-radius: 8px;">
            <h4 style="color: #856404; margin: 0 0 10px 0; font-size: 16px; font-weight: 700;">
              📋 What Happens Next
            </h4>
            <ul style="color: #856404; margin: 0; padding-left: 20px; line-height: 1.6;">
              <li>Our HR team will review your application and CV</li>
              <li>If shortlisted, we'll contact you within 3-5 business days</li>
              <li>Initial screening may be conducted via phone or video call</li>
              <li>Selected candidates will be invited for face-to-face interviews</li>
            </ul>
          </div>

          <!-- Contact Information -->
          <div style="text-align: center; margin: 40px 0 20px 0;">
            <p style="color: #666666; margin: 0 0 10px 0; font-size: 14px;">
              Questions about your application?
            </p>
            <p style="color: #333333; margin: 0; font-weight: 700;">
              📞 Call us: <a href="tel:+94117699555" style="color: #e40000; text-decoration: none;">0117 699 555</a>
            </p>
            <p style="color: #333333; margin: 5px 0 0 0; font-weight: 700;">
              ✉️ Email: <a href="mailto:careers@mazdalanka.lk" style="color: #e40000; text-decoration: none;">careers@mazdalanka.lk</a>
            </p>
          </div>
        </div>

        <!-- Footer -->
        <div style="background-color: #0a0a0a; padding: 30px 40px; text-align: center;">
          <p style="color: #ffffff; margin: 0 0 10px 0; font-size: 16px; font-weight: 700;">
            Thank you for your interest in Mazda
          </p>
          <p style="color: #cccccc; margin: 0; font-size: 14px;">
            © 2025 Mazda Careers. All rights reserved.
          </p>
        </div>
      </div>
    </body>
    </html>
  `
}

function generateCompanyApplicationEmail({ name, email, position, coverLetter, fileName, fileSize }) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Job Application</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #dddddd;">
        <!-- Header -->
        <div style="background-color: #e40000; padding: 20px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: bold;">
            📋 NEW JOB APPLICATION
          </h1>
        </div>

        <!-- Content -->
        <div style="padding: 30px;">
          <h2 style="color: #333333; margin: 0 0 20px 0;">Application Details</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; width: 150px;">Position:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;"><strong>${position}</strong></td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Applicant Name:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${name}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Email:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Application Date:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${new Date().toLocaleString('en-GB')}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">CV File:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${fileName} (${fileSize} KB)</td>
            </tr>
          </table>

          ${coverLetter ? `
          <div style="margin-bottom: 25px;">
            <h3 style="color: #333333; margin: 0 0 15px 0;">Cover Letter:</h3>
            <div style="background-color: #f8f9fa; border-left: 4px solid #e40000; padding: 15px; border-radius: 5px;">
              <p style="margin: 0; color: #333333; line-height: 1.6; white-space: pre-line;">${coverLetter}</p>
            </div>
          </div>
          ` : ''}

          <div style="background-color: #d4edda; border: 1px solid #c3e6cb; padding: 15px; border-radius: 5px;">
            <p style="margin: 0; color: #155724; font-weight: bold;">
              ✅ Confirmation email has been sent to: ${email}
            </p>
          </div>

          <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin-top: 15px;">
            <p style="margin: 0; color: #856404; font-weight: bold;">
              📋 Action Required: Please review the attached CV and follow up with the candidate
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
}

app.post("/sendBookingConfirmation", async (req, res) => {
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      vehicleModel,
      manufacturedYear,
      registrationNo,
      serviceName,
      serviceDescription,
      servicePrice,
      serviceDuration,
      locationName,
      locationAddress,
      appointmentDate,
      appointmentTime,
    } = req.body

    if (!customerName || !customerEmail || !serviceName || !locationName || !appointmentDate || !appointmentTime) {
      return res.status(400).json({ status: "error", message: "Missing required booking fields" })
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    })

    const customerMailOptions = {
      from: `"Mazda Service Center" <${EMAIL_USER}>`,
      to: customerEmail,
      subject: "🚗 Service Appointment Confirmed - Mazda",
      html: generateCustomerEmailTemplate({
        customerName,
        serviceName,
        serviceDescription,
        servicePrice,
        serviceDuration,
        locationName,
        locationAddress,
        appointmentDate,
        appointmentTime,
        vehicleModel,
        manufacturedYear,
        registrationNo,
      }),
    }

    // Internal notification email - FIXED: Send to your company email
    const internalMailOptions = {
      from: `"Mazda Booking System" <${EMAIL_USER}>`,
      to: "kavindudinujaya3@gmail.com", // Your company email
      subject: `🔧 New Service Booking - ${serviceName}`,
      html: generateInternalEmailTemplate({
        customerName,
        customerEmail,
        customerPhone,
        serviceName,
        serviceDescription,
        servicePrice,
        serviceDuration,
        locationName,
        locationAddress,
        appointmentDate,
        appointmentTime,
        vehicleModel,
        manufacturedYear,
        registrationNo,
      }),
    }

    // Send both emails
    await Promise.all([
      transporter.sendMail(customerMailOptions), 
      transporter.sendMail(internalMailOptions)
    ])

    console.log("Booking confirmation emails sent successfully!")
    res.json({ status: "success", message: "Booking confirmation emails sent successfully!" })
  } catch (err) {
    console.error("Booking email error:", err)
    res.status(500).json({ status: "error", message: "Failed to send booking confirmation emails." })
  }
})

function generateCustomerEmailTemplate(booking) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Service Appointment Confirmed</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Inter', Arial, sans-serif; background-color: #f8f9fa;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
        <!-- Header -->
        <div style="background: linear-gradient(135deg, #e40000 0%, #b30000 100%); padding: 30px 40px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-weight: 800; text-transform: uppercase; letter-spacing: 1px;">
            Mazda Service Center
          </h1>
          <p style="color: #ffffff; margin: 8px 0 0 0; font-size: 16px; opacity: 0.9;">
            Your appointment is confirmed
          </p>
        </div>

        <!-- Main Content -->
        <div style="padding: 40px;">
          <h2 style="color: #0a0a0a; margin: 0 0 20px 0; font-size: 24px; font-weight: 700;">
            Hello ${booking.customerName}!
          </h2>
          
          <p style="color: #333333; font-size: 16px; line-height: 1.6; margin: 0 0 30px 0;">
            Thank you for choosing Mazda Service Center. Your service appointment has been successfully scheduled. Here are your booking details:
          </p>

          <!-- Booking Details Card -->
          <div style="background-color: #f8f9fa; border-left: 4px solid #e40000; padding: 25px; margin: 30px 0; border-radius: 8px;">
            <h3 style="color: #e40000; margin: 0 0 20px 0; font-size: 18px; font-weight: 700; text-transform: uppercase;">
              Appointment Details
            </h3>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600; width: 140px;">Service:</td>
                <td style="padding: 8px 0; color: #333333; font-weight: 700;">${booking.serviceName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600;">Description:</td>
                <td style="padding: 8px 0; color: #333333;">${booking.serviceDescription}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600;">Duration:</td>
                <td style="padding: 8px 0; color: #333333;">${booking.serviceDuration}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600;">Price:</td>
                <td style="padding: 8px 0; color: #333333; font-weight: 700;">${booking.servicePrice}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600;">Date:</td>
                <td style="padding: 8px 0; color: #333333; font-weight: 700;">${booking.appointmentDate}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #666666; font-weight: 600;">Time:</td>
                <td style="padding: 8px 0; color: #333333; font-weight: 700;">${booking.appointmentTime}</td>
              </tr>
            </table>
          </div>

          <!-- Location Details -->
          <div style="background-color: #ffffff; border: 2px solid #e9ecef; padding: 25px; margin: 30px 0; border-radius: 8px;">
            <h3 style="color: #e40000; margin: 0 0 15px 0; font-size: 18px; font-weight: 700; text-transform: uppercase;">
              Service Location
            </h3>
            <p style="color: #333333; font-weight: 700; margin: 0 0 5px 0; font-size: 16px;">${booking.locationName}</p>
            <p style="color: #666666; margin: 0; line-height: 1.5;">${booking.locationAddress}</p>
          </div>

          <!-- Vehicle Details -->
          <div style="background-color: #ffffff; border: 2px solid #e9ecef; padding: 25px; margin: 30px 0; border-radius: 8px;">
            <h3 style="color: #e40000; margin: 0 0 15px 0; font-size: 18px; font-weight: 700; text-transform: uppercase;">
              Vehicle Information
            </h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 5px 0; color: #666666; font-weight: 600; width: 140px;">Model:</td>
                <td style="padding: 5px 0; color: #333333; font-weight: 700;">${booking.vehicleModel}</td>
              </tr>
              <tr>
                <td style="padding: 5px 0; color: #666666; font-weight: 600;">Year:</td>
                <td style="padding: 5px 0; color: #333333;">${booking.manufacturedYear}</td>
              </tr>
              <tr>
                <td style="padding: 5px 0; color: #666666; font-weight: 600;">Registration:</td>
                <td style="padding: 5px 0; color: #333333; font-weight: 700;">${booking.registrationNo}</td>
              </tr>
            </table>
          </div>

          <!-- Important Notes -->
          <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 20px; margin: 30px 0; border-radius: 8px;">
            <h4 style="color: #856404; margin: 0 0 10px 0; font-size: 16px; font-weight: 700;">
              📋 Important Reminders
            </h4>
            <ul style="color: #856404; margin: 0; padding-left: 20px; line-height: 1.6;">
              <li>Please arrive 15 minutes before your scheduled appointment</li>
              <li>Bring your vehicle registration and any relevant documents</li>
              <li>If you need to reschedule, please call us at least 24 hours in advance</li>
            </ul>
          </div>

          <!-- Contact Information -->
          <div style="text-align: center; margin: 40px 0 20px 0;">
            <p style="color: #666666; margin: 0 0 10px 0; font-size: 14px;">
              Need to make changes or have questions?
            </p>
            <p style="color: #333333; margin: 0; font-weight: 700;">
              📞 Call us: <a href="tel:+94117699555" style="color: #e40000; text-decoration: none;">0117 699 555</a>
            </p>
            <p style="color: #333333; margin: 5px 0 0 0; font-weight: 700;">
              ✉️ Email: <a href="mailto:info@mazdalanka.lk" style="color: #e40000; text-decoration: none;">info@mazdalanka.lk</a>
            </p>
          </div>
        </div>

        <!-- Footer -->
        <div style="background-color: #0a0a0a; padding: 30px 40px; text-align: center;">
          <p style="color: #ffffff; margin: 0 0 10px 0; font-size: 16px; font-weight: 700;">
            Thank you for choosing Mazda
          </p>
          <p style="color: #cccccc; margin: 0; font-size: 14px;">
            © 2025 Mazda Service Center. All rights reserved.
          </p>
        </div>
      </div>
    </body>
    </html>
  `
}

function generateInternalEmailTemplate(booking) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Service Booking</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f5f5f5;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #dddddd;">
        <!-- Header -->
        <div style="background-color: #e40000; padding: 20px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: bold;">
            🔧 NEW SERVICE BOOKING
          </h1>
        </div>

        <!-- Content -->
        <div style="padding: 30px;">
          <h2 style="color: #333333; margin: 0 0 20px 0;">Booking Details</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold; width: 150px;">Customer:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${booking.customerName}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Email:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${booking.customerEmail}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Phone:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${booking.customerPhone}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Service:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;"><strong>${booking.serviceName}</strong></td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Date & Time:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;"><strong>${booking.appointmentDate} at ${booking.appointmentTime}</strong></td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Location:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${booking.locationName}</td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Vehicle:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${booking.vehicleModel} (${booking.manufacturedYear}) - ${booking.registrationNo}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Service Price:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;"><strong>${booking.servicePrice}</strong></td>
            </tr>
            <tr style="background-color: #f8f9fa;">
              <td style="padding: 12px; border: 1px solid #dee2e6; font-weight: bold;">Duration:</td>
              <td style="padding: 12px; border: 1px solid #dee2e6;">${booking.serviceDuration}</td>
            </tr>
          </table>

          <div style="background-color: #d4edda; border: 1px solid #c3e6cb; padding: 15px; border-radius: 5px;">
            <p style="margin: 0; color: #155724; font-weight: bold;">
              ✅ Customer confirmation email has been sent automatically to: ${booking.customerEmail}
            </p>
          </div>

          <div style="background-color: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin-top: 15px;">
            <p style="margin: 0; color: #856404; font-weight: bold;">
              📋 Action Required: Please confirm this booking in your scheduling system
            </p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
}

app.post("/sendMail", async (req, res) => {
  try {
    const { name, email, phone, message, recipient } = req.body

    if (!name || !email || !message) {
      return res.status(400).json({ status: "error", message: "Missing required fields" })
    }

    const toEmail = recipients[recipient] || recipients["general"]

    // Configure Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASS,
      },
    })

    const mailOptions = {
      from: `"Mazda Website" <${EMAIL_USER}>`,
      to: toEmail,
      subject: "📩 New Inquiry from Mazda Website",
      html: `
        <div style="font-family: Arial, sans-serif; padding:20px; border:1px solid #ddd;">
          <h2 style="color:#D32F2F;">New Inquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Message:</strong></p>
          <div style="background:#f9f9f9; padding:10px; border-left:3px solid #D32F2F;">
            ${message.replace(/\n/g, "<br>")}
          </div>
          <hr>
          <p style="font-size:12px; color:#888;">This email was sent via Mazda website contact form.</p>
        </div>
      `,
    }

    await transporter.sendMail(mailOptions)
    res.json({ status: "success", message: "Email sent successfully!" })
  } catch (err) {
    console.error(err)
    res.status(500).json({ status: "error", message: "Failed to send email." })
  }
})

app.use('/uploads', express.static('uploads'))

app.listen(3000, () => console.log("Server running on http://localhost:3000"))