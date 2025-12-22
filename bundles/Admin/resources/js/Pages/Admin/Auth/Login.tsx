import InputError from '@admin/Components/input-error';
import { Button } from '@admin/Components/ui/button';
import { Checkbox } from '@admin/Components/ui/checkbox';
import { Input } from '@admin/Components/ui/input';
import { Label } from '@admin/Components/ui/label';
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

        post('/admin/login', {
            onFinish: () => reset('password'),
        });
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-neutral-100 p-6 dark:bg-neutral-900">
            <Head title="Admin Log in" />

            <div className="w-full max-w-md space-y-6 rounded-xl bg-white p-8 shadow-sm dark:bg-neutral-800">
                <div className="space-y-2 text-center">
                    <h1 className="text-2xl font-bold">Admin Login</h1>
                    <p className="text-sm text-neutral-500">Enter your credentials to access the admin panel</p>
                </div>

                {status && <div className="mb-4 text-sm font-medium text-green-600">{status}</div>}

                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            className="block w-full"
                            autoComplete="username"
                            onChange={(e) => setData('email', e.target.value)}
                        />
                        <InputError message={errors.email} />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            id="password"
                            type="password"
                            name="password"
                            value={data.password}
                            className="block w-full"
                            autoComplete="current-password"
                            onChange={(e) => setData('password', e.target.value)}
                        />
                        <InputError message={errors.password} />
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="flex items-center space-x-2">
                            <Checkbox name="remember" checked={data.remember} onCheckedChange={(checked) => setData('remember', !!checked)} />
                            <span className="text-sm text-neutral-600">Remember me</span>
                        </label>

                        {canResetPassword && (
                            <Link
                                href="/admin/forgot-password"
                                className="text-sm text-neutral-600 underline hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                            >
                                Forgot password?
                            </Link>
                        )}
                    </div>

                    <Button className="w-full" disabled={processing}>
                        Log in
                    </Button>
                </form>
            </div>
        </div>
    );
}
