import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { HeartPulse, Stethoscope, FileScan, Phone } from 'lucide-react';
import { SymptomChecker } from '@/components/symptom-checker';
import { ReportAnalyzer } from '@/components/report-analyzer';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-center border-b bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            MediQuery AI
          </h1>
        </div>
      </header>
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

          <Card className="mt-12">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="text-primary" />
                Emergency Resources
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-muted-foreground">
                If you are experiencing a medical emergency, please contact
                emergency services immediately. This tool is not a substitute
                for professional medical advice.
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center justify-between">
                  <span className="font-medium">National Emergency Number:</span>
                  <span className="font-mono text-primary">911</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-medium">Suicide & Crisis Lifeline:</span>
                  <span className="font-mono text-primary">988</span>
                </li>
                <li className="flex items-center justify-between">
                  <span className="font-medium">Poison Control:</span>
                  <span className="font-mono text-primary">1-800-222-1222</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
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
  );
}
