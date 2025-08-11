'use client';

import { useState, useEffect, useRef, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeReportAction } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Bot, Loader2, Upload, FileCheck, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Textarea } from './ui/textarea';

const initialState = {
  data: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Bot className="mr-2 h-4 w-4" />
      )}
      Analyze Report
    </Button>
  );
}

const MAX_FILE_SIZE_MB = 5;
const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;

export function ReportAnalyzer() {
  const [state, formAction] = useActionState(analyzeReportAction, initialState);
  const { toast } = useToast();
  const [reportDataUri, setReportDataUri] = useState('');
  const [fileName, setFileName] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.error,
      });
    }
    if (state.data) {
      formRef.current?.reset();
      setFileName('');
      setReportDataUri('');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }, [state, toast]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        toast({
          variant: 'destructive',
          title: 'File too large',
          description: `Please upload a file smaller than ${MAX_FILE_SIZE_MB}MB.`,
        });
        return;
      }

      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = loadEvent => {
        setReportDataUri(loadEvent.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (formData: FormData) => {
    if (!reportDataUri) {
       toast({
        variant: 'destructive',
        title: 'File required',
        description: 'Please select a report file to upload.',
      });
      return;
    }
    formData.append('reportDataUri', reportDataUri);
    formAction(formData);
  };

  return (
    <div className="space-y-6">
      <form ref={formRef} action={handleSubmit} className="space-y-4">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="report-file">Upload Report</Label>
          <div className="flex w-full items-center space-x-2">
            <Input
              id="report-file"
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              ref={fileInputRef}
              className="hidden"
            />
            <label
              htmlFor="report-file"
              className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background hover:bg-accent hover:text-accent-foreground"
            >
              {fileName ? (
                <FileCheck className="h-4 w-4" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              <span className="truncate">{fileName || 'Select a file...'}</span>
            </label>
          </div>
          <p className="text-xs text-muted-foreground">
            Max size: {MAX_FILE_SIZE_MB}MB. Formats: images, PDF.
          </p>
        </div>

        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="query">Your Question</Label>
          <Textarea
            id="query"
            name="query"
            placeholder="e.g., 'Are there any anomalies in this X-ray?', 'What are the key takeaways from this blood test?'"
            className="text-base"
            required
          />
        </div>
        <SubmitButton />
      </form>

      {state.data && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="text-primary" />
              AI Report Analysis
            </CardTitle>
            <CardDescription>
              This analysis is based on your uploaded report and query.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="whitespace-pre-wrap rounded-md bg-muted p-4 font-mono text-sm text-muted-foreground">
              {state.data.analysis}
            </p>
            <div className="flex items-start gap-4 rounded-lg border border-destructive/50 bg-destructive/10 p-4">
              <AlertCircle className="mt-0.5 size-5 shrink-0 text-destructive" />
              <div className="flex-1 space-y-1">
                <h3 className="font-semibold text-destructive">
                  Important Disclaimer
                </h3>
                <p className="text-sm text-destructive/90">
                  {state.data.disclaimer}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
