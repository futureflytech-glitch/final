import { Feature, Stat, Testimonial, Mentor } from '../types';

export const featuresData: Feature[] = [
  {
    id: 'oriented-curriculum',
    title: 'Industry-Oriented Curriculum',
    description: 'Skills designed with industry needs in mind.',
    details: 'Our courses are constructed alongside technology and aviation leaders to ensure students pick up practical, current tools. No archaic theory—just tools, designs, and practices deployed in real enterprises today.',
    iconName: 'GraduationCap'
  },
  {
    id: 'hands-on-training',
    title: 'Hands-On Training',
    description: 'Real-world projects, tools & simulations.',
    details: 'Engage in immersive software builds, virtual cabin training, emergency drills, custom customer handling simulations, and sandbox environments to prepare for day-one operational excellence.',
    iconName: 'Briefcase'
  },
  {
    id: 'career-guidance',
    title: 'Career Guidance',
    description: 'Resume building, mock interviews & more.',
    details: 'Receive dedicated mentorship. We conduct resume bootcamps, body language prep, english diction support, mock technical and behavioral loops, and executive profile styling to guarantee high confidence.',
    iconName: 'Users'
  },
  {
    id: 'industry-network',
    title: 'Strong Industry Network',
    description: 'Connections that open doors to your future.',
    details: 'Leverage our exclusive tie-ups with leading regional air routes, local airport operators, luxury resort chains, top technology consulting partners, and startups directly looking for talent pools.',
    iconName: 'TrendingUp'
  }
];

export const statsData: Stat[] = [
  {
    id: 'experts',
    value: '500+',
    label: 'Industry Experts & Trainers',
    description: 'Learn directly from veterans who have designed systems for Google, flown as leads with Air India, or managed service delivery at Marriott.',
    iconName: 'UsersRound'
  },
  {
    id: 'companies',
    value: '100+',
    label: 'Companies in Our Industry Network',
    description: 'Access top hirers across aviation, hospitality, software, and AI engineering services.',
    iconName: 'Building'
  },
  {
    id: 'students',
    value: '1000+',
    label: 'Students Trained & Growing',
    description: 'Our graduates are thriving globally, starting creative careers and securing stable, long-term industry placements.',
    iconName: 'GraduationCap'
  },
  {
    id: 'satisfaction',
    value: '95%',
    label: 'Career Support Satisfaction',
    description: 'Students consistently rate our profile preparation and technical mock interviews among the highest in the country.',
    iconName: 'Award'
  },
  {
    id: 'ready',
    value: 'Career-Ready',
    label: 'Training aligned with real industry requirements.',
    description: 'No filler. Every simulator and project reproduces specific industry requirements so you enter interviews perfectly ready.',
    iconName: 'Briefcase'
  }
];

export const mentorsData: Mentor[] = [
  {
    id: 'm1',
    name: 'Siddharth Sen',
    role: 'Principal AI Architect',
    formerCompany: 'Google India',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=256&h=256&q=80',
    expertise: 'LLMs, PyTorch, Generative AI Models'
  },
  {
    id: 'm2',
    name: 'Captain Rohit Dev',
    role: 'Aviation Safety Consultant',
    formerCompany: 'Air India',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=facearea&facepad=2&w=256&h=256&q=80',
    expertise: 'Flight Operations, Emergency Drills, Runway Standard Rules'
  },
  {
    id: 'm3',
    name: 'Pooja Hegde',
    role: 'In-Flight Experience Manager',
    formerCompany: 'IndiGo Airlines',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=facearea&facepad=2&w=256&h=256&q=80',
    expertise: 'Airline Etiquette, Communication, Passenger Safety'
  },
  {
    id: 'm4',
    name: 'Nisha Singhal',
    role: 'Global Guest Relations Lead',
    formerCompany: 'Taj Hotels & Resorts',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fit=facearea&facepad=2&w=256&h=256&q=80',
    expertise: 'Luxury Hospitality, Service Etiquette, Guest Experience'
  },
  {
    id: 'm5',
    name: 'Amritanshu Kumar',
    role: 'Senior Full-Stack Engineer',
    formerCompany: 'Microsoft',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fit=facearea&facepad=2&w=256&h=256&q=80',
    expertise: 'React, System Scalability, Web Security APIs'
  }
];

export const successStoriesData: Testimonial[] = [
  {
    id: 's1',
    name: 'Aditi Sharma',
    program: 'Cabin Crew Training',
    text: 'I always dreamed of flying, but lacked the confidence for tough airline interview panels. The intensive grooming and mock drills here helped me land my job at IndiGo Airlines on my first attempt! Best decision ever.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'IndiGo Airlines',
    role: 'Cabin Crew Associate'
  },
  {
    id: 's2',
    name: 'Karan Singhania',
    program: 'Artificial Intelligence',
    text: 'The AI program stands out because it is fully hands-on. Creating real transformer blocks and learning deployment pipelines gave me a substantial edge. I secured an AI/ML developer role at a leading tech firm immediately.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'Capgemini',
    role: 'AI Engineer'
  },
  {
    id: 's3',
    name: 'Meenakshi Iyer',
    program: 'Hospitality Services & Front Office',
    text: 'Elegant training and standard concierge etiquette taught here are world-class. Taj Hotels recruited directly from our batch, and I am already managing high-profile guests in New Delhi.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'Taj Hotels & Resorts',
    role: 'Guest Relations Executive'
  },
  {
    id: 's4',
    name: 'Vijay Rathore',
    program: 'Software Development',
    text: 'Before joining, I was struggling with complex web libraries. Future Fly Tech broke coding down into basic principles. My capstone React project was noticed by recruiters, and now I code at a major systems company.',
    image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?fit=facearea&facepad=2&w=256&h=256&q=80',
    company: 'Infosys',
    role: 'Systems Engineer'
  }
];
