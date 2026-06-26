import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Clear existing data
  await prisma.project.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.admin.deleteMany();
  await prisma.message.deleteMany();

  // 2. Create Admin user
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash('admin123', salt);
  await prisma.admin.create({
    data: {
      username: 'admin',
      password: passwordHash,
    },
  });
  console.log('Admin user created (username: admin, password: admin123)');

  // 3. Create Skills
  const skills = [
    // Frontend
    { name: 'React.js', category: 'Frontend', level: 90 },
    { name: 'JavaScript (ES6+)', category: 'Frontend', level: 95 },
    { name: 'CSS3 / HTML5', category: 'Frontend', level: 95 },
    { name: 'Responsive Web Design', category: 'Frontend', level: 90 },
    { name: 'Tailwind CSS', category: 'Frontend', level: 85 },
    
    // Backend
    { name: 'Node.js', category: 'Backend', level: 88 },
    { name: 'Express.js', category: 'Backend', level: 90 },
    { name: 'REST APIs', category: 'Backend', level: 92 },
    { name: 'Python / Flask', category: 'Backend', level: 75 },
    
    // Databases
    { name: 'PostgreSQL', category: 'Database', level: 85 },
    { name: 'MySQL', category: 'Database', level: 80 },
    { name: 'MongoDB', category: 'Database', level: 82 },
    { name: 'Prisma ORM', category: 'Database', level: 88 },
    
    // DevOps & Tools
    { name: 'Git & GitHub', category: 'Tools', level: 90 },
    { name: 'Docker', category: 'Tools', level: 70 },
    { name: 'Vercel / Netlify', category: 'Tools', level: 85 },
    { name: 'Linux / Command Line', category: 'Tools', level: 80 },
  ];

  for (const skill of skills) {
    await prisma.skill.create({ data: skill });
  }
  console.log(`Created ${skills.length} skills.`);

  // 4. Create Experiences
  const experiences = [
    {
      role: 'Lead Full-Stack Developer',
      company: 'ByteCraft Solutions',
      location: 'San Francisco, CA (Remote)',
      duration: '2024 - Present',
      description: 'Led a team of 4 developers to build a scalable B2B smart dashboard.\nRefactored legacy codebase, improving client-side performance and page load speeds by 40%.\nIntroduced Docker containerization and customized CI/CD pipelines, reducing deployment cycles by 65%.'
    },
    {
      role: 'Frontend Developer',
      company: 'PixelForge Studios',
      location: 'New York, NY',
      duration: '2022 - 2024',
      description: 'Developed highly interactive and animated user interfaces for premium e-commerce clients.\nBuilt customizable web animation components utilizing CSS Grid, Custom Variables, and GSAP.\nCollaborated directly with UI/UX designers to implement responsive, pixel-perfect design languages and accessible (WCAG) component libraries.'
    },
    {
      role: 'Software Engineer Intern',
      company: 'TechInnovate Labs',
      location: 'Austin, TX',
      duration: '2021 - 2022',
      description: 'Assisted in building secure RESTful APIs using Express.js and PostgreSQL.\nCreated automated unit tests using Jest, successfully raising code coverage from 55% to 80%.\nDiagnosed and resolved client-side rendering bottlenecks in React single-page applications.'
    }
  ];

  for (const exp of experiences) {
    await prisma.experience.create({ data: exp });
  }
  console.log(`Created ${experiences.length} experiences.`);

  // 5. Create Projects
  const projects = [
    {
      title: 'HolidayRetreat',
      description: 'A premium holiday villa booking and rental platform featuring real-time availability filters and reservation flows.',
      longDescription: 'HolidayRetreat is a full-stack booking system designed for luxury vacation rentals. It features a responsive grid view, category filters, and an interactive reservation calendar. Users can query dates, select package add-ons, and submit bookings. Built with React and Express, backed by a persistent relational database schema.',
      tags: 'React,Node.js,Express,SQLite,CSS variables',
      githubUrl: 'https://github.com/example/holiday-retreat',
      liveUrl: 'https://holiday-retreat.example.com',
      image: '/projects/holiday-retreat.jpg',
      category: 'Fullstack'
    },
    {
      title: 'Gen AI Product Designer',
      description: 'An AI-powered design assistant utilizing text-to-image diffusion models to generate industrial prototypes and renders.',
      longDescription: 'Gen AI Product Designer is a prototype creator built to streamline manufacturing design workflows. Users input detailed product specifications, colors, and aesthetics to generate high-fidelity 3D-like concept images. Features custom canvas components, prompt tuning tools, and historical design libraries.',
      tags: 'React,Node.js,Generative AI,OpenAI API,CSS',
      githubUrl: 'https://github.com/example/genai-product-designer',
      liveUrl: 'https://genai-designer.example.com',
      image: '/projects/genai-designer.jpg',
      category: 'Frontend'
    },
    {
      title: 'Service Request Management System',
      description: 'A relational database system tracking utility maintenance tickets, engineer dispatch logs, and completion audits.',
      longDescription: 'Developed as a DBMS academic paper project, this system implements a normalized relational database schema (MySQL) to manage utility maintenance tickets. Features complex joins and transactional triggers to handle customer queries, assign jobs to department technicians, and record technician time sheets and materials invoices.',
      tags: 'Node.js,Express,MySQL,SQL,Relational DBMS',
      githubUrl: 'https://github.com/example/service-request-management',
      liveUrl: 'https://service-request-db.example.com',
      image: '/projects/service-request.jpg',
      category: 'Backend'
    }
  ];

  for (const proj of projects) {
    await prisma.project.create({ data: proj });
  }
  console.log(`Created ${projects.length} projects.`);

  console.log('Seeding finished successfully.');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
