"use client"

import { updateUserSchema } from '@/schemas/authSchemas';
import { useAuthStore } from '@/stores/authStore';
import { UpdateUserFormData } from '@/types/authTypes'
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Loader2, Mail, User } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

type FormData = UpdateUserFormData;

export default function UpdateUserForm() {
    const { user, updateUser, isLoading, error, clearError } = useAuthStore();
    const router = useRouter();
    const form = useForm<FormData>({
        resolver: zodResolver(updateUserSchema),
        defaultValues: {
            name: user?.name || '',
            email: user?.email || '',
        },
    });

    const onSubmit = async (data: FormData) => {
        try {
            if (user?.id) {
                await updateUser(data);
                router.push('/dashboard');
            }
        } catch (error) {
            console.error('Error occurred while updating user:', error);
        }
    }

  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-900 px-4'>
        <div className='w-full max-w-md'>
            <Card className='bg-slate-800/50 border-slate-700/50'> 
                <CardHeader className='pb-4'>
                    <CardTitle className='text-white'>
                        Modifier le profil
                    </CardTitle>
                    <CardDescription className='text-slate-400'>
                        Mettez à jour vos informations personnelles
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {error && (
                        <div className='mb-4 p-3 rounded-lg bg-red-500/10 border-red-500/20 text-red-400 text-sm'>
                            {error}
                        </div>
                    )}
                    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
                        <div className='space-y-2'>
                            <Label htmlFor='name' className='text-slate-300'>Nom</Label>
                            <div className='relative'>
                                <User className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400'/>
                                <Input id='name'
                                       type='text'
                                       placeholder='Nom'
                                       {...form.register('name')}
                                       className='pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400' 
                                       />
                            </div>
                            {form.formState.errors.name && (
                                <p className='text-red-400 text-sm'>
                                    {form.formState.errors.name?.message}
                                </p>
                            )}
                        </div>

                        <div className='space-y-2'>
                            <Label htmlFor='email' className='text-slate-300'>Email</Label>
                            <div className='relative'>
                                <Mail className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400'/>
                                <Input id='email'
                                       type='email'
                                       placeholder='Email'
                                       {...form.register('email')}
                                       className='pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400' 
                                       />
                            </div>
                            {form.formState.errors.email && (
                                <p className='text-red-400 text-sm'>
                                    {form.formState.errors.email?.message}
                                </p>
                            )}
                        </div>

                        <Button type='submit' disabled={isLoading} className='w-full bg-emerald-500 hover:bg-emerald-600 text-white'> 
                            {isLoading ? (
                                <>
                                    <Loader2 className='w-4 h-4 animate-spin'/>
                                    Mise à jour...
                                </>
                            ) : (
                                'Mettre à jour'
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 pt-4 border-t border-slate-700/50 text-center">
                        <Button variant="ghost" onClick={() => router.push('/dashboard')} className='text-slate-400 hover:text-slate-300'>
                            Retour au tableau de bord
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
  )
}
