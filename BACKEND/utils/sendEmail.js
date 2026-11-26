const nodemailer = require("nodemailer");
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});
const sendOtpEmail = async (toEmail, otp) => {
    const mailOptions = {
        from: `"Placement Drive"<${process.env.EMAIL_USER}>`,
        to: toEmail,
        subject: "Placement Drive-Your Login Verification Code",
        html: `
        <div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 24px; border: 1px solid #EBE6DC; border-radius: 12px; background-color: #FFFFFF;">
                <h2 style="color: #1C1917; margin-top: 0;">DriveDesk Security Verification</h2>
                <p style="color: #78716C; font-size: 14px;">Use the verification code below to complete your login to the Placement Portal:</p>
                <div style="background-color: #F6EFEB; border-radius: 8px; padding: 16px; text-align: center; margin: 20px 0;">
                    <span style="font-size: 32px; font-weight: 800; letter-spacing: 6px; color: #A06839;">${otp}</span>
                </div>
                <p style="color: #78716C; font-size: 13px;">This code will expire in <strong>5 minutes</strong>. If you did not request this code, please ignore this email.</p>
                <hr style="border: none; border-top: 1px solid #EBE6DC; margin: 20px 0;" />
                <p style="color: #A8A29E; font-size: 11px; text-align: center;">DriveDesk Campus Recruitment &amp; Placement Cloud</p>
            </div>`
    };
    return await transporter.sendMail(mailOptions);
};
module.exports = sendOtpEmail;