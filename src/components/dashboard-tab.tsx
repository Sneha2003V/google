import { subjects } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export function DashboardTab() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">Subjects</h2>
        <p className="text-muted-foreground">Explore educational content organized by subject.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject) => (
          <Card key={subject.id} className="flex flex-col border-2 hover:border-primary/50 transition-all duration-300">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-accent/20 rounded-lg">
                <subject.icon className="w-8 h-8 text-accent" />
              </div>
              <div>
                <CardTitle className="font-headline">{subject.name}</CardTitle>
                <CardDescription>{subject.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">
                {subject.chapters.length > 0 ? `${subject.chapters.length} chapters available.` : 'Content coming soon...'}
              </p>
            </CardContent>
            <div className="p-6 pt-0">
               <Button className="w-full" disabled={subject.chapters.length === 0}>
                View Subject
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
