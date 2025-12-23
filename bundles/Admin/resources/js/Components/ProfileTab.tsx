import DeleteUser from '@admin/Components/DeleteUser';
import TwoFactorAuthenticationForm from '@admin/Components/TwoFactorAuthenticationForm';
import UpdatePasswordForm from '@admin/Components/UpdatePasswordForm';
import UpdateProfileInformationForm from '@admin/Components/UpdateProfileInformationForm';

export default function ProfileTab({
    mustVerifyEmail,
    status,
    twoFactorEnabled,
    requiresConfirmation,
}: {
    mustVerifyEmail: boolean;
    status?: string;
    twoFactorEnabled: boolean;
    requiresConfirmation: boolean;
}) {
    return (
        <div className="mx-auto max-w-2xl space-y-12 pb-12">
            <UpdateProfileInformationForm
                mustVerifyEmail={mustVerifyEmail}
                status={status}
            />

            <UpdatePasswordForm />

            <TwoFactorAuthenticationForm
                twoFactorEnabled={twoFactorEnabled}
                requiresConfirmation={requiresConfirmation}
            />

            <DeleteUser />
        </div>
    );
}
