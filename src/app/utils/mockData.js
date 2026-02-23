export const generateMockData = () => {
  const webinars = [
    {
      id: '1',
      title: 'Introduction to Machine Learning',
      description: 'Learn the fundamentals of machine learning, including supervised and unsupervised learning, neural networks, and practical applications. This comprehensive workshop will give you hands-on experience with real-world datasets.',
      category: 'Technology',
      instructor: 'Dr. Sarah Johnson',
      date: '2026-03-15',
      time: '14:00',
      duration: 120,
      seats: 50,
      registeredCount: 32,
      price: 0,
      level: 'Beginner',
      imageUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
      tags: ['AI', 'Machine Learning', 'Python'],
      status: 'upcoming',
      createdAt: '2026-01-10T10:00:00Z'
    },
    {
      id: '2',
      title: 'Advanced Web Development with React',
      description: 'Master advanced React concepts including hooks, context API, performance optimization, and building scalable applications. Perfect for developers looking to level up their React skills.',
      category: 'Technology',
      instructor: 'Michael Chen',
      date: '2026-03-20',
      time: '15:30',
      duration: 90,
      seats: 40,
      registeredCount: 28,
      price: 49,
      level: 'Advanced',
      imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
      tags: ['React', 'JavaScript', 'Web Development'],
      status: 'upcoming',
      createdAt: '2026-01-12T11:00:00Z'
    },
    {
      id: '3',
      title: 'Digital Marketing Strategies 2026',
      description: 'Discover the latest digital marketing trends, SEO best practices, social media strategies, and analytics tools to grow your business online in 2026.',
      category: 'Marketing',
      instructor: 'Emily Rodriguez',
      date: '2026-03-18',
      time: '10:00',
      duration: 60,
      seats: 100,
      registeredCount: 67,
      price: 0,
      level: 'Intermediate',
      imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      tags: ['Marketing', 'SEO', 'Social Media'],
      status: 'upcoming',
      createdAt: '2026-01-15T09:00:00Z'
    },
    {
      id: '4',
      title: 'Financial Planning for Entrepreneurs',
      description: 'Learn essential financial planning strategies, budgeting techniques, investment basics, and tax optimization for entrepreneurs and small business owners.',
      category: 'Business',
      instructor: 'David Thompson',
      date: '2026-03-25',
      time: '16:00',
      duration: 90,
      seats: 60,
      registeredCount: 45,
      price: 79,
      level: 'Intermediate',
      imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
      tags: ['Finance', 'Business', 'Entrepreneurship'],
      status: 'upcoming',
      createdAt: '2026-01-18T14:00:00Z'
    },
    {
      id: '5',
      title: 'UX/UI Design Masterclass',
      description: 'Comprehensive guide to user experience and interface design. Learn design thinking, wireframing, prototyping, and creating delightful user experiences.',
      category: 'Design',
      instructor: 'Jessica Wang',
      date: '2026-03-22',
      time: '13:00',
      duration: 120,
      seats: 35,
      registeredCount: 30,
      price: 99,
      level: 'Advanced',
      imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
      tags: ['UX', 'UI', 'Design', 'Figma'],
      status: 'upcoming',
      createdAt: '2026-01-20T12:00:00Z'
    },
    {
      id: '6',
      title: 'Data Science with Python',
      description: 'Explore data science fundamentals using Python. Cover pandas, numpy, matplotlib, and machine learning libraries for data analysis and visualization.',
      category: 'Technology',
      instructor: 'Dr. Robert Kim',
      date: '2026-03-28',
      time: '11:00',
      duration: 150,
      seats: 45,
      registeredCount: 38,
      price: 0,
      level: 'Intermediate',
      imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      tags: ['Python', 'Data Science', 'Analytics'],
      status: 'upcoming',
      createdAt: '2026-01-22T10:00:00Z'
    }
  ];

  const users = [
    {
      id: 'admin1',
      name: 'Admin User',
      email: 'admin@eduweb.com',
      password: 'admin123',
      role: 'admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      createdAt: '2026-01-01T00:00:00Z'
    },
    {
      id: 'user1',
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      role: 'user',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
      phone: '+1-555-0101',
      bio: 'Passionate learner interested in technology and business.',
      createdAt: '2026-01-05T00:00:00Z'
    },
    {
      id: 'user2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      password: 'user123',
      role: 'user',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
      phone: '+1-555-0102',
      bio: 'Marketing professional looking to expand my skills.',
      createdAt: '2026-01-06T00:00:00Z'
    },
    {
      id: 'user3',
      name: 'Alex Kumar',
      email: 'alex@example.com',
      password: 'user123',
      role: 'user',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
      phone: '+1-555-0103',
      bio: 'Designer and developer exploring new opportunities.',
      createdAt: '2026-01-07T00:00:00Z'
    }
  ];

  const registrations = [
    {
      id: 'reg1',
      userId: 'user1',
      webinarId: '1',
      status: 'confirmed',
      registeredAt: '2026-02-01T10:00:00Z'
    },
    {
      id: 'reg2',
      userId: 'user1',
      webinarId: '3',
      status: 'confirmed',
      registeredAt: '2026-02-02T11:00:00Z'
    },
    {
      id: 'reg3',
      userId: 'user2',
      webinarId: '2',
      status: 'confirmed',
      registeredAt: '2026-02-03T09:00:00Z'
    },
    {
      id: 'reg4',
      userId: 'user2',
      webinarId: '5',
      status: 'confirmed',
      registeredAt: '2026-02-04T14:00:00Z'
    },
    {
      id: 'reg5',
      userId: 'user3',
      webinarId: '4',
      status: 'confirmed',
      registeredAt: '2026-02-05T16:00:00Z'
    }
  ];

  const resources = [
    {
      id: 'res1',
      webinarId: '1',
      title: 'Machine Learning Slides',
      type: 'PDF',
      fileSize: '2.4 MB',
      description: 'Comprehensive slides covering ML fundamentals and algorithms',
      uploadedAt: '2026-01-10T12:00:00Z',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res2',
      webinarId: '1',
      title: 'Python Code Examples',
      type: 'ZIP',
      fileSize: '1.8 MB',
      description: 'Sample code and notebooks for machine learning exercises',
      uploadedAt: '2026-01-10T12:30:00Z',
      url: 'https://github.com/python/cpython/archive/refs/heads/main.zip'
    },
    {
      id: 'res3',
      webinarId: '2',
      title: 'React Best Practices Guide',
      type: 'PDF',
      fileSize: '3.2 MB',
      description: 'Complete guide to writing clean and efficient React code',
      uploadedAt: '2026-01-12T13:00:00Z',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res4',
      webinarId: '3',
      title: 'Digital Marketing Checklist',
      type: 'PDF',
      fileSize: '1.1 MB',
      description: 'Essential checklist for digital marketing campaigns',
      uploadedAt: '2026-01-15T10:00:00Z',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res5',
      webinarId: '5',
      title: 'Figma Design System Template',
      type: 'DOCUMENT',
      fileSize: '5.6 MB',
      description: 'Reusable design system components and guidelines',
      uploadedAt: '2026-01-20T14:00:00Z',
      url: 'https://www.figma.com/community'
    },
    {
      id: 'res6',
      webinarId: '6',
      title: 'Data Science Cheat Sheet',
      type: 'PDF',
      fileSize: '0.9 MB',
      description: 'Quick reference for pandas, numpy, and matplotlib',
      uploadedAt: '2026-01-22T11:00:00Z',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
    },
    {
      id: 'res7',
      webinarId: '4',
      title: 'Financial Planning Spreadsheet',
      type: 'DOCUMENT',
      fileSize: '0.5 MB',
      description: 'Excel template for business financial planning',
      uploadedAt: '2026-01-18T15:00:00Z',
      url: 'https://docs.google.com/spreadsheets'
    },
    {
      id: 'res8',
      webinarId: '2',
      title: 'React Video Tutorial',
      type: 'VIDEO',
      fileSize: '45.3 MB',
      description: 'Advanced React patterns and techniques video walkthrough',
      uploadedAt: '2026-01-12T14:00:00Z',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'
    }
  ];

  return { webinars, users, registrations, resources };
};