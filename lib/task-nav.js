import { FolderKanban, ListTodo } from "lucide-react";

/** My-work task screens. Shown only when company-modules includes `tasks`. */
export const TASK_NAV = [
  {
    key: "my",
    href: "/tasks",
    title: "My tasks",
    description: "Tasks assigned to you.",
    icon: ListTodo,
    screens: ["tasks"],
  },
  {
    key: "projects",
    href: "/tasks/projects",
    title: "My projects",
    description: "Projects you belong to.",
    icon: FolderKanban,
    screens: ["tasks"],
  },
];

export function getTaskNavByHref(href) {
  return TASK_NAV.find((item) => item.href === href) || null;
}
