import express from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateAdmin } from './auth.js';

const router = express.Router();
const prisma = new PrismaClient();

// ==========================================
// PROJECTS ROUTES
// ==========================================

// Get all projects
router.get('/projects', async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'Failed to fetch projects.' });
  }
});

// Create project (Admin)
router.post('/projects', authenticateAdmin, async (req, res) => {
  const { title, description, longDescription, tags, githubUrl, liveUrl, image, category } = req.body;
  if (!title || !description || !longDescription || !tags || !image || !category) {
    return res.status(400).json({ error: 'Missing required project fields.' });
  }

  try {
    const project = await prisma.project.create({
      data: { title, description, longDescription, tags, githubUrl, liveUrl, image, category }
    });
    res.status(201).json(project);
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: 'Failed to create project.' });
  }
});

// Update project (Admin)
router.put('/projects/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;
  const { title, description, longDescription, tags, githubUrl, liveUrl, image, category } = req.body;

  try {
    const project = await prisma.project.update({
      where: { id: parseInt(id) },
      data: { title, description, longDescription, tags, githubUrl, liveUrl, image, category }
    });
    res.json(project);
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'Failed to update project.' });
  }
});

// Delete project (Admin)
router.delete('/projects/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.project.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Project deleted successfully.' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: 'Failed to delete project.' });
  }
});

// ==========================================
// SKILLS ROUTES
// ==========================================

// Get all skills
router.get('/skills', async (req, res) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: { level: 'desc' }
    });
    res.json(skills);
  } catch (error) {
    console.error('Error fetching skills:', error);
    res.status(500).json({ error: 'Failed to fetch skills.' });
  }
});

// Create skill (Admin)
router.post('/skills', authenticateAdmin, async (req, res) => {
  const { name, category, level } = req.body;
  if (!name || !category || level === undefined) {
    return res.status(400).json({ error: 'Missing name, category, or level.' });
  }

  try {
    const skill = await prisma.skill.create({
      data: { name, category, level: parseInt(level) }
    });
    res.status(201).json(skill);
  } catch (error) {
    console.error('Error creating skill:', error);
    res.status(500).json({ error: 'Failed to create skill.' });
  }
});

// Update skill (Admin)
router.put('/skills/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;
  const { name, category, level } = req.body;

  try {
    const skill = await prisma.skill.update({
      where: { id: parseInt(id) },
      data: { name, category, level: level !== undefined ? parseInt(level) : undefined }
    });
    res.json(skill);
  } catch (error) {
    console.error('Error updating skill:', error);
    res.status(500).json({ error: 'Failed to update skill.' });
  }
});

// Delete skill (Admin)
router.delete('/skills/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.skill.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Skill deleted successfully.' });
  } catch (error) {
    console.error('Error deleting skill:', error);
    res.status(500).json({ error: 'Failed to delete skill.' });
  }
});

// ==========================================
// EXPERIENCE ROUTES
// ==========================================

// Get all experience
router.get('/experience', async (req, res) => {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(experiences);
  } catch (error) {
    console.error('Error fetching experiences:', error);
    res.status(500).json({ error: 'Failed to fetch experiences.' });
  }
});

// Create experience (Admin)
router.post('/experience', authenticateAdmin, async (req, res) => {
  const { role, company, location, duration, description } = req.body;
  if (!role || !company || !location || !duration || !description) {
    return res.status(400).json({ error: 'Missing required experience fields.' });
  }

  try {
    const experience = await prisma.experience.create({
      data: { role, company, location, duration, description }
    });
    res.status(201).json(experience);
  } catch (error) {
    console.error('Error creating experience:', error);
    res.status(500).json({ error: 'Failed to create experience.' });
  }
});

// Update experience (Admin)
router.put('/experience/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;
  const { role, company, location, duration, description } = req.body;

  try {
    const experience = await prisma.experience.update({
      where: { id: parseInt(id) },
      data: { role, company, location, duration, description }
    });
    res.json(experience);
  } catch (error) {
    console.error('Error updating experience:', error);
    res.status(500).json({ error: 'Failed to update experience.' });
  }
});

// Delete experience (Admin)
router.delete('/experience/:id', authenticateAdmin, async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.experience.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Experience deleted successfully.' });
  } catch (error) {
    console.error('Error deleting experience:', error);
    res.status(500).json({ error: 'Failed to delete experience.' });
  }
});

export default router;
