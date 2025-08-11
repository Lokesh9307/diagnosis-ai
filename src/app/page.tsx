import { Sidebar, SidebarContent, SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse, Stethoscope, FileScan, Phone, PanelLeft } from 'lucide-react';
import { SymptomChecker } from '@/components/symptom-checker';
import { ReportAnalyzer } from '@/components/report-analyzer';
import { EmergencyResources } from '@/components/emergency-resources';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full flex-col bg-background">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <>
                  <PanelLeft />
                  <span className="sr-only">Toggle Sidebar</span>
                </>
              </Button>
            </SidebarTrigger>
            <div className="flex items-center gap-2">
               <HeartPulse className="h-8 w-8 text-primary" />
               <h1 className="text-2xl font-bold tracking-tight text-foreground">
                 MediQuery AI
               </h1>
            </div>
          </div>
        </header>
        <div className="flex flex-1">
        <Sidebar>
            <SidebarContent>
              <EmergencyResources />
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <main className="flex-1 p-4 md:p-8">
              <div className="mx-auto max-w-2xl">
                <div className="mb-8 text-center">
                  <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                    Your AI Health Assistant
                  </h2>
                  <p className="mt-2 text-lg text-muted-foreground">
                    Get AI-powered insights on your symptoms and medical reports.
                  </p>
                </div>

                <Tabs defaultValue="symptoms" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="symptoms">
                      <Stethoscope className="mr-2 h-4 w-4" />
                      Symptom Checker
                    </TabsTrigger>
                    <TabsTrigger value="reports">
                      <FileScan className="mr-2 h-4 w-4" />
                      Report Analyzer
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="symptoms" className="mt-6">
                    <SymptomChecker />
                  </TabsContent>
                  <TabsContent value="reports" className="mt-6">
                    <ReportAnalyzer />
                  </TabsContent>
                </Tabs>
              </div>
            </main>
          </SidebarInset>
        </div>
        <footer className="py-6 px-4 text-center text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} MediQuery AI. All rights reserved.
          </p>
          <p className="mt-1">
            Disclaimer: This application is for informational purposes only and
            does not provide medical advice.
          </p>
        </footer>
      </div>
    </SidebarProvider>
  );
}
