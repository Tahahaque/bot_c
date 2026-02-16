const nodemailer = require('nodemailer');

let transporter;

const initializeTransporter = async () => {
  if (transporter) return transporter;

  try {
    // Try to use real Gmail SMTP
    transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
    
    // Verify connection
    await transporter.verify();
    console.log('✓ Gmail SMTP configured successfully');
    return transporter;
  } catch (error) {
    console.log('Gmail SMTP unavailable, using Ethereal test account...');
    
    // Fall back to Ethereal test account
    const testAccount = await nodemailer.createTestAccount();
    
    transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
    
    console.log('✓ Ethereal test account configured');
    console.log('  Email preview: https://ethereal.email');
    return transporter;
  }
};

const sendAssessmentEmail = async (employeeEmail, employeeName) => {
  const emailTransporter = await initializeTransporter();
  
  const mailOptions = {
    from: `${process.env.EMAIL_FROM_NAME} <${process.env.EMAIL_FROM_ADDRESS}>`,
    to: employeeEmail,
    subject: 'Learning Assessment - Please Book Your Slot',
    html: `
      <h2>Hello ${employeeName},</h2>
      <p>We are inviting you to participate in our learning assessment program.</p>
      <p>Please book your assessment slot by visiting the link below:</p>
      <p><a href="${process.env.CALENDLY_LINK}" style="background-color: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">Book Your Assessment</a></p>
      <p>If you have any questions, please contact us.</p>
      <br>
      <p>Best regards,<br><strong>${process.env.EMAIL_FROM_NAME}</strong></p>
    `,
  };

  try {
    const info = await emailTransporter.sendMail(mailOptions);
    console.log(`✓ Email sent to ${employeeEmail}`);
    if (process.env.NODE_ENV !== 'production' && info.testMessageUrl) {
      console.log(`  Preview: ${info.testMessageUrl}`);
    }
    return { success: true, email: employeeEmail };
  } catch (error) {
    console.error(`✗ Error sending email to ${employeeEmail}:`, error.message);
    return { success: false, email: employeeEmail, error: error.message };
  }
};

module.exports = { sendAssessmentEmail };
