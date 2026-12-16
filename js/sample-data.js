/* sample-data.js — realistic demo rows for every module.
   All amounts are PKR. Marks out of 100 per subject. */
const SampleData = (() => {
  let seq = 100;
  const id = () => ++seq;
  const pick = (arr, i) => arr[i % arr.length];
  const names = ['Ayesha Khan', 'Bilal Ahmed', 'Fatima Noor', 'Hamza Tariq', 'Zainab Ali',
    'Usman Raza', 'Maryam Saeed', 'Ali Hassan', 'Hira Shah', 'Omar Farooq',
    'Sana Malik', 'Ibrahim Jan', 'Noor Fatima', 'Ahmed Nawaz', 'Amna Qureshi'];
  const classes = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'];
  const sections = ['A', 'B'];
  const subjects = ['Mathematics', 'English', 'Science', 'Urdu', 'Computer'];
  const teachers = ['Mr. Saleem', 'Ms. Kausar', 'Mr. Naveed', 'Ms. Rukhsana', 'Mr. Tahir'];

  function build() {
    const students = names.map((n, i) => ({
      id: id(), name: n, class: pick(classes, i), section: pick(sections, i),
      rollNo: 'R-' + (101 + i), guardian: 'Guardian of ' + n,
      phone: '0300-12' + (3400 + i), status: 'active', admitted: '2024-04-01'
    }));

    const parents = students.slice(0, 8).map((s, i) => ({
      id: id(), name: 'Mr./Ms. ' + s.name.split(' ')[1], student: s.name,
      phone: s.phone, relation: pick(['father', 'mother'], i)
    }));

    const admissions = [
      { id: id(), applicant: 'Kashif Iqbal', class: 'Class 6', date: '2025-03-02', status: 'pending' },
      { id: id(), applicant: 'Rida Aslam', class: 'Class 9', date: '2025-03-04', status: 'approved' },
      { id: id(), applicant: 'Tariq Mehmood', class: 'Class 8', date: '2025-03-05', status: 'pending' }
    ];

    const classRows = classes.map((c, i) => ({
      id: id(), name: c, sections: pick(sections, i) + ',' + pick(sections, i + 1),
      classTeacher: pick(teachers, i), room: 'Room ' + (10 + i)
    }));

    const subjectRows = subjects.map((s, i) => ({
      id: id(), name: s, class: pick(classes, i), teacher: pick(teachers, i)
    }));

    const teacherRows = teachers.map((t, i) => ({
      id: id(), name: t, subject: pick(subjects, i), phone: '0301-99' + (1200 + i),
      salary: 45000 + i * 5000, status: 'active'
    }));

    const timetable = [];
    const days = ['Monday', 'Tuesday', 'Wednesday'];
    days.forEach((day, di) => {
      for (let p = 1; p <= 4; p++) {
        timetable.push({ id: id(), class: 'Class 6', day, period: 'P' + p,
          subject: pick(subjects, di + p), teacher: pick(teachers, di + p) });
      }
    });

    const today = new Date().toISOString().slice(0, 10);
    const studentAttendance = students.slice(0, 10).map((s, i) => ({
      id: id(), date: today, student: s.name, class: s.class,
      status: i % 5 === 0 ? 'absent' : (i % 7 === 0 ? 'late' : 'present')
    }));

    const staffAttendance = teacherRows.map((t, i) => ({
      id: id(), date: today, staff: t.name, status: i === 2 ? 'absent' : 'present'
    }));

    const homework = [
      { id: id(), class: 'Class 6', subject: 'Mathematics', title: 'Exercise 4.2, Q1–Q10', due: '2025-03-10' },
      { id: id(), class: 'Class 9', subject: 'Science', title: 'Chapter 3 summary', due: '2025-03-09' }
    ];

    const exams = [
      { id: id(), name: 'Mid Term 2025', class: 'Class 6', date: '2025-03-15', totalMarks: 100 },
      { id: id(), name: 'Mid Term 2025', class: 'Class 9', date: '2025-03-16', totalMarks: 100 }
    ];

    const marks = [];
    students.slice(0, 6).forEach((s, si) => {
      subjects.slice(0, 3).forEach((sub, sj) => {
        marks.push({ id: id(), exam: 'Mid Term 2025', student: s.name, class: s.class,
          subject: sub, marks: 55 + ((si * 7 + sj * 11) % 40), total: 100 });
      });
    });

    const feeStructures = classes.map((c, i) => ({
      id: id(), class: c, admissionFee: 5000, monthlyFee: 3500 + i * 250
    }));

    const feeChallans = students.slice(0, 8).map((s, i) => ({
      id: id(), student: s.name, class: s.class, month: '2025-03',
      amount: 3500 + i * 250, status: i < 5 ? 'paid' : 'unpaid'
    }));

    const feePayments = feeChallans.filter(c => c.status === 'paid').map((c, i) => ({
      id: id(), challan: '#' + c.id + ' (' + c.student + ')', amount: c.amount,
      date: '2025-03-0' + (i + 1), method: pick(['cash', 'bank', 'online'], i), status: 'paid'
    }));

    const scholarships = [
      { id: id(), student: students[5].name, type: 'merit', percent: 25, status: 'approved' },
      { id: id(), student: students[9].name, type: 'need-based', percent: 50, status: 'pending' }
    ];

    const library = [
      { id: id(), title: 'Concise Physics', author: 'S. L. Arora', copies: 5, available: 3 },
      { id: id(), title: 'Oxford English Grammar', author: 'Sidney Greenbaum', copies: 4, available: 4 },
      { id: id(), title: 'Urdu Adab ki Tareekh', author: 'Jamil Jalibi', copies: 2, available: 1 }
    ];

    const transport = [
      { id: id(), route: 'Route 1 — Gulberg', vehicle: 'LEA-2231', capacity: 30, students: 24 },
      { id: id(), route: 'Route 2 — Model Town', vehicle: 'LEB-8890', capacity: 30, students: 19 }
    ];

    const hostel = [
      { id: id(), room: 'H-101', capacity: 4, occupants: 3, warden: 'Mr. Naveed' },
      { id: id(), room: 'H-102', capacity: 4, occupants: 4, warden: 'Mr. Naveed' }
    ];

    const certificates = [
      { id: id(), student: students[0].name, type: 'character certificate', date: '2025-02-20' }
    ];

    const events = [
      { id: id(), title: 'Parent–teacher meeting', date: '2025-03-12', audience: 'parents' },
      { id: id(), title: 'Annual sports day', date: '2025-03-25', audience: 'all' }
    ];

    const expenses = [
      { id: id(), title: 'Electricity bill', category: 'utilities', amount: 42000, date: '2025-03-01', status: 'paid' },
      { id: id(), title: 'Lab equipment', category: 'academic', amount: 25000, date: '2025-03-03', status: 'paid' }
    ];

    const payroll = teacherRows.map((t, i) => ({
      id: id(), staff: t.name, month: '2025-03', amount: t.salary,
      date: '2025-03-01', status: i < 3 ? 'paid' : 'pending'
    }));

    const users = [
      { id: id(), name: 'Admin User', role: 'admin', email: 'admin@school.pk', status: 'active' },
      { id: id(), name: 'Ms. Kausar', role: 'teacher', email: 'kausar@school.pk', status: 'active' },
      { id: id(), name: 'Ayesha Khan', role: 'student', email: 'ayesha@school.pk', status: 'active' }
    ];

    const branches = [
      { id: id(), name: 'Main Campus', city: 'Lahore', phone: '042-111-222', status: 'active' },
      { id: id(), name: 'North Campus', city: 'Islamabad', phone: '051-333-444', status: 'active' }
    ];

    const settings = [
      { id: id(), key: 'schoolName', value: 'City Public School' },
      { id: id(), key: 'feeDueDay', value: '10' }
    ];

    const notifications = [
      { id: id(), title: 'Fee challans for March are ready', audience: 'parents', date: today }
    ];

    const messages = [
      { id: id(), name: 'Sadia Rehman', email: 'sadia@example.pk', subject: 'Admission query', message: 'Is Class 3 admission open?', date: '2025-03-05' }
    ];

    const tenants = [
      { id: id(), name: 'City Public School', plan: 'School plan', status: 'active', since: '2025-01-10' }
    ];

    const plans = [
      { id: id(), name: 'School plan', price: 6000, period: 'month', features: 'All modules; unlimited students' }
    ];

    const subscriptions = [
      { id: id(), tenant: 'City Public School', plan: 'School plan', start: '2025-01-10', status: 'active' }
    ];

    const subscriptionPayments = [
      { id: id(), tenant: 'City Public School', amount: 6000, date: '2025-03-01', method: 'bank', status: 'paid' }
    ];

    const auditLog = [
      { id: id(), when: today + ' 09:00', action: 'seed', module: 'system', ref: '-', detail: 'Sample data loaded', user: 'system' }
    ];

    return {
      students, parents, admissions, classes: classRows, subjects: subjectRows,
      teachers: teacherRows, timetable, 'student-attendance': studentAttendance,
      'staff-attendance': staffAttendance, homework, exams, marks,
      'fee-structures': feeStructures, 'fee-challans': feeChallans,
      'fee-payments': feePayments, scholarships, library, transport, hostel,
      certificates, events, expenses, payroll, users, branches, settings,
      notifications, 'audit-log': auditLog, messages, tenants, plans,
      subscriptions, 'subscription-payments': subscriptionPayments
    };
  }

  return { build };
})();