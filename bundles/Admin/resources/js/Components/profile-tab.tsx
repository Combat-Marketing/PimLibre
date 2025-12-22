import DeleteUser from '@admin/Components/delete-user';
import TwoFactorAuthenticationForm from '@admin/Components/two-factor-authentication-form';
import UpdatePasswordForm from '@admin/Components/update-password-form';
import UpdateProfileInformationForm from '@admin/Components/update-profile-information-form';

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
