// Auth endpoints
export const AUTH = {
  LOGIN: '/student/login',
  REGISTER: '/student/register',
  REFRESH_TOKEN: '/refresh_token',
  LOGOUT: '/logout',
  PROFILE: '/student/profile',
} as const;

// Course endpoints
export const COURSES = {
  ALL: '/all_course',
  SINGLE: (id: string) => `/course/${id}`,
  ENROLL: (id: string) => `/course/enroll/${id}`,
  CATEGORIES: '/course_category',
} as const;

// Lesson endpoints
export const LESSONS = {
  BY_COURSE: (courseId: string) => `/lesson/${courseId}`,
  CREATE: '/lesson',
  UPDATE: (id: string) => `/lesson/${id}`,
  DELETE: (id: string) => `/lesson/${id}`,
} as const;

// Task endpoints
export const TASKS = {
  BY_COURSE: (courseId: string) => `/task/course/${courseId}`,
  CREATE: '/task',
  UPDATE: (id: string) => `/task/${id}`,
  DELETE: (id: string) => `/task/${id}`,
  SUBMIT: (id: string) => `/task/submit/${id}`,
  SUBMISSIONS: (id: string) => `/task/submissions/${id}`,
} as const;

// Blog endpoints
export const BLOGS = {
  ALL: '/admin/blog',
  SINGLE: (id: string) => `/admin/blog/${id}`,
  CREATE: '/admin/blog',
  UPDATE: (id: string) => `/admin/blog/${id}`,
  DELETE: (id: string) => `/admin/blog/${id}`,
  CATEGORIES: '/blog_category',
} as const;

// Discussion endpoints
export const DISCUSSIONS = {
  BY_COURSE: (courseId: string) => `/discussion/${courseId}`,
  CREATE: '/discussion',
} as const;
