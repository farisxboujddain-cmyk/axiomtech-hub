export type Role = "admin" | "editor" | "viewer";
export interface User { id: number; name: string; email: string; role: Role; created_at: string; }
export interface Department { id: number; slug: string; name: string; description: string; lead: string; icon: string; created_at: string; project_count?: number; active_count?: number; member_count?: number; }
export interface Project {
  id: number; slug: string; name: string; description: string; category: string; status: string;
  progress: number; technologies: string; github_url: string; live_url: string; docs_url: string;
  media_url: string; department_id: number | null; is_product: number; featured: number;
  created_by: number | null; created_at: string; updated_at: string;
  department_name?: string | null; task_total?: number; task_done?: number;
}
export interface TaskItem {
  id: number; project_id: number | null; title: string; milestone: string; status: string;
  assignee: string; due_date: string; created_at: string; updated_at: string; project_name?: string | null; project_slug?: string | null;
}
export interface DocumentItem { id: number; title: string; category: string; description: string; url: string; project_id: number | null; created_at: string; updated_at: string; project_name?: string | null; project_slug?: string | null; }
export interface Announcement { id: number; title: string; body: string; pinned: number; created_at: string; }
export interface Activity { id: number; user_id: number | null; actor: string; action: string; target: string; detail: string; created_at: string; }
