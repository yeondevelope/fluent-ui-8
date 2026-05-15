import "./layouts.css";

export default function LayoutsSegmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="layouts-full-bleed">{children}</div>;
}
