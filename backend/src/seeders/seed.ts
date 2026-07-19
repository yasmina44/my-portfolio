import connectDatabase from '../config/database'
import { Hobby } from '../models/hobby.model'
import { Profile } from '../models/profile.model'
import { Project } from '../models/project.model'
import { User } from '../models/user.model'
import { authService } from '../services/auth.service'
import '../config/env'

async function seed() {
  await connectDatabase()

  await Promise.all([
    Project.deleteMany({}),
    Hobby.deleteMany({}),
    Profile.deleteMany({}),
    User.deleteMany({}),
  ])

  await authService.ensureAdminUser()

  await Profile.create({
    name: 'Yasmin Ahmed',
    role: 'Frontend Developer',
    email: 'yasminhaji143@gmail.com',
    company: 'Luul Solutions',
    companyUrl: 'https://luulsolutions.com',
    location: 'London · Remote',
    year: '2025–2026',
    about:
      'Hello, I’m Yasmin Ahmed. I am a Frontend Developer passionate about building modern, responsive, and user-friendly web applications. I completed my Software Engineering training at Luul Solutions, where I gained practical experience by building real-world projects.\n\nI work with React, TypeScript, Tailwind CSS, and modern frontend tools to create clean, accessible, and high-performance digital experiences.',
    skills: [
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Vite',
      'Responsive Design',
      'Accessibility',
      'UI Systems',
      'REST APIs',
    ],
  })

  await Project.insertMany([
    {
      title: 'Hospital Care Console',
      year: '2025–2026',
      role: 'Frontend Developer',
      summary:
        'A clear and practical interface for hospital staff to manage patient intake, ward status, and appointments with ease.',
      stack: ['React', 'TypeScript', 'Tailwind CSS'],
      featured: true,
      order: 1,
    },
    {
      title: 'Luul Client Portal',
      year: '2025–2026',
      role: 'Frontend Developer',
      summary:
        'A simple client portal where people can follow project progress, view files, and read updates in one place.',
      stack: ['React', 'TypeScript', 'REST API'],
      featured: true,
      order: 2,
    },
    {
      title: 'Commerce Experience Kit',
      year: '2025–2026',
      role: 'UI Engineer',
      summary:
        'Reusable shopping UI patterns for product pages, cart, and checkout—built to work well on both mobile and desktop.',
      stack: ['React', 'Tailwind CSS', 'Vite'],
      featured: true,
      order: 3,
    },
    {
      title: 'Personal Portfolio',
      year: '2025–2026',
      role: 'Frontend Developer',
      summary:
        'My personal website built with React, TypeScript, and Tailwind CSS to showcase projects, skills, and contact details.',
      stack: ['React', 'TypeScript', 'Vite'],
      featured: true,
      order: 4,
    },
    {
      title: 'Learning Dashboard',
      year: '2025–2026',
      role: 'Frontend Developer',
      summary:
        'A clean study dashboard for tracking courses, weekly goals, and learning progress across devices.',
      stack: ['React', 'Tailwind CSS', 'State management'],
      featured: true,
      order: 5,
    },
  ])

  await Hobby.insertMany([
    {
      title: 'UI Design',
      summary:
        'I enjoy exploring layouts, typography, and interface ideas that help me create better frontend experiences.',
      order: 1,
    },
    {
      title: 'Photography',
      summary:
        'I enjoy capturing portraits and city moments, focusing on light, details, and simple compositions.',
      order: 2,
    },
    {
      title: 'Reading',
      summary:
        'I read about design, technology, personal growth, and stories that inspire curiosity.',
      order: 3,
    },
    {
      title: 'Walking & Travel',
      summary:
        'I enjoy exploring new places, discovering details around me, and finding inspiration through travel.',
      order: 4,
    },
  ])

  console.log('Database seeded successfully')
  process.exit(0)
}

seed().catch((error) => {
  console.error('Seed failed:', error)
  process.exit(1)
})
