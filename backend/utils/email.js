// backend/utils/email.js
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

/**
 * Send OTP verification email
 * @param {string} to - recipient email
 * @param {string} name - recipient name
 * @param {string} otp - 6-digit OTP code
 */
const sendOTPEmail = async (to, name, otp) => {
    const mailOptions = {
        from: `"CareerAxis" <${process.env.EMAIL_USER}>`,
        to,
        subject: 'Verify your CareerAxis account',
        html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin:0;padding:0;background:#f4f6fb;font-family:'Segoe UI',Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6fb;padding:40px 0;">
            <tr>
              <td align="center">
                <table width="520" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
                  <!-- Header -->
                  <tr>
                    <td style="background:linear-gradient(135deg,#4f46e5,#2563eb);padding:36px 40px;text-align:center;">
                      <h1 style="color:#fff;margin:0;font-size:28px;font-weight:800;letter-spacing:-0.5px;">Career<span style="color:#bfdbfe;">Axis</span></h1>
                      <p style="color:#bfdbfe;margin:8px 0 0;font-size:14px;">Your Career, Our Mission</p>
                    </td>
                  </tr>
                  <!-- Body -->
                  <tr>
                    <td style="padding:40px;">
                      <h2 style="color:#1e293b;margin:0 0 8px;font-size:22px;font-weight:700;">Verify your email address</h2>
                      <p style="color:#64748b;margin:0 0 32px;font-size:15px;line-height:1.6;">Hi <strong>${name}</strong>, you're almost there! Use the code below to verify your CareerAxis account.</p>
                      
                      <!-- OTP Box -->
                      <div style="background:#f8faff;border:2px dashed #c7d2fe;border-radius:12px;padding:28px;text-align:center;margin-bottom:32px;">
                        <p style="color:#64748b;font-size:13px;margin:0 0 12px;text-transform:uppercase;letter-spacing:1px;">Your verification code</p>
                        <div style="font-size:42px;font-weight:800;color:#4f46e5;letter-spacing:12px;line-height:1;">${otp}</div>
                        <p style="color:#94a3b8;font-size:12px;margin:16px 0 0;">This code expires in <strong>10 minutes</strong></p>
                      </div>
                      
                      <p style="color:#64748b;font-size:14px;line-height:1.6;margin:0;">If you didn't create a CareerAxis account, you can safely ignore this email.</p>
                    </td>
                  </tr>
                  <!-- Footer -->
                  <tr>
                    <td style="background:#f8faff;padding:24px 40px;text-align:center;border-top:1px solid #e2e8f0;">
                      <p style="color:#94a3b8;font-size:12px;margin:0;">© 2025 CareerAxis. All rights reserved.</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
        `
    };

    await transporter.sendMail(mailOptions);
};

/**
 * Send job match email
 */
const sendJobMatchEmail = async (to, name, jobTitle, company, jobId) => {
    const jobLink = `${process.env.CLIENT_URL || 'http://localhost:5173'}/jobs/${jobId}`;
    const mailOptions = {
        from: `"CareerAxis" <${process.env.EMAIL_USER}>`,
        to,
        subject: `New Job Match: ${jobTitle} at ${company}`,
        html: `
        <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2>Hi ${name},</h2>
            <p>We found a new job that matches your skills!</p>
            <div style="background: #f4f6fb; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #0A66C2;">
                <h3 style="margin-top: 0; color: #0A66C2;">${jobTitle}</h3>
                <p style="margin: 0; font-weight: bold;">Company: ${company}</p>
            </div>
            <a href="${jobLink}" style="display: inline-block; background: #0A66C2; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold;">View Job & Apply</a>
            <p style="margin-top: 30px; font-size: 12px; color: #999;">If you wish to stop receiving these emails, please update your notification preferences.</p>
        </div>
        `
    };
    await transporter.sendMail(mailOptions);
};

/**
 * Send application received email to recruiter
 */
const sendApplicationReceivedEmail = async (to, recruiterName, applicantName, jobTitle, jobId) => {
    const appsLink = `${process.env.CLIENT_URL || 'http://localhost:5173'}/jobs/${jobId}/applications`;
    const mailOptions = {
        from: `"CareerAxis" <${process.env.EMAIL_USER}>`,
        to,
        subject: `New Application for ${jobTitle}`,
        html: `
        <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; padding: 20px;">
            <h2>Hi ${recruiterName},</h2>
            <p><strong>${applicantName}</strong> has just applied to your job posting for <strong>${jobTitle}</strong>.</p>
            <p>Click below to review their application and profile.</p>
            <a href="${appsLink}" style="display: inline-block; background: #0A66C2; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; margin-top: 10px;">Review Application</a>
        </div>
        `
    };
    await transporter.sendMail(mailOptions);
};

/**
 * Send custom status/interview email from recruiter to seeker
 */
const sendCustomStatusEmail = async (to, name, jobTitle, company, subject, message) => {
    const mailOptions = {
        from: `"CareerAxis" <${process.env.EMAIL_USER}>`,
        to,
        subject: `${subject} - ${jobTitle} at ${company}`,
        html: `
        <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <div style="background: #0A66C2; padding: 20px; color: #fff;">
                <h2 style="margin: 0; font-size: 20px;">Update on your application</h2>
                <p style="margin: 5px 0 0; opacity: 0.9;">${jobTitle} @ ${company}</p>
            </div>
            <div style="padding: 24px;">
                <p>Hi <strong>${name}</strong>,</p>
                <div style="margin: 20px 0; white-space: pre-wrap; color: #475569;">${message}</div>
                <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0 20px;" />
                <p style="font-size: 13px; color: #94a3b8; margin: 0;">This email was sent by ${company} via CareerAxis.</p>
            </div>
        </div>
        `
    };
    await transporter.sendMail(mailOptions);
};

/**
 * Send application status update email to job seeker
 */
const sendAppStatusEmail = async (to, name, jobTitle, company, newStatus) => {
    // Map status to a user-friendly color and message
    let statusColor, statusMessage;
    if (newStatus === 'shortlisted') {
        statusColor = '#057642'; // green
        statusMessage = `Great news! Your application for <strong>${jobTitle}</strong> has been <strong>shortlisted</strong> for the next round.`;
    } else if (newStatus === 'hired') {
        statusColor = '#0A66C2'; // blue
        statusMessage = `Congratulations! You have been <strong>hired</strong> for the <strong>${jobTitle}</strong> role. The recruiter will be in touch shortly.`;
    } else if (newStatus === 'rejected') {
        statusColor = '#B00020'; // red
        statusMessage = `Thank you for your interest. Unfortunately, the recruiter has decided not to move forward with your application for <strong>${jobTitle}</strong> at this time.`;
    } else {
        statusColor = '#666';
        statusMessage = `Your application for <strong>${jobTitle}</strong> is currently <strong>${newStatus}</strong>.`;
    }

    const mailOptions = {
        from: `"CareerAxis Updates" <${process.env.EMAIL_USER}>`,
        to,
        subject: `Application Update: ${company} - ${jobTitle}`,
        html: `
        <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden;">
            <div style="background: ${statusColor}; padding: 20px; color: #fff;">
                <h2 style="margin: 0; font-size: 20px;">Application Status Update</h2>
                <p style="margin: 5px 0 0; opacity: 0.9;">${company}</p>
            </div>
            <div style="padding: 24px;">
                <p>Hi <strong>${name}</strong>,</p>
                <div style="margin: 20px 0; color: #475569;">${statusMessage}</div>
                <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0 20px;" />
                <p style="font-size: 13px; color: #94a3b8; margin: 0;">This is an automated message sent via CareerAxis.</p>
            </div>
        </div>
        `
    };
    await transporter.sendMail(mailOptions);
};

/**
 * Send Forgot Password reset OTP email
 */
const sendForgotPasswordEmail = async (to, name, otp) => {
    const mailOptions = {
        from: `"CareerAxis" <${process.env.EMAIL_USER}>`,
        to,
        subject: 'Reset your CareerAxis password',
        html: `
        <div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden; background: #ffffff;">
            <div style="background: linear-gradient(135deg, #0A66C2 0%, #004182 100%); padding: 32px; text-align: center;">
                <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 800;">Password Reset</h1>
            </div>
            <div style="padding: 32px;">
                <p style="margin: 0 0 16px;">Hi <strong>${name}</strong>,</p>
                <p style="margin: 0 0 24px;">We received a request to reset your password. Use the verification code below to proceed with the reset.</p>
                
                <div style="background: #f8faff; border: 2px dashed #0A66C2; border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 24px;">
                    <p style="color: #64748b; font-size: 12px; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 1px; font-weight: 700;">Reset Code</p>
                    <div style="font-size: 36px; font-weight: 800; color: #0A66C2; letter-spacing: 8px;">${otp}</div>
                </div>
                
                <p style="color: #64748b; font-size: 14px; margin: 0;">If you didn't request a password reset, you can safely ignore this email.</p>
            </div>
            <div style="background: #f8faff; padding: 20px; text-align: center; border-top: 1px solid #e2e8f0;">
                <p style="color: #94a3b8; font-size: 12px; margin: 0;">© 2025 CareerAxis. All rights reserved.</p>
            </div>
        </div>
        `
    };
    await transporter.sendMail(mailOptions);
};

module.exports = { 
    sendOTPEmail, 
    sendJobMatchEmail, 
    sendApplicationReceivedEmail, 
    sendCustomStatusEmail,
    sendAppStatusEmail,
    sendForgotPasswordEmail
};
