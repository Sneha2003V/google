import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Share2, LayoutDashboard, BarChart3, Wrench, Settings } from 'lucide-react';
import { DashboardTab } from "@/components/dashboard-tab";
import { SharingTab } from "@/components/sharing-tab";
import { ProgressTab } from "@/components/progress-tab";
import { TeacherToolsTab } from "@/components/teacher-tools-tab";
import { SettingsTab } from "@/components/settings-tab";

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 sm:px-6">
        <Share2 className="h-8 w-8 text-primary" />
        <h1 className="text-2xl font-bold font-headline">EduShare</h1>
      </header>
      <main className="flex-1">
        <Tabs defaultValue="dashboard" className="w-full">
          <div className="px-4 sm:px-6 py-4 border-b">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto">
              <TabsTrigger value="dashboard" className="py-2 gap-2"><LayoutDashboard className="h-4 w-4"/>Dashboard</TabsTrigger>
              <TabsTrigger value="share" className="py-2 gap-2"><Share2 className="h-4 w-4"/>Share</TabsTrigger>
              <TabsTrigger value="progress" className="py-2 gap-2"><BarChart3 className="h-4 w-4"/>Progress</TabsTrigger>
              <TabsTrigger value="teacher-tools" className="py-2 gap-2"><Wrench className="h-4 w-4"/>Teacher Tools</TabsTrigger>
              <TabsTrigger value="settings" className="py-2 gap-2"><Settings className="h-4 w-4"/>Settings</TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="dashboard">
            <DashboardTab />
          </TabsContent>
          <TabsContent value="share">
            <SharingTab />
          </TabsContent>
          <TabsContent value="progress">
            <ProgressTab />
          </TabsContent>
          <TabsContent value="teacher-tools">
            <TeacherToolsTab />
          </TabsContent>
          <TabsContent value="settings">
            <SettingsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
