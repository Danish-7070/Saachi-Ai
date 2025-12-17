export interface Course {
  id: number;
  title: string;
  instructor: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  duration: string;
  level: string;
  description: string;
  thumbnail: string;
  students: number;
  lessons: number;
  featured: boolean;
}

export const courses: Course[] = [
  {
    id: 1,
    title: "Complete Machine Learning & Data Science Bootcamp",
    instructor: "Dr. Sarah Johnson",
    price: 89.99,
    rating: 4.8,
    reviews: 2453,
    category: "Data Science",
    duration: "42 hours",
    level: "Beginner",
    description: "Master Python for data science and machine learning. Build real-world projects and learn from industry experts. This comprehensive course covers everything from basics to advanced topics including neural networks, deep learning, and AI applications.",
    thumbnail: "https://images.pexels.com/photos/7988079/pexels-photo-7988079.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 15420,
    lessons: 248,
    featured: true
  },
  {
    id: 2,
    title: "Full Stack Web Development Masterclass",
    instructor: "Mike Chen",
    price: 79.99,
    rating: 4.9,
    reviews: 3821,
    category: "Web Development",
    duration: "56 hours",
    level: "Intermediate",
    description: "Learn to build modern web applications using React, Node.js, and MongoDB. From frontend to backend, master the complete web development stack with hands-on projects and real-world scenarios.",
    thumbnail: "https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 24680,
    lessons: 312,
    featured: true
  },
  {
    id: 3,
    title: "UI/UX Design Fundamentals",
    instructor: "Emma Williams",
    price: 59.99,
    rating: 4.7,
    reviews: 1856,
    category: "Design",
    duration: "28 hours",
    level: "Beginner",
    description: "Create beautiful and user-friendly interfaces. Learn design thinking, prototyping, and user research. Master tools like Figma and Adobe XD while building a professional portfolio.",
    thumbnail: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 9340,
    lessons: 156,
    featured: true
  },
  {
    id: 4,
    title: "Digital Marketing Complete Course",
    instructor: "James Anderson",
    price: 69.99,
    rating: 4.6,
    reviews: 2134,
    category: "Marketing",
    duration: "35 hours",
    level: "Beginner",
    description: "Master SEO, social media marketing, email campaigns, and analytics. Learn strategies used by top companies to grow their online presence and drive sales.",
    thumbnail: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 11250,
    lessons: 198,
    featured: false
  },
  {
    id: 5,
    title: "Python Programming for Beginners",
    instructor: "Lisa Martinez",
    price: 49.99,
    rating: 4.8,
    reviews: 4521,
    category: "Programming",
    duration: "32 hours",
    level: "Beginner",
    description: "Start your programming journey with Python. Learn fundamentals, data structures, and build practical projects. Perfect for complete beginners with no coding experience.",
    thumbnail: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 32100,
    lessons: 145,
    featured: false
  },
  {
    id: 6,
    title: "Artificial Intelligence & ChatGPT Mastery",
    instructor: "Dr. Robert Kim",
    price: 94.99,
    rating: 4.9,
    reviews: 1687,
    category: "AI & ML",
    duration: "45 hours",
    level: "Advanced",
    description: "Explore the world of AI, natural language processing, and learn to build intelligent applications. Work with GPT models, understand transformer architecture, and create AI-powered solutions.",
    thumbnail: "https://images.pexels.com/photos/8438918/pexels-photo-8438918.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 8920,
    lessons: 224,
    featured: true
  },
  {
    id: 7,
    title: "Mobile App Development with React Native",
    instructor: "Alex Turner",
    price: 84.99,
    rating: 4.7,
    reviews: 1432,
    category: "Mobile Development",
    duration: "38 hours",
    level: "Intermediate",
    description: "Build cross-platform mobile apps for iOS and Android. Learn React Native, navigation, state management, and deploy apps to app stores.",
    thumbnail: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 7650,
    lessons: 186,
    featured: false
  },
  {
    id: 8,
    title: "Blockchain & Cryptocurrency Essentials",
    instructor: "David Park",
    price: 99.99,
    rating: 4.5,
    reviews: 892,
    category: "Blockchain",
    duration: "30 hours",
    level: "Intermediate",
    description: "Understand blockchain technology, smart contracts, and cryptocurrency. Learn Solidity, build DApps, and explore the future of decentralized applications.",
    thumbnail: "https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 5430,
    lessons: 142,
    featured: false
  },
  {
    id: 9,
    title: "Cybersecurity Fundamentals",
    instructor: "Jennifer Brooks",
    price: 74.99,
    rating: 4.8,
    reviews: 1245,
    category: "IT & Security",
    duration: "40 hours",
    level: "Beginner",
    description: "Learn to protect systems and networks from cyber threats. Master ethical hacking, network security, and security best practices for modern applications.",
    thumbnail: "https://images.pexels.com/photos/5380664/pexels-photo-5380664.jpeg?auto=compress&cs=tinysrgb&w=800",
    students: 10200,
    lessons: 178,
    featured: false
  }
];

export const enrolledCourses = [
  {
    courseId: 1,
    progress: 65,
    lastAccessed: "2024-01-15",
    completedLessons: 161
  },
  {
    courseId: 3,
    progress: 34,
    lastAccessed: "2024-01-14",
    completedLessons: 53
  },
  {
    courseId: 5,
    progress: 89,
    lastAccessed: "2024-01-16",
    completedLessons: 129
  }
];

export const categories = [
  "All",
  "Data Science",
  "Web Development",
  "Design",
  "Marketing",
  "Programming",
  "AI & ML",
  "Mobile Development",
  "Blockchain",
  "IT & Security"
];
