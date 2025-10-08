interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({ 
  title, 
  subtitle, 
  centered = true, 
  className = "" 
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${centered ? "text-center" : ""} ${className}`}>
      <h2 className="text-4xl font-display font-bold text-foreground mb-4" data-testid="section-title">
        {title}
      </h2>
      {subtitle && (
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="section-subtitle">
          {subtitle}
        </p>
      )}
    </div>
  );
}
