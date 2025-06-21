import { subjects, receivedFiles } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PlayCircle } from 'lucide-react';
import Image from 'next/image';

export function DashboardTab() {
  return (
    <div className="p-4 md:p-6 space-y-6">
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">My Library</CardTitle>
          <CardDescription>Content you've received from your peers.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {receivedFiles.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">Your library is empty. Receive a file to get started.</p>
          ) : (
            receivedFiles.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-3 rounded-lg bg-background hover:bg-accent/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-accent/20 rounded-lg">
                    <file.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold">{file.title}</p>
                    <p className="text-sm text-muted-foreground">{file.subject}</p>
                  </div>
                </div>
                {file.type === 'video' ? (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <PlayCircle className="mr-2 h-4 w-4" />
                        Play
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>{file.title}</DialogTitle>
                        <DialogDescription>
                          This is a preview of the video content.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="aspect-video bg-slate-900 rounded-lg flex items-center justify-center">
                        <Image src="https://placehold.co/600x400.png" alt="Video placeholder" width={600} height={400} className="w-full h-full object-cover rounded-lg" data-ai-hint="video player" />
                      </div>
                    </DialogContent>
                  </Dialog>
                ) : (
                  <Button variant="outline" size="sm" disabled>View</Button>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>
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
