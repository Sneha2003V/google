import { progressStats, badges } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Award } from 'lucide-react';

export function ProgressTab() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">Your Progress</h2>
        <p className="text-muted-foreground">Keep track of your learning journey and achievements.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {progressStats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Award className="w-6 h-6 text-accent" />
            <span>Badges Earned</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {badges.map(badge => (
            <div key={badge.id} className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-accent/20">
                <badge.icon className="w-8 h-8 text-accent" />
              </div>
              <div>
                <p className="font-semibold">{badge.name}</p>
                <p className="text-sm text-muted-foreground">{badge.description}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
