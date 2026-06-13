export interface Program {
  id: string;
  category: 'tech' | 'vocational';
  title: string;
  description: string;
  longDescription: string;
  duration: string;
  eligibility: string;
  keySkills: string[];
  syllabus: string[];
  careers: string[];
  icon: string;
  accentColor: 'blue' | 'green';
}

export interface Partner {
  name: string;
  category: 'tech' | 'aviation';
  logoType: string;
  bgColor?: string;
  textColor?: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  details: string;
  iconName: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  program: string;
  text: string;
  image: string;
  company?: string;
  role?: string;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  formerCompany: string;
  avatar: string;
  expertise: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  programId: string;
  interestType: 'tech' | 'vocational' | 'general';
  message: string;
  status: 'new' | 'contacted' | 'resolved';
  timestamp: string;
}
