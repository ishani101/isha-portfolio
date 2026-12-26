
import Contact from '../models/Contact.js'
import nodemailer from 'nodemailer'

export async function createContact(req, res) {
  try {
    // Get form data
    const { name, email, message } = req.body

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please complete all fields.'
      })
    }

    // Validate data types
    if (
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid form data.'
      })
    }

    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanMessage = message.trim()

    // Validate email format
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)

    if (!validEmail) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address.'
      })
    }

    // Validate name and message
    if (cleanName.length < 2 || cleanMessage.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Name must be at least 2 characters and message at least 10 characters.'
      })
    }

    // Check email configuration
    if (
      !process.env.SMTP_USER ||
      !process.env.SMTP_PASS ||
      !process.env.CONTACT_RECEIVER
    ) {
      console.error('Email configuration is missing.')

      return res.status(500).json({
        success: false,
        message: 'Email service is not configured.'
      })
    }

    // Gmail transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    })

    // Send inquiry to your Gmail
    const mailOptions = {
      from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_RECEIVER,
      replyTo: cleanEmail,
      subject: `New Portfolio Inquiry from ${cleanName}`,
      text: `
Hello Isha,

You have received a new inquiry from your portfolio website.

Name: ${cleanName}
Email: ${cleanEmail}

Message:
${cleanMessage}

-------------------------
Portfolio Contact Form
      `,
      html: `
        <h2>New Portfolio Inquiry</h2>
        <p>You have received a new message from your portfolio website.</p>
        <p><strong>Name:</strong> ${cleanName}</p>
        <p><strong>Email:</strong> ${cleanEmail}</p>
        <p><strong>Message:</strong></p>
        <p>${cleanMessage.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\n/g, '<br>')}</p>
      `
    }

    // Send email
    await transporter.sendMail(mailOptions)

    // Save inquiry in MongoDB
    const contact = await Contact.create({
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage
    })

    console.log('Inquiry email sent successfully!')

    return res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully!',
      id: contact._id
    })

  } catch (error) {
    console.error('Contact form error:', error)

    return res.status(500).json({
      success: false,
      message: 'Unable to send your message. Please try again later.'
    })
  }
}
