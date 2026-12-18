export const profile = {
  name: 'Patan Habeebulla',
  brand: 'HABEEBULLA',
  title: 'Frontend Developer | React.js Developer | Aspiring Full-Stack Developer | GenAI Enthusiast',
  location: 'India',
  email: 'habibullap2003@gmail.com',
  phone: '+91 9705769547',
  github: 'https://github.com/habibullap2003-sys',
  linkedin: 'https://linkedin.com/in/patan-habeebulla',
  resume: '/resume.pdf',
};

const profilePhotoFiles = import.meta.glob('../assets/profile-photo.webp', { eager: true, import: 'default', query: '?url' });
export const profilePhoto = Object.values(profilePhotoFiles)[0] ?? null;

export const education = [
  { qualification: 'B.Tech Chemical Engineering', institution: 'Jawaharlal Nehru Technological University Anantapur (JNTUA)', period: '2022–2026' },
  { qualification: 'Intermediate (MPC)', institution: 'Suvarna Bharathi Junior College, Hindupur, Andhra Pradesh', period: '2019–2021' },
  { qualification: 'SSC', institution: 'Zilla Parishad High School, Chilamathur', period: '2019' },
];
