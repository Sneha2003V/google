'use server';

import { classifyDocument as classifyDocumentFlow } from '@/ai/flows/classify-document';
import { z } from 'zod';

const classifySchema = z.object({
  documentContent: z.string().min(50, {
    message: 'Document content must be at least 50 characters.',
  }),
});

export interface ClassifyActionState {
  subject?: string;
  description?: string;
  error?: string;
}

export async function classifyDocument(
  prevState: ClassifyActionState,
  formData: FormData
): Promise<ClassifyActionState> {
  const validatedFields = classifySchema.safeParse({
    documentContent: formData.get('documentContent'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.documentContent?.[0],
    };
  }

  try {
    const result = await classifyDocumentFlow({
      documentContent: validatedFields.data.documentContent,
    });
    return {
      subject: result.subject,
      description: result.description,
    };
  } catch (e) {
    console.error(e);
    return {
      error: 'Failed to classify the document. Please try again.',
    };
  }
}
