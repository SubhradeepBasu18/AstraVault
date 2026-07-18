export const TYPE_ICON_PATHS = {
  PDF: (
    <path d="M4 2h5l3 3v9H4V2Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
  ),
  Image: (
    <>
      <rect x="3" y="3" width="10" height="10" rx="1.4" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="6" cy="6.3" r="1" fill="currentColor" />
      <path d="M3.8 12l3.4-3.6 2 2 2.4-3 2.6 4.6" stroke="currentColor" strokeWidth="1.1" />
    </>
  ),
  Archive: (
    <>
      <rect x="3" y="2.5" width="10" height="11" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 2.5v11" stroke="currentColor" strokeWidth="1" strokeDasharray="1.4 1.4" />
    </>
  ),
  Text: (
    <path d="M4 2h5l3 3v9H4V2ZM6 8h4M6 10.5h4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
  ),
  Slides: (
    <rect x="2.5" y="3.5" width="11" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
  ),
  Video: (
    <>
      <rect x="2.5" y="4" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10.5 6.5l3-1.6v6.2l-3-1.6" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
    </>
  ),
  Design: (
    <path
      d="M8 2a6 6 0 1 0 0 12A2 2 0 0 0 10 12a1.4 1.4 0 0 1 1.4-1.4H12a3 3 0 0 0 0-6 6 6 0 0 0-4-2.6Z"
      stroke="currentColor"
      strokeWidth="1.1"
    />
  ),
};

export function FileTypeIcon({ type, size = 14 }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} fill="none">
      {TYPE_ICON_PATHS[type] ?? TYPE_ICON_PATHS.Text}
    </svg>
  );
}

export function typeGroup(type) {
  if (type === "PDF" || type === "Text" || type === "Slides") return "Documents";
  if (type === "Image" || type === "Design") return "Images";
  return type;
}

export function formatSize(mb) {
  if (mb >= 1024) return `${(mb / 1024).toFixed(2)} GB`;
  if (mb < 1) return `${Math.round(mb * 1024)} KB`;
  return `${mb.toFixed(1)} MB`;
}
