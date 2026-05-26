export default function PageContainer({ children, className = '' }) {
  return (
    <div className={`page-container py-8 sm:py-10 md:py-12 ${className}`}>{children}</div>
  );
}
