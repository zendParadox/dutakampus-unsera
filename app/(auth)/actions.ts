"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/app/_lib/supabase-server";
import { createAdminClient } from "@/app/_lib/supabase-admin";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const registerSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export async function login(prevState: any, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const validatedFields = loginSchema.safeParse({
    email,
    password,
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    let errorMessage = "";
    if (fieldErrors.email) errorMessage += `Email: ${fieldErrors.email[0]} `;
    if (fieldErrors.password) errorMessage += `Password: ${fieldErrors.password[0]} `;
    
    return {
      error: errorMessage.trim() || "Invalid fields",
    };
  }

  const supabase = await createClient();

  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      error: error.message,
    };
  }

  // Check user role for redirection
  if (authData.user) {
    const { data: userProfile } = await supabase
      .from('users')
      .select('role')
      .eq('id', authData.user.id)
      .single();

    revalidatePath("/", "layout");

    if (userProfile?.role === 'Committee' || userProfile?.role === 'Leader' || userProfile?.role === 'SuperAdmin') {
      redirect("/dashboard/committee");
    } else {
      redirect("/dashboard/candidate");
    }
  }

  revalidatePath("/", "layout");
  redirect("/dashboard/candidate");
}

export async function signup(prevState: any, formData: FormData) {
  const fullName = formData.get("fullname") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const validatedFields = registerSchema.safeParse({
    fullName,
    email,
    password,
  });

  if (!validatedFields.success) {
      return {
          error: "Invalid fields. Password must be at least 6 characters.",
      };
  }
  
  const supabase = await createClient();
  const supabaseAdmin = createAdminClient();

  // 1. Sign up auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role: "Candidate", // Default role
      },
    },
  });

  if (authError) {
    return {
      error: authError.message,
    };
  }

  if (authData.user) {
      // 2. Insert into public.users table using ADMIN client to bypass RLS
      const { error: profileError } = await supabaseAdmin
        .from('users')
        .insert({
            id: authData.user.id,
            email: email,
            full_name: fullName,
            role: 'Candidate',
            division: 'None', 
            status: 'Active',
            batch_year: new Date().getFullYear(),
        } as any);

      if (profileError) {
           return {
              error: "Account created but profile failed: " + profileError.message
           };
      }
      
      // Also initialize candidate table entry using ADMIN client
       const { error: candidateError } = await supabaseAdmin
        .from('candidates')
        .insert({
            user_id: authData.user.id,
            nim: '',
            major: '',
            current_stage: 'Administrasi', 
            height_tb: 0,
            weight_bb: 0,
            photo_url: null,
            cv_url: null,
            ktm_url: null,
        } as any);
        
         if (candidateError) {
             console.error("Candidate init error:", candidateError);
         }
  }

  revalidatePath("/", "layout");
  redirect("/login?message=Check email to confirm account");
}
