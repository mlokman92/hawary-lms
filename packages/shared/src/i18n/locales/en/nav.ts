/** App chrome: sidebars, header, academy switcher, user menu. */
export const nav = {
  // Sidebar groups
  'nav.group.platform': 'Academy',
  'nav.group.learning': 'Learning',
  'nav.group.account': 'Account',

  // Back-office destinations
  'nav.dashboard': 'Dashboard',
  'nav.courses': 'Courses',
  // Sub-navigation under Courses, shared by both shells.
  'nav.assessments': 'Assessments',
  'nav.assignments': 'Assignments',
  'nav.enrollments': 'Enrollments',
  'nav.students': 'Students',
  'nav.instructors': 'Instructors',
  'nav.appointments': 'Appointments',
  'nav.appointment_list': 'All sessions',
  // The sidebar uses the academy's own word for it. The pages behind it keep
  // their titles (`report.title`, `report.learn.title`).
  'nav.reports': 'LPKC',
  'nav.payments': 'Payments',
  'nav.payment_log': 'Payment log',
  'nav.payment_report': 'Payment report',
  'nav.payment_receipts': 'Bank Transfer Receipt',
  'nav.incentives': 'Incentive',
  // Documents: one parent, on both shells, over the letter and the IC copy.
  'nav.documents': 'Documents',
  'nav.offer_letter': 'Offer letter',
  'nav.ic_copy': 'IC copy',
  'nav.employment_letter': 'Employment duration letter',
  'nav.kwsp_letter': 'KWSP letter',
  'nav.kwsp_refund': 'KWSP refund',
  'nav.members': 'Members',
  'nav.settings': 'Settings',
  'nav.analytics': 'Analytics',

  // Learner destinations
  'nav.learn.dashboard': 'Dashboard',
  'nav.learn.courses': 'My courses',
  'nav.learn.work': 'My work',
  'nav.learn.appointments': 'Appointments',
  'nav.learn.reports': 'LPKC',
  'nav.learn.billing': 'Billing',
  'nav.learn.kwsp': 'KWSP application',
  'nav.learn.profile': 'My profile',
  // Above the learner dashboard: the store buttons of the Student app.
  'learn.app_banner.title': 'Get the Hawary Student LMS app',

  // Header search. It looks across the people records in the active academy —
  // the thing an admin most often arrives wanting to find.
  'nav.search_placeholder': 'Search students and instructors…',
  'nav.search_label': 'Search students and instructors',
  'search.group.students': 'Students',
  'search.group.instructors': 'Instructors',
  'search.searching': 'Searching…',
  'search.no_results': 'Nothing matches “{query}”.',
  'search.hint': 'Keep typing — two characters or more.',
  'search.failed': 'Search failed.',
  'search.clear': 'Clear search',

  'nav.toggle_sidebar': 'Toggle sidebar',
  'nav.sidebar': 'Sidebar',
  'nav.sidebar_description': 'Displays the mobile sidebar.',

  // Branch switcher — only rendered as a menu when a member belongs to more
  // than one Hawary Academy branch.
  'academy.heading': 'Branches',
  'academy.fallback': 'Academy',
  'academy.this_academy': 'this academy',

  // Roles
  'role.admin': 'Admin',
  'role.trainer': 'Trainer',
  'role.student': 'Student',

  // User menu
  'user.account': 'Account',
  'user.profile': 'My profile',
  'user.theme': 'Theme',
  'user.theme.light': 'Light',
  'user.theme.dark': 'Dark',
  'user.theme.system': 'System',
  'user.language': 'Language',
  'user.sign_out': 'Sign out',

  // Learner gap state (no linked student record)
  'shell.no_student_record.title':
    'Your account isn’t linked to a student record yet',
  'shell.no_student_record.body':
    'You’re signed in to {academy}, but no student record is linked to your account. {detail}',
  'shell.no_student_record.detail':
    'Ask your academy to finish setting you up.',
} as const

export type NavDict = Record<keyof typeof nav, string>
