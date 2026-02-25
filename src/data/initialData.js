export const USERS = [
  { id: 1, name: 'Dr. Admin Singh', email: 'admin@edu.com', password: 'admin123', role: 'admin', avatar: 'AS' },
  { id: 2, name: 'Riya Sharma', email: 'riya@student.com', password: 'student123', role: 'student', avatar: 'RS', enrolledCourses: [1, 2, 3] },
  { id: 3, name: 'Arjun Patel', email: 'arjun@student.com', password: 'student123', role: 'student', avatar: 'AP', enrolledCourses: [1, 4, 5] },
  { id: 4, name: 'Priya Nair', email: 'priya@student.com', password: 'student123', role: 'student', avatar: 'PN', enrolledCourses: [2, 3, 5] },
];

export const COURSES = [
  { id: 1, name: 'Mathematics 101', code: 'MATH101', instructorId: 1, department: 'Mathematics', credits: 4, semester: 'Spring 2026' },
  { id: 2, name: 'Web Development', code: 'CS201', instructorId: 2, department: 'Computer Science', credits: 3, semester: 'Spring 2026' },
  { id: 3, name: 'Data Structures', code: 'CS301', instructorId: 3, department: 'Computer Science', credits: 4, semester: 'Spring 2026' },
  { id: 4, name: 'Machine Learning', code: 'CS401', instructorId: 2, department: 'Computer Science', credits: 3, semester: 'Spring 2026' },
  { id: 5, name: 'Physics Fundamentals', code: 'PHY101', instructorId: 4, department: 'Physics', credits: 4, semester: 'Spring 2026' },
  { id: 6, name: 'Foundations of Software Application Development', code: 'FSAD', instructorId: 5, department: 'Computer Science', credits: 4, semester: 'Spring 2026' },
];

export const INSTRUCTORS = [
  { id: 1, name: 'Dr. Rajesh Kumar', department: 'Mathematics', email: 'r.kumar@edu.com', courses: [1] },
  { id: 2, name: 'Prof. Anita Desai', department: 'Computer Science', email: 'a.desai@edu.com', courses: [2, 4] },
  { id: 3, name: 'Dr. Sanjay Mehta', department: 'Computer Science', email: 's.mehta@edu.com', courses: [3] },
  { id: 4, name: 'Prof. Kavitha Rao', department: 'Physics', email: 'k.rao@edu.com', courses: [5] },
  { id: 5, name: 'Dr. Balajee R M', department: 'Computer Science', email: 'balajee.rm@edu.com', courses: [6] },
];

