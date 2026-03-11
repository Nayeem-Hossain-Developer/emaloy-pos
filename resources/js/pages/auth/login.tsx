import { Form, Head } from '@inertiajs/react';
import { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, ShieldCheck, Users, Box, BarChart3 } from 'lucide-react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

export default function Login({ status, canResetPassword, canRegister }: any) {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex min-h-screen bg-white font-sans text-slate-900">
            <Head title="Log in" />

            {/* Left Side: Refined Login Form */}
            <div className="flex w-full items-center justify-center p-6 md:w-[45%] lg:w-[40%] xl:w-[35%]">
                <div className="w-full max-w-[340px] space-y-6">
                    {/* Centered Brand Icon & Header */}
                    <div className="flex flex-col items-center text-center">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e6f6f1] text-[#2bb673] shadow-sm mb-4">
                            <ShieldCheck size={28} strokeWidth={2.5} />
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight">Welcome Back</h1>
                        <p className="mt-1 text-xs text-slate-500">Please enter your details to sign in.</p>
                    </div>

                    {status && (
                        <div className="rounded-lg bg-[#e6f6f1] p-3 text-center text-xs font-semibold text-[#2bb673] border border-[#2bb673]/10">
                            {status}
                        </div>
                    )}

                    <Form {...store.form()} resetOnSuccess={['password']} className="space-y-4">
                        {({ processing, errors }) => (
                            <>
                                <div className="space-y-3">
                                    {/* Email Field - Compact */}
                                    <div className="grid gap-1.5">
                                        <Label htmlFor="email" className="text-[13px] font-semibold text-slate-700">Email Address</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                            <Input
                                                id="email"
                                                type="email"
                                                name="email"
                                                autoFocus
                                                placeholder="name@company.com"
                                                className={`pl-9 h-10 text-sm rounded-lg border-slate-200 focus:ring-1 focus:ring-[#2bb673] focus:border-[#2bb673] transition-all ${errors.email ? 'border-[#f87171]' : ''}`}
                                            />
                                        </div>
                                        <InputError message={errors.email} className="text-[11px] text-[#f87171]" />
                                    </div>

                                    {/* Password Field - Compact */}
                                    <div className="grid gap-1.5">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password" title="Password" className="text-[13px] font-semibold text-slate-700" />
                                            {canResetPassword && (
                                                <TextLink href={request()} className="text-[11px] font-bold text-[#2bb673] hover:text-[#23945d]">
                                                    Forgot?
                                                </TextLink>
                                            )}
                                        </div>
                                        <div className="relative">
                                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                                            <Input
                                                id="password"
                                                type={showPassword ? 'text' : 'password'}
                                                name="password"
                                                placeholder="••••••••"
                                                className={`pl-9 pr-9 h-10 text-sm rounded-lg border-slate-200 focus:ring-1 focus:ring-[#2bb673] focus:border-[#2bb673] transition-all ${errors.password ? 'border-[#f87171]' : ''}`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                            >
                                                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                                            </button>
                                        </div>
                                        <InputError message={errors.password} className="text-[11px] text-[#f87171]" />
                                    </div>

                                    {/* Remember Me */}
                                    <div className="flex items-center space-x-2 pt-1">
                                        <Checkbox id="remember" name="remember" className="h-4 w-4 rounded border-slate-300 text-[#2bb673] focus:ring-[#2bb673]" />
                                        <Label htmlFor="remember" className="text-xs font-medium text-slate-500 cursor-pointer">Stay logged in</Label>
                                    </div>
                                </div>

                                <Button
                                    disabled={processing}
                                    className="w-full h-10 rounded-lg bg-[#2bb673] hover:bg-[#23945d] text-white font-bold text-sm shadow-sm transition-all active:scale-[0.98]"
                                >
                                    {processing ? <Spinner className="mr-2" /> : "Sign In"}
                                </Button>

                                {canRegister && (
                                    <p className="text-center text-xs text-slate-500">
                                        New here?{' '}
                                        <TextLink href={register()} className="font-bold text-[#2bb673] hover:underline">Create an account</TextLink>
                                    </p>
                                )}
                            </>
                        )}
                    </Form>
                </div>
            </div>

            {/* Right Side: High-Density Feature Grid */}
            <div className="hidden flex-1 flex-col items-center justify-center bg-[#f8fafc] border-l border-slate-100 p-12 md:flex">
                <div className="w-full max-w-md text-center">
                    <div className="mb-8 inline-block rounded-full bg-[#2bb673]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2bb673]">
                        Enterprise Edition
                    </div>
                    <h2 className="text-3xl font-extrabold text-slate-800">Streamline Your Operations</h2>
                    <p className="mt-3 text-sm text-slate-500">Access your dashboard to manage cashflow, inventory, and transactions in one place.</p>

                    {/* Compact Feature Cards */}
                    <div className="mt-10 grid grid-cols-2 gap-4">
                        <div className="group rounded-xl bg-white p-4 shadow-sm border border-slate-200 hover:border-[#2bb673]/30 transition-all text-left">
                            <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#e6f6f1] text-[#2bb673]">
                                <Users size={18} />
                            </div>
                            <span className="block text-sm font-bold text-slate-700">Parties</span>
                            <span className="text-[11px] text-slate-400">Manage customers & suppliers</span>
                        </div>
                        <div className="group rounded-xl bg-white p-4 shadow-sm border border-slate-200 hover:border-[#2bb673]/30 transition-all text-left">
                            <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#e6f6f1] text-[#2bb673]">
                                <Box size={18} />
                            </div>
                            <span className="block text-sm font-bold text-slate-700">Inventory</span>
                            <span className="text-[11px] text-slate-400">Real-time stock tracking</span>
                        </div>
                    </div>

                    {/* Bottom Status Card */}
                    <div className="mt-6 rounded-xl bg-white border border-slate-200 p-5 shadow-sm flex items-start space-x-4 text-left">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-500">
                            <BarChart3 size={20} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-800">Cashflow Insights</h3>
                            <p className="text-[11px] leading-relaxed text-slate-500">Monitor your money in and out with automated daily reporting.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
