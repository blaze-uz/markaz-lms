const appName = document.querySelector('meta[name="application-name"]')?.content || 'Markaz LMS';

export function pageTitle(title) {
  return title && !title.includes(appName) ? `${title} | ${appName}` : title || appName;
}
