import InputError from '@admin/Components/InputError';
import PimlibreLogoIcon from '@admin/Components/PimLibreLogoIcon';
import { Button } from '@admin/Components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@admin/Components/ui/Card';
import { Checkbox } from '@admin/Components/ui/Checkbox';
import { Input } from '@admin/Components/ui/Input';
import { Label } from '@admin/Components/ui/Label';
import { store as loginStore } from '@/actions/Laravel/Fortify/Http/Controllers/AuthenticatedSessionController';
import { create as forgotPasswordLink } from '@/actions/Laravel/Fortify/Http/Controllers/PasswordResetLinkController';
import { Head, Link, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

export default function Login({ status, canResetPassword }: { status?: string; canResetPassword?: boolean }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(loginStore.url(), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="bg-linear-to-br flex min-h-screen items-center justify-center from-blue-600 via-indigo-600 to-purple-700 p-6">
            <Head title="Admin Log in" />

            <div className="flex w-full max-w-md flex-col gap-6">
                <Link
                    href="/"
                    className="flex items-center gap-2 self-center font-medium text-white"
                >
                    <div className="flex h-12 w-12 items-center justify-center">
                        <PimlibreLogoIcon className="size-12 fill-current" />
                    </div>
                </Link>

                <Card className="border-none bg-white shadow-2xl dark:bg-white">
                    <CardHeader className="space-y-1 text-center">
                        <CardTitle className="text-2xl font-bold text-neutral-900">Admin Login</CardTitle>
                        <p className="text-sm text-neutral-500">Enter your credentials to access the admin panel</p>
                    </CardHeader>

                    <CardContent>
                        {status && <div className="mb-4 text-sm font-medium text-green-600">{status}</div>}

                        <form onSubmit={submit} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-neutral-700">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={data.email}
                                    className="block w-full border-neutral-200 bg-white text-neutral-900 focus:ring-indigo-500"
                                    autoComplete="username"
                                    onChange={(e) => setData('email', e.target.value)}
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password" title="password" className="text-neutral-700">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    name="password"
                                    value={data.password}
                                    className="block w-full border-neutral-200 bg-white text-neutral-900 focus:ring-indigo-500"
                                    autoComplete="current-password"
                                    onChange={(e) => setData('password', e.target.value)}
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center justify-between">
                                <label className="flex items-center space-x-2">
                                    <Checkbox
                                        name="remember"
                                        checked={data.remember}
                                        onCheckedChange={(checked) => setData('remember', !!checked)}
                                        className="border-neutral-300"
                                    />
                                    <span className="text-sm text-neutral-600">Remember me</span>
                                </label>

                                {canResetPassword && (
                                    <Link
                                        href={forgotPasswordLink.url()}
                                        className="text-sm text-indigo-600 underline hover:text-indigo-800"
                                    >
                                        Forgot password?
                                    </Link>
                                )}
                            </div>

                            <Button className="w-full bg-indigo-600 text-white hover:bg-indigo-700" disabled={processing}>
                                Log in
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
