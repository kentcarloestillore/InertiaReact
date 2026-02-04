import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();

        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <header>
                <h2 className="text-lg font-medium text-gray-900">
                    Profile Information
                </h2>

                <p className="mt-1 text-sm text-gray-600">
                    Update your account's profile information and email address.
                </p>
            </header>

            <form onSubmit={submit} className="mt-6 space-y-6">
                <div>
                    <InputLabel htmlFor="name" value="Name" />

                    <TextInput
                        id="name"
                        className="mt-1 block w-full"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        required
                        isFocused
                        autoComplete="name"
                    />

                    <InputError className="mt-2" message={errors.name} />
                </div>

                <div>
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        className="mt-1 block w-full"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        required
                        autoComplete="username"
                    />

                    <InputError className="mt-2" message={errors.email} />
                </div>

                <div>
                    <InputLabel htmlFor="mobile_number" value="Mobile Number" />

                    <TextInput
                        id="mobile_number"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.mobile_number}
                        onChange={(e) => setData('mobile_number', e.target.value)}
                        required
                        autoComplete="mobilenumber"
                        placeholder="Enter Mobile Number"
                    />

                    <InputError className="mt-2" message={errors.mobile_number} />
                </div>

                <div>
                    <InputLabel htmlFor="street" value="Purok / Street" />

                    <TextInput
                        id="street"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.street}
                        onChange={(e) => setData('street', e.target.value)}
                        required
                        autoComplete="street"
                        placeholder="Enter Street Address"
                    />

                    <InputError className="mt-2" message={errors.street} />
                </div>

                <div>
                    <InputLabel htmlFor="barangay" value="Barangay" />

                    <TextInput
                        id="barangay"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.barangay}
                        onChange={(e) => setData('barangay', e.target.value)}
                        required
                        autoComplete="barangay"
                        placeholder="Enter Barangay Address"
                    />

                    <InputError className="mt-2" message={errors.barangay} />
                </div>

                <div>
                    <InputLabel htmlFor="town" value="Town" />

                    <TextInput
                        id="town"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.town}
                        onChange={(e) => setData('town', e.target.value)}
                        required
                        autoComplete="town"
                        placeholder="Enter Town Address"
                    />

                    <InputError className="mt-2" message={errors.town} />
                </div>

                <div>
                    <InputLabel htmlFor="province" value="Province" />

                    <TextInput
                        id="province"
                        type="text"
                        className="mt-1 block w-full"
                        value={data.province}
                        onChange={(e) => setData('province', e.target.value)}
                        required
                        autoComplete="province"
                        placeholder="Enter Province Address"
                    />

                    <InputError className="mt-2" message={errors.province} />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div>
                        <p className="mt-2 text-sm text-gray-800">
                            Your email address is unverified.
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            >
                                Click here to re-send the verification email.
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <div className="mt-2 text-sm font-medium text-green-600">
                                A new verification link has been sent to your
                                email address.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4">
                    <PrimaryButton disabled={processing}>Save</PrimaryButton>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-gray-600">
                            Saved.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
