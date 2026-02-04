import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

function Index({ users }) {
    return (
        <AuthenticatedLayout>
            <Head title="User" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        {users.map(user => (
                            <div key={user.id} className="p-4 border rounded shadow">
                                <h1 className="text-lg font-bold">{user.name}</h1>
                                <p>{user.email}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </AuthenticatedLayout>

    );
}

export default Index;
