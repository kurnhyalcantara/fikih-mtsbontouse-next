export type UserRole = 'student' | 'instructor' | 'parent';

export interface User {
  _id: string;
  name: string;
  mobile: string;
  email?: string;
  type: UserRole;
  status: boolean;
  avatar?: string;
  enrolled?: EnrolledCourse[];
}

export interface EnrolledCourse {
  courseDetails: Course;
  enrollDate?: string;
}

export interface Course {
  _id: string;
  title: string;
  description: string;
  price: number;
  image?: string;
  category?: CourseCategory;
  instructor?: User;
  lessons?: Lesson[];
  tasks?: Task[];
  students?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CourseCategory {
  _id: string;
  name: string;
}

export interface Lesson {
  _id: string;
  title: string;
  content: string;
  courseId: string;
  videoUrl?: string;
  order?: number;
  createdAt?: string;
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  courseId: string;
  dueDate?: string;
  submissions?: Submission[];
  createdAt?: string;
}

export interface Submission {
  _id: string;
  taskId: string;
  studentId: string;
  content: string;
  score?: number;
  submittedAt?: string;
}

export interface Blog {
  _id: string;
  title: string;
  content: string;
  description?: string;
  image?: string;
  category?: BlogCategory;
  author?: User;
  createdAt?: string;
  updatedAt?: string;
}

export interface BlogCategory {
  _id: string;
  name: string;
}

export interface Discussion {
  _id: string;
  courseId: string;
  messages: DiscussionMessage[];
}

export interface DiscussionMessage {
  _id: string;
  sender: User;
  content: string;
  createdAt: string;
}

export interface AuthResponse {
  accessToken: string;
  user?: User;
}

export interface ApiResponse<T> {
  data: T;
  result?: number;
  msg?: string;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
}
