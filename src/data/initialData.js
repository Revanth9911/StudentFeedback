export const USERS = [
  { id: 1, name: 'Dr. Admin Singh', email: 'rajesh.singh.2025@university.edu', password: 'admin123', role: 'admin', avatar: 'AS', department: 'Academic Affairs' },
  { id: 2, name: 'Riya Sharma', email: 'riya.sharma.21060145@student.university.edu', password: 'student123', role: 'student', avatar: 'RS', enrolledCourses: [1, 2, 3], rollNumber: '21060145' },
  { id: 3, name: 'Arjun Patel', email: 'arjun.patel.21060089@student.university.edu', password: 'student123', role: 'student', avatar: 'AP', enrolledCourses: [1, 4, 5], rollNumber: '21060089' },
  { id: 4, name: 'Priya Nair', email: 'priya.nair.21060234@student.university.edu', password: 'student123', role: 'student', avatar: 'PN', enrolledCourses: [2, 3, 5], rollNumber: '21060234' },
  { id: 5, name: 'Vikram Singh', email: 'vikram.singh.21060156@student.university.edu', password: 'student123', role: 'student', avatar: 'VS', enrolledCourses: [1, 2, 4], rollNumber: '21060156' },
  { id: 6, name: 'Anjali Verma', email: 'anjali.verma.21060267@student.university.edu', password: 'student123', role: 'student', avatar: 'AV', enrolledCourses: [3, 5, 6], rollNumber: '21060267' },
];

export const COURSES = [
  { id: 1, name: 'Mathematics 101', code: 'MATH101', instructorId: 1, department: 'Mathematics', credits: 4, semester: 'Spring 2026', capacity: 50, enrolled: 48 },
  { id: 2, name: 'Web Development', code: 'CS201', instructorId: 2, department: 'Computer Science', credits: 3, semester: 'Spring 2026', capacity: 40, enrolled: 38 },
  { id: 3, name: 'Data Structures', code: 'CS301', instructorId: 3, department: 'Computer Science', credits: 4, semester: 'Spring 2026', capacity: 45, enrolled: 42 },
  { id: 4, name: 'Machine Learning', code: 'CS401', instructorId: 2, department: 'Computer Science', credits: 3, semester: 'Spring 2026', capacity: 35, enrolled: 32 },
  { id: 5, name: 'Physics Fundamentals', code: 'PHY101', instructorId: 4, department: 'Physics', credits: 4, semester: 'Spring 2026', capacity: 50, enrolled: 46 },
  { id: 6, name: 'Foundations of Software Application Development', code: 'FSAD', instructorId: 5, department: 'Computer Science', credits: 4, semester: 'Spring 2026', capacity: 55, enrolled: 52 },
];

