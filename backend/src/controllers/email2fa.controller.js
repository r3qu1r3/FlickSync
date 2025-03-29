import nodemailer from 'nodemailer'

const emailTransporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.MAIL_ADDRESS,
        pass: process.env.MAIL_PASSWORD
    }
})

export const sendVerificationEmail = async ()