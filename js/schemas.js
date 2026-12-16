/* schemas.js — one entry per module. The generic CRUD screen in crud.js
   is built entirely from these definitions.
   flags: financial = cancel/reverse instead of delete; readOnly = no writes. */
const MODULES = {
  students: { label: 'Students', group: 'People', fields: [
    { key: 'name', label: 'Full name', type: 'text', required: true },
    { key: 'class', label: 'Class', type: 'text', required: true },
    { key: 'section', label: 'Section', type: 'select', options: ['A', 'B'] },
    { key: 'rollNo', label: 'Roll no', type: 'text', required: true },
    { key: 'guardian', label: 'Guardian', type: 'text' },
    { key: 'phone', label: 'Phone', type: 'text' },
    { key: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'] }
  ]},
  parents: { label: 'Parents', group: 'People', fields: [
    { key: 'name', label: 'Name', type: 'text', required: true },
    { key: 'student', label: 'Student', type: 'text', required: true },
    { key: 'phone', label: 'Phone', type: 'text' },
    { key: 'relation', label: 'Relation', type: 'select', options: ['father', 'mother', 'guardian'] }
  ]},
  admissions: { label: 'Admissions', group: 'People', fields: [
    { key: 'applicant', label: 'Applicant', type: 'text', required: true },
    { key: 'class', label: 'Class applied', type: 'text', required: true },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'status', label: 'Status', type: 'select', options: ['pending', 'approved', 'rejected'] }
  ]},
  teachers: { label: 'Teachers', group: 'People', fields: [
    { key: 'name', label: 'Name', type: 'text', required: true },
    { key: 'subject', label: 'Subject', type: 'text' },
    { key: 'phone', label: 'Phone', type: 'text' },
    { key: 'salary', label: 'Salary (PKR)', type: 'number' },
    { key: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'] }
  ]},
  users: { label: 'Users and roles', group: 'People', fields: [
    { key: 'name', label: 'Name', type: 'text', required: true },
    { key: 'role', label: 'Role', type: 'select', options: ['admin', 'teacher', 'student', 'parent'] },
    { key: 'email', label: 'Email', type: 'email', required: true },
    { key: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'] }
  ]},
  classes: { label: 'Classes and sections', group: 'Academics', fields: [
    { key: 'name', label: 'Class', type: 'text', required: true },
    { key: 'sections', label: 'Sections', type: 'text' },
    { key: 'classTeacher', label: 'Class teacher', type: 'text' },
    { key: 'room', label: 'Room', type: 'text' }
  ]},
  subjects: { label: 'Subjects', group: 'Academics', fields: [
    { key: 'name', label: 'Subject', type: 'text', required: true },
    { key: 'class', label: 'Class', type: 'text', required: true },
    { key: 'teacher', label: 'Teacher', type: 'text' }
  ]},
  timetable: { label: 'Timetable', group: 'Academics', fields: [
    { key: 'class', label: 'Class', type: 'text', required: true },
    { key: 'day', label: 'Day', type: 'select', options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] },
    { key: 'period', label: 'Period', type: 'text', required: true },
    { key: 'subject', label: 'Subject', type: 'text' },
    { key: 'teacher', label: 'Teacher', type: 'text' }
  ]},
  homework: { label: 'Homework', group: 'Academics', fields: [
    { key: 'class', label: 'Class', type: 'text', required: true },
    { key: 'subject', label: 'Subject', type: 'text', required: true },
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'due', label: 'Due date', type: 'date' }
  ]},
  exams: { label: 'Exams', group: 'Academics', fields: [
    { key: 'name', label: 'Exam name', type: 'text', required: true },
    { key: 'class', label: 'Class', type: 'text', required: true },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'totalMarks', label: 'Total marks', type: 'number' }
  ]},
  marks: { label: 'Marks and results', group: 'Academics', fields: [
    { key: 'exam', label: 'Exam', type: 'text', required: true },
    { key: 'student', label: 'Student', type: 'text', required: true },
    { key: 'class', label: 'Class', type: 'text' },
    { key: 'subject', label: 'Subject', type: 'text', required: true },
    { key: 'marks', label: 'Marks', type: 'number', required: true },
    { key: 'total', label: 'Out of', type: 'number', required: true }
  ]},
  'student-attendance': { label: 'Student attendance', group: 'Attendance', fields: [
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'student', label: 'Student', type: 'text', required: true },
    { key: 'class', label: 'Class', type: 'text' },
    { key: 'status', label: 'Status', type: 'select', options: ['present', 'absent', 'late'] }
  ]},
  'staff-attendance': { label: 'Staff attendance', group: 'Attendance', fields: [
    { key: 'date', label: 'Date', type: 'date', required: true },
    { key: 'staff', label: 'Staff member', type: 'text', required: true },
    { key: 'status', label: 'Status', type: 'select', options: ['present', 'absent', 'leave'] }
  ]},
  'fee-structures': { label: 'Fee structures', group: 'Fees', fields: [
    { key: 'class', label: 'Class', type: 'text', required: true },
    { key: 'admissionFee', label: 'Admission fee (PKR)', type: 'number' },
    { key: 'monthlyFee', label: 'Monthly fee (PKR)', type: 'number', required: true }
  ]},
  'fee-challans': { label: 'Fee challans', group: 'Fees', financial: true, fields: [
    { key: 'student', label: 'Student', type: 'text', required: true },
    { key: 'class', label: 'Class', type: 'text' },
    { key: 'month', label: 'Month', type: 'text', required: true },
    { key: 'amount', label: 'Amount (PKR)', type: 'number', required: true },
    { key: 'status', label: 'Status', type: 'select', options: ['unpaid', 'paid'] }
  ]},
  'fee-payments': { label: 'Fee payments', group: 'Fees', financial: true, fields: [
    { key: 'challan', label: 'Challan', type: 'text', required: true },
    { key: 'amount', label: 'Amount (PKR)', type: 'number', required: true },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'method', label: 'Method', type: 'select', options: ['cash', 'bank', 'online'] },
    { key: 'status', label: 'Status', type: 'select', options: ['paid', 'pending'] }
  ]},
  scholarships: { label: 'Scholarships', group: 'Fees', fields: [
    { key: 'student', label: 'Student', type: 'text', required: true },
    { key: 'type', label: 'Type', type: 'select', options: ['merit', 'need-based'] },
    { key: 'percent', label: 'Discount %', type: 'number' },
    { key: 'status', label: 'Status', type: 'select', options: ['pending', 'approved'] }
  ]},
  expenses: { label: 'Expenses', group: 'Finance', financial: true, fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'category', label: 'Category', type: 'text' },
    { key: 'amount', label: 'Amount (PKR)', type: 'number', required: true },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'status', label: 'Status', type: 'select', options: ['paid', 'pending'] }
  ]},
  payroll: { label: 'Payroll', group: 'Finance', financial: true, fields: [
    { key: 'staff', label: 'Staff member', type: 'text', required: true },
    { key: 'month', label: 'Month', type: 'text', required: true },
    { key: 'amount', label: 'Amount (PKR)', type: 'number', required: true },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'status', label: 'Status', type: 'select', options: ['paid', 'pending'] }
  ]},
  library: { label: 'Library books', group: 'Operations', fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'author', label: 'Author', type: 'text' },
    { key: 'copies', label: 'Copies', type: 'number' },
    { key: 'available', label: 'Available', type: 'number' }
  ]},
  transport: { label: 'Transport routes', group: 'Operations', fields: [
    { key: 'route', label: 'Route', type: 'text', required: true },
    { key: 'vehicle', label: 'Vehicle', type: 'text' },
    { key: 'capacity', label: 'Capacity', type: 'number' },
    { key: 'students', label: 'Students', type: 'number' }
  ]},
  hostel: { label: 'Hostel', group: 'Operations', fields: [
    { key: 'room', label: 'Room', type: 'text', required: true },
    { key: 'capacity', label: 'Capacity', type: 'number' },
    { key: 'occupants', label: 'Occupants', type: 'number' },
    { key: 'warden', label: 'Warden', type: 'text' }
  ]},
  certificates: { label: 'Certificates', group: 'Operations', fields: [
    { key: 'student', label: 'Student', type: 'text', required: true },
    { key: 'type', label: 'Type', type: 'select', options: ['character certificate', 'leaving certificate', 'bonafide'] },
    { key: 'date', label: 'Date', type: 'date' }
  ]},
  events: { label: 'Events and notices', group: 'Operations', fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'audience', label: 'Audience', type: 'select', options: ['all', 'students', 'parents', 'staff'] }
  ]},
  notifications: { label: 'Notifications', group: 'Operations', fields: [
    { key: 'title', label: 'Title', type: 'text', required: true },
    { key: 'audience', label: 'Audience', type: 'select', options: ['all', 'students', 'parents', 'staff'] },
    { key: 'date', label: 'Date', type: 'date' }
  ]},
  messages: { label: 'Contact messages', group: 'Operations', fields: [
    { key: 'name', label: 'From', type: 'text', required: true },
    { key: 'email', label: 'Email', type: 'email' },
    { key: 'subject', label: 'Subject', type: 'text' },
    { key: 'message', label: 'Message', type: 'textarea' },
    { key: 'date', label: 'Date', type: 'date' }
  ]},
  branches: { label: 'Branches', group: 'Administration', fields: [
    { key: 'name', label: 'Branch', type: 'text', required: true },
    { key: 'city', label: 'City', type: 'text' },
    { key: 'phone', label: 'Phone', type: 'text' },
    { key: 'status', label: 'Status', type: 'select', options: ['active', 'inactive'] }
  ]},
  settings: { label: 'Settings', group: 'Administration', fields: [
    { key: 'key', label: 'Setting', type: 'text', required: true },
    { key: 'value', label: 'Value', type: 'text', required: true }
  ]},
  'audit-log': { label: 'Audit log', group: 'Administration', readOnly: true, fields: [
    { key: 'when', label: 'When', type: 'text' },
    { key: 'action', label: 'Action', type: 'text' },
    { key: 'module', label: 'Module', type: 'text' },
    { key: 'ref', label: 'Record', type: 'text' },
    { key: 'detail', label: 'Detail', type: 'text' },
    { key: 'user', label: 'User', type: 'text' }
  ]},
  tenants: { label: 'Tenants', group: 'SaaS', fields: [
    { key: 'name', label: 'School', type: 'text', required: true },
    { key: 'plan', label: 'Plan', type: 'text' },
    { key: 'status', label: 'Status', type: 'select', options: ['active', 'suspended'] },
    { key: 'since', label: 'Since', type: 'date' }
  ]},
  plans: { label: 'Plans', group: 'SaaS', fields: [
    { key: 'name', label: 'Plan name', type: 'text', required: true },
    { key: 'price', label: 'Price (PKR)', type: 'number', required: true },
    { key: 'period', label: 'Period', type: 'select', options: ['month', 'year'] },
    { key: 'features', label: 'Features', type: 'text' }
  ]},
  subscriptions: { label: 'Subscriptions', group: 'SaaS', financial: true, fields: [
    { key: 'tenant', label: 'School', type: 'text', required: true },
    { key: 'plan', label: 'Plan', type: 'text', required: true },
    { key: 'start', label: 'Start date', type: 'date' },
    { key: 'status', label: 'Status', type: 'select', options: ['active', 'cancelled', 'expired'] }
  ]},
  'subscription-payments': { label: 'Subscription payments', group: 'SaaS', financial: true, fields: [
    { key: 'tenant', label: 'School', type: 'text', required: true },
    { key: 'amount', label: 'Amount (PKR)', type: 'number', required: true },
    { key: 'date', label: 'Date', type: 'date' },
    { key: 'method', label: 'Method', type: 'select', options: ['cash', 'bank', 'online'] },
    { key: 'status', label: 'Status', type: 'select', options: ['paid', 'pending'] }
  ]}
};