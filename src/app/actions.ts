'use server';

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';

export async function submitContact(formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const serviceType = formData.get('serviceType') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !serviceType) {
    return { error: 'Please fill in all required fields' };
  }

  const { error } = await supabase.from('contacts').insert([
    { name, email, service_type: serviceType, message }
  ]);

  if (error) {
    console.error('Supabase Error:', error.message);
    return { error: 'Failed to submit the form. Please try again.' };
  }

  revalidatePath('/');
  return { success: 'Thank you! Your request has been sent successfully.' };
}
