export const OPEN_SOLUTIONS_MENU_EVENT = "1shot:open-solutions-menu";

export function openSolutionsMenu(): void {
  window.dispatchEvent(new CustomEvent(OPEN_SOLUTIONS_MENU_EVENT));
}
