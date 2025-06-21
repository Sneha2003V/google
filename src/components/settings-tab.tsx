import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Languages, Trash2 } from 'lucide-react';

export function SettingsTab() {
  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline">Settings</h2>
        <p className="text-muted-foreground">Manage your app preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Languages className="w-5 h-5 text-accent" />
            Language
          </CardTitle>
          <CardDescription>Choose the application language.</CardDescription>
        </CardHeader>
        <CardContent>
          <Select defaultValue="en">
            <SelectTrigger className="w-full max-w-sm">
              <SelectValue placeholder="Select a language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="hi">Hindi (हिन्दी)</SelectItem>
              <SelectItem value="bn">Bengali (বাংলা)</SelectItem>
              <SelectItem value="te">Telugu (తెలుగు)</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-destructive" />
            Storage
          </CardTitle>
          <CardDescription>Manage downloaded content to free up space.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-medium">Clear Cache</p>
            <p className="text-sm text-muted-foreground">This will remove temporary files. Your downloaded lessons will not be affected.</p>
          </div>
          <Button variant="outline">Clear Cache</Button>
        </CardContent>
      </Card>
    </div>
  );
}
