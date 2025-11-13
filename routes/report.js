// backend/routes/report.js
const express = require('express');
const router = express.Router();
const PDFDocument = require('pdfkit');
const fs = require('fs');

// Health report PDF generator route
router.post('/', (req, res) => {
  try {
    const { name, age, gender, height, weight, allergies, medications, symptoms, date } = req.body;

    if (!name || !age || !gender || !height || !weight) {
      return res.status(400).json({ error: 'Name, age, gender, height, and weight are required' });
    }

    // Validate inputs
    if (typeof age !== 'number' || age < 1 || age > 120) {
      return res.status(400).json({ error: 'Age must be a number between 1 and 120' });
    }
    if (typeof height !== 'number' || height < 50 || height > 300) {
      return res.status(400).json({ error: 'Height must be a number between 50 and 300' });
    }
    if (typeof weight !== 'number' || weight < 1 || weight > 500) {
      return res.status(400).json({ error: 'Weight must be a number between 1 and 500' });
    }

    // Create a PDF document
    const doc = new PDFDocument();
    const filename = `health-report-${Date.now()}.pdf`;
    
    // Set response headers for PDF download
    res.setHeader('Content-disposition', `attachment; filename=${filename}`);
    res.setHeader('Content-type', 'application/pdf');

    // Pipe the PDF to the response
    doc.pipe(res);

    // Add content to the PDF
    doc.fontSize(20).text('Health Report', { align: 'center' });
    doc.moveDown();

    doc.fontSize(14).text(`Generated on: ${date || new Date().toISOString().split('T')[0]}`);
    doc.moveDown();

    doc.fontSize(12).text('Personal Information:', { underline: true });
    doc.text(`Name: ${name}`);
    doc.text(`Age: ${age}`);
    doc.text(`Gender: ${gender}`);
    doc.text(`Height: ${height} cm`);
    doc.text(`Weight: ${weight} kg`);
    doc.moveDown();

    if (allergies) {
      doc.text('Allergies:', { underline: true });
      doc.text(allergies);
      doc.moveDown();
    }

    if (medications) {
      doc.text('Current Medications:', { underline: true });
      doc.text(medications);
      doc.moveDown();
    }

    if (symptoms) {
      doc.text('Current Symptoms:', { underline: true });
      doc.text(symptoms);
      doc.moveDown();
    }

    doc.text('General Health Assessment:', { underline: true });
    doc.text('This report contains general wellness information and is not a substitute for professional medical evaluation. ' +
             'Always consult with healthcare professionals for medical advice, diagnosis, or treatment.');
    doc.moveDown();

    doc.text('Recommendations:', { underline: true });
    doc.text('Maintain a balanced diet, stay hydrated, exercise regularly, get adequate sleep, ' +
             'and schedule regular check-ups with healthcare professionals.');

    // Add disclaimer
    doc.moveDown(2);
    doc.fontSize(10);
    doc.text('Disclaimer: The information provided is general wellness guidance only and is NOT medical advice, diagnosis, or treatment. ' +
             'Please consult a qualified healthcare professional for medical concerns.', { align: 'center' });

    // End the PDF
    doc.end();
  } catch (error) {
    console.error('Error in report route:', error);
    res.status(500).json({ 
      error: 'Failed to generate health report', 
      message: 'Please try again later' 
    });
  }
});

module.exports = router;