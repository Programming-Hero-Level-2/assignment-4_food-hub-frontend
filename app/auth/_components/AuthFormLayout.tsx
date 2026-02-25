import { Card } from '@/components/ui/card';

interface AuthLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle: string;
}

export const AuthLayout = ({
  children,
  title = 'FoodHub',
  subtitle,
}: AuthLayoutProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-center mb-2 text-primary">
            {title}
          </h1>
          <p className="text-center text-muted-foreground mb-8">{subtitle}</p>
          <div>{children}</div>
        </div>
      </Card>
    </div>
  );
};

AuthLayout.displayName = 'AuthLayout';
