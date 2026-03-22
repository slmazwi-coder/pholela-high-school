// Storage utility — localStorage wrapper (swap with Supabase later)

export interface NewsItem {
  id: string;
  title: string;
  content: string;
  image: string;
  date: string;
}

export interface DocumentItem {
  id: string;
  name: string;
  grade: string;
  subject: string;
  fileData: string; // base64 for demo
  fileName: string;
  uploadDate: string;
}

export interface Application {
  id: string;
  firstName: string;
  lastName: string;
  grade: string;
  dob: string;
  guardianName: string;
  guardianPhone: string;
  guardianEmail: string;
  address: string;
  previousSchool: string;
  status: 'Pending' | 'Reviewed' | 'Accepted' | 'Rejected';
  submittedDate: string;
}

export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  monThu: string;
  friday: string;
  weekend: string;
}

export interface AboutInfo {
  historyParagraphs: string[];
  principalName: string;
  principalTitle: string;
  principalMessage: string[];
}

export interface Activity {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
}

export interface AchieverEntry {
  id: string;
  name: string;
  achievement: string;
  image: string;
}

export interface HallOfFameEntry {
  id: string;
  name: string;
  title: string;
  year: string;
  desc: string;
  image: string;
}

export interface YearResults {
  overall: number;
  bachelor: number;
  bachelorRate: number;
  distinctions: number;
  wrote: number;
  subjects: { subject: string; rate: number }[];
}

// Generic CRUD helpers
function getItems<T>(key: string): T[] {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function setItems<T>(key: string, items: T[]): void {
  localStorage.setItem(key, JSON.stringify(items));
}

function getObject<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function setObject<T>(key: string, obj: T): void {
  localStorage.setItem(key, JSON.stringify(obj));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

// News
const defaultNews: NewsItem[] = [
  {
    id: '1',
    title: "School Job Vacancy",
    date: "March 2026",
    content: "We are looking for dedicated educators to join our team. Please check the notices folder for full details.",
    image: "/Notices/Job Notice.jpg"
  },
  {
    id: '2',
    title: "January 2026 Calendar",
    date: "January 1, 2026",
    content: "The academic calendar for January is now available. Please review all important dates.",
    image: "/Notices/jan calendar.jpg"
  }
];
export const getNews = () => getItems<NewsItem>('admin_news').length ? getItems<NewsItem>('admin_news') : defaultNews;
export const setNews = (items: NewsItem[]) => setItems('admin_news', items);

// Documents
export const getDocuments = () => getItems<DocumentItem>('admin_documents');
export const setDocuments = (items: DocumentItem[]) => setItems('admin_documents', items);

// Applications
export const getApplications = () => getItems<Application>('admin_applications');
export const setApplications = (items: Application[]) => setItems('admin_applications', items);

/// Contact
const defaultContact: ContactInfo = {
  address: 'Bulwer, South Africa',
  phone: '079 368 0426',
  email: 'office@pholelahigh.edu.za',
  monThu: '07:30 - 15:30',
  friday: '07:30 - 13:30',
  weekend: 'Closed',
};
export const getContact = () => getObject<ContactInfo>('admin_contact', defaultContact);
export const setContact = (info: ContactInfo) => setObject('admin_contact', info);

// About
const defaultAbout: AboutInfo = {
  historyParagraphs: [
    'Pholela High School, located in Bulwer, is an institution dedicated to academic excellence and the holistic development of its learners. We pride ourselves on our rich history and our commitment to producing the leaders of tomorrow.',
    'Our school has consistently demonstrated that with hard work and dedication, our students can achieve remarkable results. We focus on providing a conducive learning environment that encourages curiosity and discipline.',
    'As a top-performing school in our circuit, we continue to set high standards for ourselves and our students, ensuring that every learner who passes through our gates is equipped for success.',
  ],
  principalName: 'Principal Sikhakhane',
  principalTitle: 'School Principal',
  principalMessage: [
    'Welcome to Pholela High School. It is with great pride that I lead this institution towards continued success. Our 2025 results are a testament to the dedication of our staff and the commitment of our learners.',
    'We believe in nurturing the potential of every student, providing them with the tools they need to excel academically and socially. Together, we are building a brighter future for our community.',
  ],
};
export const getAbout = () => getObject<AboutInfo>('admin_about', defaultAbout);
export const setAbout = (info: AboutInfo) => setObject('admin_about', info);

// Activities
const defaultActivities: Activity[] = [
  { id: '1', name: 'Soccer', category: 'Sport', description: 'Our soccer teams are known for their skill and competitive spirit in regional leagues.', image: '' },
  { id: '2', name: 'Netball', category: 'Sport', description: 'A popular sport at Pholela, with teams consistently performing well in local tournaments.', image: '' },
  { id: '3', name: 'Athletics', category: 'Sport', description: 'Developing speed and excellence on the track.', image: '' },
  { id: '4', name: 'Cultural Dance', category: 'Culture', description: 'Celebrating our heritage through traditional Zulu dance and music.', image: '' },
  { id: '5', name: 'Choral Music', category: 'Culture', description: 'Our choir is a source of pride, performing at various school and community events.', image: '' }
];
export const getActivities = () => getItems<Activity>('admin_activities').length ? getItems<Activity>('admin_activities') : defaultActivities;
export const setActivities = (items: Activity[]) => setItems('admin_activities', items);

// Achievers by year
export const getAchieversByYear = (year: string) => getItems<AchieverEntry>(`admin_achievers_${year}`);
export const setAchieversByYear = (year: string, items: AchieverEntry[]) => setItems(`admin_achievers_${year}`, items);

// Hall of Fame
const defaultHall: HallOfFameEntry[] = [
  { id: '1', name: 'Top Achiever 2025', title: '7 Distinctions', year: '2025', desc: 'Overall top student at Pholela High School.', image: '' },
  { id: '2', name: 'Science Star', title: '100% in Physics', year: '2025', desc: 'Outstanding achievement in the Sciences.', image: '' },
];
export const getHallOfFame = () => getItems<HallOfFameEntry>('admin_hall_of_fame').length ? getItems<HallOfFameEntry>('admin_hall_of_fame') : defaultHall;
export const setHallOfFame = (items: HallOfFameEntry[]) => setItems('admin_hall_of_fame', items);

// Results by year
const defaultResults: Record<string, YearResults> = {
  "2025": { overall: 90.5, bachelor: 92, bachelorRate: 0, distinctions: 0, wrote: 0, subjects: [] },
  "2024": { overall: 0, bachelor: 0, bachelorRate: 0, distinctions: 0, wrote: 0, subjects: [] },
};
export const getResultsByYear = (year: string) => getObject<YearResults | null>(`admin_results_${year}`, defaultResults[year] || null);
export const setResultsByYear = (year: string, data: YearResults) => setObject(`admin_results_${year}`, data);

// Auth
export const isAuthenticated = () => localStorage.getItem('admin_auth') === 'true';
export const login = (password: string): boolean => {
  if (password === 'pholela2026') {
    localStorage.setItem('admin_auth', 'true');
    return true;
  }
  return false;
};
export const logout = () => localStorage.removeItem('admin_auth');