export const INSTRUCTORS = [
  { id: 1, name: 'Dr. Rajesh Kumar', department: 'Mathematics', email: 'r.kumar.2012@university.edu', courses: [1], phone: '+91-9876543210', office: 'Math Building - 301' },
  { id: 2, name: 'Prof. Anita Desai', department: 'Computer Science', email: 'a.desai.2008@university.edu', courses: [2, 4], phone: '+91-9876543211', office: 'CS Building - 205' },
  { id: 3, name: 'Dr. Sanjay Mehta', department: 'Computer Science', email: 's.mehta.2010@university.edu', courses: [3], phone: '+91-9876543212', office: 'CS Building - 210' },
  { id: 4, name: 'Prof. Kavitha Rao', department: 'Physics', email: 'k.rao.2009@university.edu', courses: [5], phone: '+91-9876543213', office: 'Physics Building - 105' },
  { id: 5, name: 'Dr. Balajee R M', department: 'Computer Science', email: 'balajee.rm.2007@university.edu', courses: [6], phone: '+91-9876543214', office: 'CS Building - 215' },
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
    allowAnonymous: true,
    category: 'Teaching Effectiveness',
    priority: 'high',
    questions: [
      { id: 1, text: 'How would you rate the overall quality of the FSAD course?', type: 'rating', required: true, category: 'Course Content' },
      { id: 2, text: 'Rate Dr. Balajee R M\'s teaching effectiveness and clarity.', type: 'rating', required: true, category: 'Instructor Performance' },
      { id: 3, text: 'How well did the course cover software application design principles?', type: 'rating', required: true, category: 'Course Coverage' },
      { id: 4, text: 'Rate the practical relevance and industry alignment of the course content.', type: 'rating', required: true, category: 'Industry Relevance' },
      { id: 5, text: 'How effective were the assignments and projects for learning?', type: 'rating', required: true, category: 'Learning Methods' },
      { id: 6, text: 'Rate the instructor\'s responsiveness to student doubts and queries.', type: 'rating', required: true, category: 'Instructor Availability' },
      { id: 7, text: 'Would you recommend this course to other students?', type: 'rating', required: true, category: 'Recommendations' },
      { id: 8, text: 'What was the most valuable concept or skill you learned?', type: 'text', required: false, category: 'Strengths' },
      { id: 9, text: 'What improvements would you suggest for the course?', type: 'text', required: false, category: 'Improvements' },
      { id: 10, text: 'How would you rate the difficulty level of this course?', type: 'rating', required: false, category: 'Difficulty Assessment' },
      { id: 11, text: 'Additional feedback or comments:', type: 'text', required: false, category: 'Additional Comments' },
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
    allowAnonymous: true,
    category: 'Course Evaluation',
    priority: 'medium',
    questions: [
      { id: 1, text: 'How would you rate the overall course quality?', type: 'rating', required: true, category: 'Overall Quality' },
      { id: 2, text: 'Rate the clarity of course objectives.', type: 'rating', required: true, category: 'Course Structure' },
      { id: 3, text: 'How useful were the course materials and resources?', type: 'rating', required: true, category: 'Resources' },
      { id: 4, text: 'Rate the difficulty level appropriateness.', type: 'rating', required: true, category: 'Difficulty' },
      { id: 5, text: 'What did you like most about this course?', type: 'text', required: false, category: 'Strengths' },
      { id: 6, text: 'What improvements would you suggest?', type: 'text', required: false, category: 'Improvements' },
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
    allowAnonymous: true,
    category: 'Instructor Performance',
    priority: 'high',
    questions: [
      { id: 1, text: 'Rate the instructor\'s knowledge of the subject.', type: 'rating', required: true, category: 'Subject Knowledge' },
      { id: 2, text: 'How effectively did the instructor explain concepts?', type: 'rating', required: true, category: 'Teaching Clarity' },
      { id: 3, text: 'Rate the instructor\'s availability for doubts and queries.', type: 'rating', required: true, category: 'Accessibility' },
      { id: 4, text: 'How engaging were the lectures?', type: 'rating', required: true, category: 'Engagement' },
      { id: 5, text: 'Rate the fairness of assessments and grading.', type: 'rating', required: true, category: 'Assessment Fairness' },
      { id: 6, text: 'Additional comments about the instructor:', type: 'text', required: false, category: 'Additional Comments' },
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
    allowAnonymous: true,
    category: 'Infrastructure Services',
    priority: 'medium',
    questions: [
      { id: 1, text: 'Rate the quality of library facilities and resources.', type: 'rating', required: true, category: 'Library Services' },
      { id: 2, text: 'How would you rate the computer labs and equipment?', type: 'rating', required: true, category: 'Lab Facilities' },
      { id: 3, text: 'Rate the campus cleanliness and maintenance.', type: 'rating', required: true, category: 'Campus Maintenance' },
      { id: 4, text: 'How satisfied are you with the canteen / food services?', type: 'rating', required: true, category: 'Food Services' },
      { id: 5, text: 'Rate the administrative staff helpfulness.', type: 'rating', required: true, category: 'Administration' },
      { id: 6, text: 'Suggestions for improving institutional services:', type: 'text', required: false, category: 'Suggestions' },
    ],
  },
  {
    id: 5,
    title: 'Advanced Feedback Survey',
    description: 'Comprehensive survey with multiple question formats.',
    type: 'course',
    targetId: 1,
    isActive: true,
    deadline: '2026-04-15',
    createdAt: '2026-02-20',
    allowAnonymous: true,
    category: 'Comprehensive Evaluation',
    priority: 'high',
    questions: [
      { id: 1, text: 'How likely are you to recommend this course to other students?', type: 'nps', required: true, category: 'Recommendations' },
      { id: 2, text: 'Which topics were most valuable? (Select all that apply)', type: 'checkbox', required: false, category: 'Content Feedback', options: ['Problem Solving', 'Theory & Concepts', 'Practical Applications', 'Case Studies', 'Hands-on Projects'] },
      { id: 3, text: 'The course content met my expectations.', type: 'likert', required: true, category: 'Expectations', options: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] },
      { id: 4, text: 'Course workload and difficulty level (0 = Too Easy, 100 = Too Hard)', type: 'range', required: true, category: 'Difficulty', min: 0, max: 100, step: 10, minLabel: 'Too Easy', maxLabel: 'Too Hard' },
      { id: 5, text: 'What is your primary reason for taking this course?', type: 'multiple_choice', required: true, category: 'Motivation', options: ['Career advancement', 'Prerequisite requirement', 'Interest in subject', 'GPA improvement', 'Other'] },
      { id: 6, text: 'Additional suggestions or feedback:', type: 'text', required: false, category: 'Comments' },
    ],
  },
];

export const INITIAL_RESPONSES = [
  // Form 1 - Mathematics 101 Course Evaluation
  {
    id: 1, formId: 1, studentId: 2, submittedAt: '2026-02-10', isAnonymous: false, timeSpent: 285,
    answers: [{ qId: 1, value: 4 }, { qId: 2, value: 5 }, { qId: 3, value: 4 }, { qId: 4, value: 3 }, { qId: 5, value: 'The structured approach and real-world examples were excellent.' }, { qId: 6, value: 'More practice problems would be helpful.' }],
  },
  {
    id: 2, formId: 1, studentId: 3, submittedAt: '2026-02-11', isAnonymous: false, timeSpent: 312,
    answers: [{ qId: 1, value: 5 }, { qId: 2, value: 4 }, { qId: 3, value: 5 }, { qId: 4, value: 4 }, { qId: 5, value: 'Interactive sessions and assignments were very effective.' }, { qId: 6, value: 'Video lectures would be a great addition.' }],
  },
  {
    id: 3, formId: 1, studentId: 5, submittedAt: '2026-02-11', isAnonymous: true, timeSpent: 198,
    answers: [{ qId: 1, value: 3 }, { qId: 2, value: 3 }, { qId: 3, value: 3 }, { qId: 4, value: 3 }, { qId: 5, value: 'Content is somewhat relevant but needs more depth.' }, { qId: 6, value: 'Improve course structure and pacing.' }],
  },
  // Form 2 - Instructor Evaluation (Prof. Anita Desai)
  {
    id: 4, formId: 2, studentId: 2, submittedAt: '2026-02-12', isAnonymous: false, timeSpent: 215,
    answers: [{ qId: 1, value: 5 }, { qId: 2, value: 5 }, { qId: 3, value: 4 }, { qId: 4, value: 5 }, { qId: 5, value: 4 }, { qId: 6, value: 'Best instructor I have had so far!' }],
  },
  {
    id: 5, formId: 2, studentId: 3, submittedAt: '2026-02-13', isAnonymous: false, timeSpent: 187,
    answers: [{ qId: 1, value: 4 }, { qId: 2, value: 4 }, { qId: 3, value: 5 }, { qId: 4, value: 4 }, { qId: 5, value: 4 }, { qId: 6, value: 'Very approachable and knowledgeable.' }],
  },
  {
    id: 6, formId: 2, studentId: 5, submittedAt: '2026-02-13', isAnonymous: true, timeSpent: 156,
    answers: [{ qId: 1, value: 5 }, { qId: 2, value: 5 }, { qId: 3, value: 5 }, { qId: 4, value: 5 }, { qId: 5, value: 5 }, { qId: 6, value: 'Outstanding instructor and teaching style!' }],
  },
  // Form 3 - Institutional Services
  {
    id: 7, formId: 3, studentId: 2, submittedAt: '2026-02-14', isAnonymous: true, timeSpent: 234,
    answers: [{ qId: 1, value: 3 }, { qId: 2, value: 4 }, { qId: 3, value: 4 }, { qId: 4, value: 2 }, { qId: 5, value: 3 }, { qId: 6, value: 'Library needs more recent textbooks and journals.' }],
  },
  {
    id: 8, formId: 3, studentId: 3, submittedAt: '2026-02-15', isAnonymous: false, timeSpent: 267,
    answers: [{ qId: 1, value: 4 }, { qId: 2, value: 5 }, { qId: 3, value: 3 }, { qId: 4, value: 3 }, { qId: 5, value: 4 }, { qId: 6, value: 'Labs are well maintained. Cafeteria food quality can improve.' }],
  },
  {
    id: 9, formId: 3, studentId: 5, submittedAt: '2026-02-15', isAnonymous: true, timeSpent: 198,
    answers: [{ qId: 1, value: 4 }, { qId: 2, value: 4 }, { qId: 3, value: 4 }, { qId: 4, value: 4 }, { qId: 5, value: 4 }, { qId: 6, value: 'Overall services are good but need some improvements in hygiene.' }],
  },
  // Form 4 - FSAD Course & Instructor Evaluation
  {
    id: 10, formId: 4, studentId: 3, submittedAt: '2026-02-16', isAnonymous: false, timeSpent: 312,
    answers: [{ qId: 1, value: 5 }, { qId: 2, value: 5 }, { qId: 3, value: 5 }, { qId: 4, value: 4 }, { qId: 5, value: 5 }, { qId: 6, value: 5 }, { qId: 7, value: 5 }, { qId: 8, value: 'Design patterns and practical coding standards were the most valuable.' }, { qId: 9, value: 'Nothing much, excellent course overall.' }, { qId: 10, value: 4 }, { qId: 11, value: 'Dr. Balajee is an exceptional instructor!' }],
  },
  {
    id: 11, formId: 4, studentId: 5, submittedAt: '2026-02-16', isAnonymous: true, timeSpent: 289,
    answers: [{ qId: 1, value: 4 }, { qId: 2, value: 4 }, { qId: 3, value: 4 }, { qId: 4, value: 3 }, { qId: 5, value: 4 }, { qId: 6, value: 4 }, { qId: 7, value: 4 }, { qId: 8, value: 'Understanding of software architecture and best practices.' }, { qId: 9, value: 'More real-world industry projects would be beneficial.' }, { qId: 10, value: 3 }, { qId: 11, value: 'Good course, would recommend.' }],
  },
  {
    id: 12, formId: 4, studentId: 6, submittedAt: '2026-02-17', isAnonymous: false, timeSpent: 276,
    answers: [{ qId: 1, value: 5 }, { qId: 2, value: 5 }, { qId: 3, value: 5 }, { qId: 4, value: 5 }, { qId: 5, value: 5 }, { qId: 6, value: 5 }, { qId: 7, value: 5 }, { qId: 8, value: 'All concepts were valuable and well-taught.' }, { qId: 9, value: 'Perhaps add more debugging techniques.' }, { qId: 10, value: 4 }, { qId: 11, value: 'Highly recommend for all CS students.' }],
  },
];