export const INITIAL_FORMS = [
  {
    id: 4,
    title: 'FSAD Course & Instructor Evaluation – Dr. Balajee R M',
    description: 'Comprehensive feedback on the FSAD course content, teaching methodology, and learning outcomes.',
    type: 'course',
    targetId: 6,
    isActive: true,
    deadline: '2026-03-20',
    createdAt: '2026-02-20',
    questions: [
      { id: 1, text: 'How would you rate the overall quality of the FSAD course?', type: 'rating', required: true },
      { id: 2, text: 'Rate Dr. Balajee R M\'s teaching effectiveness and clarity.', type: 'rating', required: true },
      { id: 3, text: 'How well did the course cover software application design principles?', type: 'rating', required: true },
      { id: 4, text: 'Rate the practical relevance and industry alignment of the course content.', type: 'rating', required: true },
      { id: 5, text: 'How effective were the assignments and projects for learning?', type: 'rating', required: true },
      { id: 6, text: 'Rate the instructor\'s responsiveness to student doubts and queries.', type: 'rating', required: true },
      { id: 7, text: 'Would you recommend this course to other students?', type: 'rating', required: true },
      { id: 8, text: 'What was the most valuable concept or skill you learned?', type: 'text', required: false },
      { id: 9, text: 'What improvements would you suggest for the course?', type: 'text', required: false },
      { id: 10, text: 'Additional feedback or comments:', type: 'text', required: false },
    ],
  },
  {
    id: 1,
    title: 'Course Quality Evaluation – Spring 2026',
    description: 'Share your thoughts on course content, materials and overall quality.',
    type: 'course',
    targetId: 1,
    isActive: true,
    deadline: '2026-03-15',
    createdAt: '2026-02-01',
    questions: [
      { id: 1, text: 'How would you rate the overall course quality?', type: 'rating', required: true },
      { id: 2, text: 'Rate the clarity of course objectives.', type: 'rating', required: true },
      { id: 3, text: 'How useful were the course materials and resources?', type: 'rating', required: true },
      { id: 4, text: 'Rate the difficulty level appropriateness.', type: 'rating', required: true },
      { id: 5, text: 'What did you like most about this course?', type: 'text', required: false },
      { id: 6, text: 'What improvements would you suggest?', type: 'text', required: false },
    ],
  },
  {
    id: 2,
    title: 'Instructor Evaluation – Prof. Anita Desai',
    description: 'Evaluate the teaching quality and effectiveness of the instructor.',
    type: 'instructor',
    targetId: 2,
    isActive: true,
    deadline: '2026-03-15',
    createdAt: '2026-02-01',
    questions: [
      { id: 1, text: 'Rate the instructor\'s knowledge of the subject.', type: 'rating', required: true },
      { id: 2, text: 'How effectively did the instructor explain concepts?', type: 'rating', required: true },
      { id: 3, text: 'Rate the instructor\'s availability for doubts and queries.', type: 'rating', required: true },
      { id: 4, text: 'How engaging were the lectures?', type: 'rating', required: true },
      { id: 5, text: 'Rate the fairness of assessments and grading.', type: 'rating', required: true },
      { id: 6, text: 'Additional comments about the instructor:', type: 'text', required: false },
    ],
  },
  {
    id: 3,
    title: 'Institutional Services Feedback',
    description: 'Provide feedback on library, labs, hostel, and campus facilities.',
    type: 'institution',
    targetId: null,
    isActive: true,
    deadline: '2026-03-30',
    createdAt: '2026-02-05',
    questions: [
      { id: 1, text: 'Rate the quality of library facilities and resources.', type: 'rating', required: true },
      { id: 2, text: 'How would you rate the computer labs and equipment?', type: 'rating', required: true },
      { id: 3, text: 'Rate the campus cleanliness and maintenance.', type: 'rating', required: true },
      { id: 4, text: 'How satisfied are you with the canteen / food services?', type: 'rating', required: true },
      { id: 5, text: 'Rate the administrative staff helpfulness.', type: 'rating', required: true },
      { id: 6, text: 'Suggestions for improving institutional services:', type: 'text', required: false },
    ],
  },
];

export const INITIAL_RESPONSES = [
  {
    id: 1, formId: 1, studentId: 2, submittedAt: '2026-02-10',
    answers: [{ qId: 1, value: 4 }, { qId: 2, value: 5 }, { qId: 3, value: 4 }, { qId: 4, value: 3 }, { qId: 5, value: 'The structured approach and real-world examples were excellent.' }, { qId: 6, value: 'More practice problems would be helpful.' }],
  },
  {
    id: 2, formId: 1, studentId: 3, submittedAt: '2026-02-11',
    answers: [{ qId: 1, value: 5 }, { qId: 2, value: 4 }, { qId: 3, value: 5 }, { qId: 4, value: 4 }, { qId: 5, value: 'Interactive sessions and assignments were very effective.' }, { qId: 6, value: 'Video lectures would be a great addition.' }],
  },
  {
    id: 3, formId: 2, studentId: 2, submittedAt: '2026-02-12',
    answers: [{ qId: 1, value: 5 }, { qId: 2, value: 5 }, { qId: 3, value: 4 }, { qId: 4, value: 5 }, { qId: 5, value: 3 }, { qId: 6, value: 'Best instructor I have had so far!' }],
  },
  {
    id: 4, formId: 2, studentId: 4, submittedAt: '2026-02-13',
    answers: [{ qId: 1, value: 4 }, { qId: 2, value: 4 }, { qId: 3, value: 5 }, { qId: 4, value: 4 }, { qId: 5, value: 4 }, { qId: 6, value: 'Very approachable and knowledgeable.' }],
  },
  {
    id: 5, formId: 3, studentId: 3, submittedAt: '2026-02-14',
    answers: [{ qId: 1, value: 3 }, { qId: 2, value: 4 }, { qId: 3, value: 4 }, { qId: 4, value: 2 }, { qId: 5, value: 3 }, { qId: 6, value: 'Library needs more recent textbooks.' }],
  },
  {
    id: 6, formId: 3, studentId: 4, submittedAt: '2026-02-15',
    answers: [{ qId: 1, value: 4 }, { qId: 2, value: 5 }, { qId: 3, value: 3 }, { qId: 4, value: 3 }, { qId: 5, value: 4 }, { qId: 6, value: 'Labs are well maintained. Cafeteria food quality can improve.' }],
  },
];
