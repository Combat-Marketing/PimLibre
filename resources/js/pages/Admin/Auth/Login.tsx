import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/actions/Laravel/Fortify/Http/Controllers/AuthenticatedSessionController';
import { Form, Head, Link } from '@inertiajs/react';

interface LoginProps {
    status?: string;
}

export default function Login({ status }: LoginProps) {
    return (
        <div className="relative flex min-h-screen items-center justify-center bg-gray-900 p-4">
            <Head title="Admin Log in" />

            {/* Background Image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-50"
                style={{
                    backgroundImage: 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920")',
                }}
            />

            {/* Overlay for better readability */}
            <div className="absolute inset-0 z-10 bg-black/30 backdrop-blur-sm" />

            <div className="relative z-20 w-full max-w-md">
                <div className="overflow-hidden rounded-2xl bg-white/90 shadow-2xl backdrop-blur-md dark:bg-gray-800/90">
                    <div className="p-8">
                        <div className="mb-8 text-center">
                            <Link href="/" className="inline-block text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                                Pim<span className="text-blue-600">Libre</span>
                            </Link>
                            <h2 className="mt-4 text-xl font-semibold text-gray-700 dark:text-gray-200">Admin Control Panel</h2>
                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Please enter your credentials to continue</p>
                        </div>

                        {status && <div className="mb-4 text-center text-sm font-medium text-green-600">{status}</div>}

                        <Form {...store.form()} resetOnSuccess={['password']} className="space-y-6">
                            {({ processing, errors }) => (
                                <>
                                    <div className="space-y-2">
                                        <Label htmlFor="email" className="text-gray-700 dark:text-gray-300">
                                            Email Address
                                        </Label>
                                        <Input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="email"
                                            placeholder="admin@pimlibre.com"
                                            className="block w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        />
                                        <InputError message={errors.email} />
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <Label htmlFor="password" text-gray-700 dark:text-gray-300>
                                                Password
                                            </Label>
                                        </div>
                                        <Input
                                            id="password"
                                            type="password"
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="••••••••"
                                            className="block w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                                        />
                                        <InputError message={errors.password} />
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-2">
                                            <Checkbox id="remember" name="remember" tabIndex={3} className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                                            <Label htmlFor="remember" className="text-sm text-gray-600 dark:text-gray-400">
                                                Remember me
                                            </Label>
                                        </div>
                                    </div>

                                    <Button type="submit" className="w-full bg-blue-600 py-3 text-white transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2" tabIndex={4} disabled={processing}>
                                        {processing && <Spinner className="mr-2 h-4 w-4" />}
                                        Sign In
                                    </Button>
                                </>
                            )}
                        </Form>
                    </div>
                </div>
                <div className="mt-8 text-center text-sm text-white/80">
                    &copy; {new Date().getFullYear()} PimLibre. All rights reserved.
                </div>
            </div>
        </div>
    );
}
