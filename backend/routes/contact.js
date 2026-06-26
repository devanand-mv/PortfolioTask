import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateAdmin } from './auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// Submit contact message (Public)
router.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  try {
    const contactMessage = await prisma.message.create({
      data: { name, email, subject, message }
    });
    res.status(201).json({ message: 'Message sent successfully!', data: contactMessage });
  } catch (error) {
    console.error('Error saving contact message:', error);
    res.status(500).json({ error: 'Failed to send your message. Please try again later.' });
  }
});

// Get all contact messages (Admin)
router.get('/messages', authenticateAdmin, async (req, res) => {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to retrieve messages.' });
  }
});

// Delete a message (Admin)
router.delete('/messages/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.message.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Message deleted successfully.' });
  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ error: 'Failed to delete message.' });
  }
});

export default router;
