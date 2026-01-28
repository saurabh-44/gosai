import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const createTransporter = () => {
  // Strip spaces from password if present (Google displays them as xxxx xxxx xxxx xxxx)
  const pass = process.env.EMAIL_PASSWORD ? process.env.EMAIL_PASSWORD.replace(/\s/g, '') : '';

  console.log(`📡 Preparing email transporter for: ${process.env.EMAIL_USER}`);
  console.log(`🔑 Password length check: ${pass.length} characters`);

  return nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE || 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: pass
    }
  });
};

export const sendContactEmail = async (contactData) => {
  const transporter = createTransporter();

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          padding: 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .content {
          background: white;
          padding: 30px;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 24px;
        }
        .field {
          margin-bottom: 15px;
        }
        .field-label {
          font-weight: bold;
          color: #667eea;
          margin-bottom: 5px;
        }
        .field-value {
          padding: 10px;
          background: #f7f7f7;
          border-radius: 5px;
          border-left: 3px solid #667eea;
        }
        .footer {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 2px solid #e0e0e0;
          text-align: center;
          color: #666;
          font-size: 12px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="content">
          <div class="header">
            <h1>🎉 New Contact Form Submission</h1>
          </div>
          
          <p>You have received a new contact form submission from your website.</p>
          
          <div class="field">
            <div class="field-label">📝 Name:</div>
            <div class="field-value">${contactData.name}</div>
          </div>
          
          <div class="field">
            <div class="field-label">📧 Email:</div>
            <div class="field-value">${contactData.email}</div>
          </div>
          
          <div class="field">
            <div class="field-label">📱 Mobile:</div>
            <div class="field-value">${contactData.mobile}</div>
          </div>
          
          <div class="field">
            <div class="field-label">💬 Message:</div>
            <div class="field-value">${contactData.message}</div>
          </div>
          
          <div class="footer">
            <p>This email was sent from your Product Showcase website contact form.</p>
            <p>Submitted at: ${new Date().toLocaleString()}</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: process.env.ADMIN_EMAIL,
    replyTo: contactData.email,
    subject: `New Contact Form Submission from ${contactData.name}`,
    html: htmlContent,
    text: `
      New Contact Form Submission
      
      Name: ${contactData.name}
      Email: ${contactData.email}
      Mobile: ${contactData.mobile}
      Message: ${contactData.message}
      
      Submitted at: ${new Date().toLocaleString()}
    `
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending email:', error);
    throw error;
  }
};
