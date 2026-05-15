export type Document = {
  key: string;
  name: string;
  modifiedBy: string;
  modified: string;
  fileType: "Word" | "Excel" | "PowerPoint" | "PDF" | "Image";
  size: string;
};

export const documents: Document[] = [
  { key: "1", name: "Annual report.docx", modifiedBy: "Annie Lindqvist", modified: "2 hours ago", fileType: "Word", size: "1.2 MB" },
  { key: "2", name: "Q3 forecast.xlsx", modifiedBy: "Ted Randall", modified: "Yesterday", fileType: "Excel", size: "842 KB" },
  { key: "3", name: "Roadmap.pptx", modifiedBy: "Daisy Phillips", modified: "3 days ago", fileType: "PowerPoint", size: "3.4 MB" },
  { key: "4", name: "Onboarding.pdf", modifiedBy: "Annie Lindqvist", modified: "Last week", fileType: "PDF", size: "512 KB" },
  { key: "5", name: "Brand assets.zip", modifiedBy: "Ted Randall", modified: "2 weeks ago", fileType: "Image", size: "18.2 MB" },
  { key: "6", name: "Meeting notes.docx", modifiedBy: "Daisy Phillips", modified: "Last month", fileType: "Word", size: "76 KB" },
];

export const fileTypeIcon: Record<Document["fileType"], string> = {
  Word: "WordDocument",
  Excel: "ExcelDocument",
  PowerPoint: "PowerPointDocument",
  PDF: "PDF",
  Image: "FileImage",
};

export const parseSizeToMB = (size: string): number => {
  const [valueStr, unit] = size.split(" ");
  const value = parseFloat(valueStr);
  if (unit === "KB") return value / 1024;
  if (unit === "MB") return value;
  return 0;
};

export const formatMB = (mb: number): string =>
  mb >= 1 ? `${mb.toFixed(2)} MB` : `${(mb * 1024).toFixed(0)} KB`;
