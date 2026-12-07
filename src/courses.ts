// The shape of one course.
export interface Course {
  id: number
  title: string
  category: string
  durationMonths: number
  feeKes: number
  description: string
}

// Sample courses for the site.
export const COURSES: Course[] = [
  { id: 1, title: 'AI-Powered Full-Stack Development', category: 'ICT', durationMonths: 6, feeKes: 45000, description: 'Build web apps with React and TypeScript, using AI coding tools the way professional teams do.' },
  { id: 2, title: 'Computer Packages', category: 'ICT', durationMonths: 3, feeKes: 12000, description: 'Word processing, spreadsheets, presentations, email and safe use of the internet.' },
  { id: 3, title: 'Cyber Security Essentials', category: 'ICT', durationMonths: 4, feeKes: 30000, description: 'How attacks work and how to protect accounts, devices and small networks.' },
  { id: 4, title: 'Accounting (CPA Foundation)', category: 'Business', durationMonths: 6, feeKes: 28000, description: 'Book-keeping, financial statements and the basics of business law and tax.' },
  { id: 5, title: 'Digital Marketing', category: 'Business', durationMonths: 3, feeKes: 20000, description: 'Social media, search and email marketing, with a real campaign as the final project.' },
  { id: 6, title: 'Front Office Operations', category: 'Hospitality', durationMonths: 4, feeKes: 22000, description: 'Reception, reservations and guest care for hotels and offices.' },
]
