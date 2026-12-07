import { dataApi } from "./client";

// Older versions mirrored the whole database, API keys included, into the browser.
const KEY = "todo_agent_storage";

export function forgetBrowserCopy(): void {
  localStorage.removeItem(KEY);
  document.cookie = "todo_storage_sync=; path=/; max-age=0; SameSite=Lax";
}

/** Hand the old copy to the server once, and delete it only after the server confirms. */
export async function moveBrowserCopy(): Promise<void> {
  const raw = localStorage.getItem(KEY);
  if (!raw) return;
  try {
    await dataApi.adoptBrowserCopy(JSON.parse(raw));
    forgetBrowserCopy();
  } catch (err) {
    console.error("Could not move the browser copy; it is kept for the next visit.", err);
  }
}
