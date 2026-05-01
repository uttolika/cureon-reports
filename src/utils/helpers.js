export const formatFileSize = (bytes) => {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
};

export const getTodayDate = () => {
  const d = new Date();
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
};

export const getStatusColor = (status) => {
  if (status === "Ready") return "bg-emerald-100 text-emerald-700";
  if (status === "Processing") return "bg-amber-100 text-amber-700";
  if (status === "Folder") return "bg-blue-100 text-blue-700";
  return "bg-slate-100 text-slate-500";
};

export const getFileIcon = (ext) => {
  if (ext === "pdf") return "📄";
  if (ext === "jpg" || ext === "jpeg" || ext === "png") return "🖼️";
  return "📎";
};