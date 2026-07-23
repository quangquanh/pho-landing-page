export function showToast(message: string) {
  const toast = document.createElement("div");
  toast.className = "clone-toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.classList.add("is-visible"), 10);
  window.setTimeout(() => toast.remove(), 3600);
}
