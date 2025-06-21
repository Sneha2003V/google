'use client';

import { useFormState } from 'react-dom';
import { classifyDocument, type ClassifyActionState } from '@/app/actions/classify';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Book, BrainCircuit, Loader2 } from 'lucide-react';

const initialState: ClassifyActionState = {};

export function TeacherToolsTab() {
  const { toast } = useToast();
  const [state, formAction] = useFormState(classifyDocument, initialState);
  const [isLoading, setIsLoading] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  
  const handleFormAction = (formData: FormData) => {
    setIsLoading(true);
    formAction(formData);
  };
  
  useEffect(() => {
    setIsLoading(false);
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    } else if (state.subject) {
      toast({
        title: 'Classification Successful',
        description: `Document classified as ${state.subject}.`,
      });
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <div className="p-4 md:p-6">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline">AI Content Classifier</CardTitle>
          <CardDescription>
            Automatically classify educational content. Paste the document text below (min 50 characters).
          </CardDescription>
        </CardHeader>
        <form ref={formRef} action={handleFormAction}>
          <CardContent className="space-y-4">
            <div className="grid w-full gap-1.5">
              <Label htmlFor="documentContent">Document Content</Label>
              <Textarea
                id="documentContent"
                name="documentContent"
                placeholder="Paste the content of a PDF, quiz, or any text-based document here..."
                rows={10}
                required
              />
            </div>
            {state.subject && !isLoading && (
                <div className="p-4 bg-accent/20 rounded-lg border border-accent/50 space-y-2 animate-in fade-in-50">
                    <h4 className="font-semibold flex items-center gap-2"><Book className="w-5 h-5 text-accent"/>Subject</h4>
                    <p>{state.subject}</p>
                    <h4 className="font-semibold flex items-center gap-2 pt-2"><BrainCircuit className="w-5 h-5 text-accent"/>Description</h4>
                    <p>{state.description}</p>
                </div>
            )}
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Classify Document
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
