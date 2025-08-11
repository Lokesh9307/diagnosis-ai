'use client';

import { useEffect, useRef, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { analyzeSymptomsAction } from '@/app/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Bot, Loader2, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
      Analyze Symptoms
    </Button>
  );
}

export function SymptomChecker() {
  const [state, formAction] = useActionState(analyzeSymptomsAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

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
    }
  }, [state, toast]);

  return (
    <div className="space-y-6">
      <form ref={formRef} action={formAction} className="space-y-4">
        <Textarea
          name="symptoms"
          placeholder="e.g., 'I have a persistent cough, a high fever for the last 3 days, and a sore throat...'"
          className="min-h-[150px] text-base"
          required
        />
        <SubmitButton />
      </form>

      {state.data && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="text-primary" />
              AI Analysis
            </CardTitle>
            <CardDescription>
              Based on the symptoms you provided, here are some potential
              considerations.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="whitespace-pre-wrap rounded-md bg-muted p-4 font-mono text-sm text-muted-foreground">
              {state.data.possibleDiagnoses}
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
