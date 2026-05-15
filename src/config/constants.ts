export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080/api';

export const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'Fikih MTs Bontouse';

export const LOGO_URL =
  'https://firebasestorage.googleapis.com/v0/b/fikih-mtsbontouse.appspot.com/o/Icons%2Ficon-72x72.png?alt=media&token=7c559bc1-872f-4ba2-b3bd-5d8c0cee5c29';

export const USER_ROLES = {
  STUDENT: 'student',
  INSTRUCTOR: 'instructor',
  PARENT: 'parent',
} as const;

export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTRATION: '/registration',
  PROFILE: '/profile',
  COURSES: '/courses',
  COURSE_DETAILS: (id: string) => `/courses/${id}`,
  DASHBOARD: '/dashboard',
  CORRIDOR: (id: string) => `/dashboard/corridor/${id}`,
  LESSON: (id: string) => `/dashboard/lesson/${id}`,
  SUBMISSION: (id: string) => `/dashboard/submission/${id}`,
  INSTRUCTOR_DASHBOARD: '/instructor',
  INSTRUCTOR_COURSE: (id: string) => `/instructor/courses/${id}`,
  CREATE_COURSE: '/instructor/create-course',
  CREATE_LESSON: (courseId: string) => `/instructor/courses/${courseId}/create-lesson`,
  CREATE_TASK: (courseId: string) => `/instructor/courses/${courseId}/create-task`,
  BLOGS: '/blogs',
  BLOG_DETAILS: (id: string) => `/blogs/${id}`,
  CREATE_BLOG: '/instructor/create-blog',
  PARENT_DASHBOARD: '/parent',
  PARENT_CHILD_COURSE: (studentId: string) => `/parent/child/${studentId}`,
  VIDEO_STREAM: (id: string) => `/video-stream/${id}`,
  DISCUSSION: (id: string) => `/discussion/${id}`,
} as const;
