'use client';
import { useState, useEffect } from 'react';
import { peerDevices, subjects } from '@/lib/data';
import type { PeerDevice, ContentMaterial } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Wifi, Bluetooth, CheckCircle2, XCircle, Hourglass, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type Transfer = {
  id: string;
  file: ContentMaterial;
  peer: PeerDevice;
  progress: number;
  status: 'transferring' | 'completed' | 'failed';
};

export function SharingTab() {
  const [teacherMode, setTeacherMode] = useState(false);
  const [selectedPeers, setSelectedPeers] = useState<Set<string>>(new Set());
  const [transfers, setTransfers] = useState<Transfer[]>([]);

  const togglePeer = (peerId: string) => {
    setSelectedPeers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(peerId)) {
        newSet.delete(peerId);
      } else {
        if (!teacherMode) {
          newSet.clear();
        }
        newSet.add(peerId);
      }
      return newSet;
    });
  };

  const handleShare = (file: ContentMaterial) => {
    const peersToShareWith = Array.from(selectedPeers).map(id => peerDevices.find(p => p.id === id)!);
    const newTransfers: Transfer[] = peersToShareWith.map(peer => ({
      id: `${file.id}-${peer.id}-${Date.now()}`,
      file,
      peer,
      progress: 0,
      status: 'transferring',
    }));
    setTransfers(prev => [...newTransfers, ...prev]);
  };
  
  useEffect(() => {
    const activeTransfers = transfers.filter(t => t.status === 'transferring');
    if (activeTransfers.length === 0) return;

    const interval = setInterval(() => {
      setTransfers(currentTransfers =>
        currentTransfers.map(t => {
          if (t.status === 'transferring' && t.progress < 100) {
            const newProgress = t.progress + Math.random() * 20;
            if (newProgress >= 100) {
              return { ...t, progress: 100, status: 'completed' };
            }
            return { ...t, progress: newProgress };
          }
          return t;
        })
      );
    }, 500);

    return () => clearInterval(interval);
  }, [transfers]);

  const allContent = subjects.flatMap(s => s.chapters.flatMap(c => c.materials));

  return (
    <div className="p-4 md:p-6 grid gap-6 lg:grid-cols-2 items-start">
      <div className="flex flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Nearby Devices</CardTitle>
            <CardDescription>Discover and share with peers around you.</CardDescription>
            <div className="flex items-center space-x-2 pt-4">
                <Bluetooth className="w-5 h-5 text-accent" />
                <Wifi className="w-5 h-5 text-accent" />
                <Label htmlFor="teacher-mode" className="ml-auto font-medium">Teacher Mode</Label>
                <Switch id="teacher-mode" checked={teacherMode} onCheckedChange={setTeacherMode} />
            </div>
          </CardHeader>
          <CardContent className="grid gap-2">
            {peerDevices.map(peer => (
              <div
                key={peer.id}
                onClick={() => peer.status === 'available' && togglePeer(peer.id)}
                className={cn(
                  "flex items-center gap-4 p-3 rounded-lg transition-colors cursor-pointer border-2 border-transparent",
                  selectedPeers.has(peer.id) ? 'bg-accent/30 border-accent' : 'hover:bg-accent/10',
                  peer.status !== 'available' && 'opacity-50 cursor-not-allowed'
                )}
              >
                <Image src={peer.avatar} alt={peer.name} width={40} height={40} className="rounded-full" data-ai-hint="student portrait" />
                <div className="flex-grow">
                  <p className="font-medium">{peer.name}</p>
                  <p className="text-sm text-muted-foreground capitalize">{peer.status}</p>
                </div>
                {selectedPeers.has(peer.id) && <CheckCircle2 className="w-6 h-6 text-primary" />}
              </div>
            ))}
          </CardContent>
        </Card>
        
        {selectedPeers.size > 0 && (
          <Card>
            <CardHeader>
                <CardTitle className="font-headline">Share Content</CardTitle>
                <CardDescription>Select files to send to {teacherMode ? 'all selected peers' : peerDevices.find(p => p.id === Array.from(selectedPeers)[0])?.name}.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
                    {allContent.map(item => (
                        <div key={item.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent/10">
                           <item.icon className="w-5 h-5 text-muted-foreground" />
                           <div className="flex-grow">
                               <p className="text-sm font-medium">{item.title}</p>
                               <p className="text-xs text-muted-foreground">{item.size}</p>
                           </div>
                           <Button size="sm" variant="ghost" onClick={() => handleShare(item)}>Share</Button>
                        </div>
                    ))}
                    {allContent.length === 0 && <p className="text-sm text-muted-foreground text-center py-4">No shareable content available.</p>}
                </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Transfer Status</CardTitle>
          <CardDescription>Monitor your ongoing and completed shares.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            {transfers.length === 0 && (
                <div className="text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg">
                    <Share2 className="mx-auto h-12 w-12 text-muted-foreground/50" />
                    <p className="mt-4">No transfers yet.</p>
                    <p className="text-sm">Start sharing content with nearby devices.</p>
                </div>
            )}
            <div className="max-h-[60vh] overflow-y-auto space-y-4 pr-2">
            {transfers.map(t => (
            <div key={t.id} className="flex flex-col gap-2">
              <div className="flex items-start gap-3">
                 <Image src={t.peer.avatar} alt={t.peer.name} width={32} height={32} className="rounded-full mt-1" data-ai-hint="student portrait" />
                <div className="flex-grow">
                    <p className="text-sm font-medium">
                        <span className="font-semibold">{t.file.title}</span> to <span className="font-semibold">{t.peer.name}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{t.file.size}</p>
                    <Progress value={t.progress} className="mt-2 h-2" />
                </div>
                <div className="w-6 h-6 flex items-center justify-center shrink-0 mt-1">
                {t.status === 'transferring' && <Hourglass className="w-5 h-5 text-primary animate-spin" />}
                {t.status === 'completed' && <CheckCircle2 className="w-5 h-5 text-accent" />}
                {t.status === 'failed' && <XCircle className="w-5 h-5 text-destructive" />}
                </div>
              </div>
            </div>
          ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
