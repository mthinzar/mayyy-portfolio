// Achievements shown as cards + pop-ups on the Achievements page.
// Replace "20XX" and the "Add …" placeholders with your real details.
export const ACHIEVEMENTS = [
  {
    id: 'brainhack',
    title: 'BrainHack',
    category: 'Competitions',
    eyebrow: 'Competition · 1st Runner-Up',
    photo: 'photo-brainhack.jpg',
    featured: true,
    facts: [
      ['AWARD', '1st Runner-Up'],
      ['YEAR', '2026'],
      ['ORGANISER', 'Add organiser'],
    ],
    text: 'Achieved 1st Runner-Up in BrainHack alongside my team. Through collaboration, creative problem-solving and determination, we tackled challenges and turned our ideas into solutions. The experience strengthened my teamwork, adaptability and ability to perform under pressure.',
    contribution: 'Add what you specifically did for the team',
    skills: ['Teamwork', 'Problem Solving', 'Adaptability'],
  },
  {
    id: 'tech4good',
    title: 'Tech4Good',
    subtitle: 'NTU College of Computing and Data Science',
    category: 'Competitions',
    eyebrow: 'Competition',
    photo: null,
    facts: [
      ['ROLE', 'Participant'],
      ['ORGANISER', 'NTU College of Computing and Data Science'],
      ['YEAR', '20XX'],
    ],
    text: 'Took part in a competition organised by NTU’s College of Computing and Data Science, gaining exposure to technical challenges and new approaches to problem-solving. It pushed me beyond my comfort zone and sharpened my critical thinking.',
    contribution: 'Add what you built or contributed',
    skills: ['Teamwork', 'Problem Solving', 'Critical Thinking'],
  },
  {
    id: 'soi-club',
    title: 'School of Infocomm (SOI) Club',
    category: 'Leadership',
    eyebrow: 'Leadership',
    photo: 'photo-soi-club.jpg',
    facts: [
      ['ROLE', 'Vice President'],
      ['ORGANISATION', 'School of Infocomm Club, Republic Polytechnic'],
      ['YEAR', '20XX'],
    ],
    text: 'Worked closely with fellow student leaders to create engaging experiences for students, developing my leadership, communication, teamwork and event management skills.',
    contribution: 'Supported the planning and organisation of student activities and events.',
    skills: ['Leadership', 'Communication', 'Event Management'],
  },
];

// Cards on the "Spin the Arc" wheel, in order.
// kind: 'award' = typographic card, 'photo' = picture card.
export const ARC_CARDS = [
  { kind: 'award', label: 'CERTIFICATION', big: 'L1', sub: 'Peer Support Level 1' },
  { kind: 'photo', label: 'LECTURE THEATRE', title: 'With my batch', photo: 'moment-with-my-batch.jpg' },
  { kind: 'award', label: 'HONOUR ROLL', big: 'Y1·S1', sub: "Director's Roll of Honour" },
  { kind: 'photo', label: 'SOI CLUB', title: 'School of Infocomm', photo: 'moment-school-of-infocomm.jpg' },
  { kind: 'award', label: 'COMPETITION', big: 'T4G', sub: 'Tech4Good Participant', tone: 'gold' },
  { kind: 'photo', label: 'SPORTS HALL', title: 'Group photo', photo: 'moment-group-photo.jpg' },
  { kind: 'award', label: 'HONOUR ROLL', big: 'Y1·S2', sub: "Director's Roll of Honour" },
  { kind: 'photo', label: 'BRAINHACK 2026', title: '1st Runner-Up', photo: 'photo-brainhack.jpg' },
  { kind: 'photo', label: 'SOI CLUB', title: 'Vice President', photo: 'photo-soi-club.jpg' },
  { kind: 'photo', label: 'IN THE LAB', title: 'Lab day', photo: 'moment-lab-day.jpg' },
  { kind: 'award', label: 'HONOUR ROLL', big: 'Y2·S1', sub: "Director's Roll of Honour" },
  { kind: 'photo', label: 'CYBERQUEST', title: 'Cyber Escape Room', photo: 'moment-cyber-escape-room.jpg' },
  { kind: 'award', label: 'ACADEMIC', big: '3.85', sub: 'Cumulative GPA', tone: 'dark' },
  { kind: 'photo', label: 'ON STAGE', title: 'Team night', photo: null },
  { kind: 'award', label: 'CERTIFICATION', big: 'L2', sub: 'Peer Support Level 2' },
  { kind: 'photo', label: 'HALLOWEEN', title: 'Costume day', photo: 'moment-costume-day.jpg' },
  { kind: 'photo', label: 'AUDITORIUM', title: 'With our lecturers', photo: null },
];
