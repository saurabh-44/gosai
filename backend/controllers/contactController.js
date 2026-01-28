import { body, validationResult } from 'express-validator';
import Contact from '../models/Contact.js';
import { sendContactEmail } from '../utils/emailService.js';

// Validation rules
export const validateContactForm = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required')
        .isLength({ min: 2 })
        .withMessage('Name must be at least 2 characters long'),
    body('email')
        .trim()
        .notEmpty()
        .withMessage('Email is required')
        .isEmail()
        .withMessage('Please provide a valid email address'),
    body('mobile')
        .trim()
        .notEmpty()
        .withMessage('Mobile number is required')
        .matches(/^[0-9]{10,15}$/)
        .withMessage('Please provide a valid mobile number (10-15 digits)'),
    body('message')
        .trim()
        .notEmpty()
        .withMessage('Message is required')
        .isLength({ min: 10 })
        .withMessage('Message must be at least 10 characters long')
];

// Submit contact form
export const submitContactForm = async (req, res) => {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: errors.array()
        });
    }

    try {
        const { name, email, mobile, message } = req.body;

        // Save to database
        const contact = await Contact.create({
            name,
            email,
            mobile,
            message
        });

        // Send email notification to admin
        try {
            await sendContactEmail({ name, email, mobile, message });
            console.log('✅ Email notification sent to admin');
        } catch (emailError) {
            console.error('⚠️ Contact saved but email notification failed:', emailError);
            // Continue execution even if email fails
        }

        res.status(201).json({
            success: true,
            message: 'Thank you for contacting us! We will get back to you soon.',
            data: contact
        });
    } catch (error) {
        console.error('Error submitting contact form:', error);
        res.status(500).json({
            success: false,
            message: 'Error submitting contact form. Please try again later.',
            error: error.message
        });
    }
};
