import ApplicationLogo from '@/Components/ApplicationLogo';
import NavLink from '@/Components/NavLink';
import { Link, usePage } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';

export default function Sidebar() {
    const user = usePage().props.auth.user;

    return (
        <div className="flex flex-col w-64 bg-white border-r border-gray-100 min-h-screen">
            <div className="flex shrink-0 items-center px-4 h-16">
                <Link href="/">
                    <ApplicationLogo className="block h-9 w-auto fill-current text-gray-800" />
                </Link>
            </div>
            <nav className="flex flex-col px-2 py-4 space-y-1">
                <NavLink
                    href={route('dashboard')}
                    active={route().current('dashboard')}
                >
                    Dashboard
                </NavLink>

                <NavLink
                    // href={route('plans')}
                    // active={route().current('plans')}
                >
                    Plans
                </NavLink>

                <NavLink
                    // href={route('clients')}
                    // active={route().current('clients')}
                >
                    Clients
                </NavLink>

                <NavLink
                    // href={route('subscriptions')}
                    // active={route().current('subscriptions')}
                >
                    Subscriptions
                </NavLink>

                <NavLink
                    // href={route('job_orders')}
                    // active={route().current('job_orders')}
                >
                    Job Orders
                </NavLink>

                <hr />

                <InputLabel htmlFor="Finance" value="Finance" />

                <NavLink
                    // href={route('billings')}
                    // active={route().current('billings')}
                >
                    Billings
                </NavLink>

                <NavLink
                    // href={route('for_disconnections')}
                    // active={route().current('for_disconnections')}
                >
                    For Disconnections
                </NavLink>

                <NavLink
                    // href={route('commissions')}
                    // active={route().current('commissions')}
                >
                    Commissions
                </NavLink>

                <NavLink
                    // href={route('cashflows')}
                    // active={route().current('cashflows')}
                >
                    Cashflows
                </NavLink>

                <NavLink
                    // href={route('invoices')}
                    // active={route().current('invoices')}
                >
                    Invoices
                </NavLink>

                <NavLink
                    // href={route('reports')}
                    // active={route().current('reports')}
                >
                    Reports
                </NavLink>

                <hr />

                <InputLabel htmlFor="Mikrotik" value="Mikrotik" />

                <NavLink
                    // href={route('mikrotik')}
                    // active={route().current('mikrotik')}
                >
                    Mikrotik
                </NavLink>

                <hr />

                <InputLabel htmlFor="Technical" value="Technical" />

                <NavLink
                    // href={route('attendances')}
                    // active={route().current('attendances')}
                >
                    Attendances
                </NavLink>

                <NavLink
                    // href={route('teams')}
                    // active={route().current('teams')}
                >
                    Teams
                </NavLink>

                <NavLink
                    // href={route('technicians')}
                    // active={route().current('technicians')}
                >
                    Technicians
                </NavLink>

                <NavLink
                    // href={route('tickets')}
                    // active={route().current('tickets')}
                >
                    Tickets
                </NavLink>

                <NavLink
                    // href={route('naps')}
                    // active={route().current('naps')}
                >
                    Naps
                </NavLink>

                <hr />

                <InputLabel htmlFor="System" value="System" />

                <NavLink
                    // href={route('announcements')}
                    // active={route().current('announcements')}
                >
                    Announcements
                </NavLink>

                <NavLink
                    href={route('users')}
                    active={route().current('users')}
                >
                    Users
                </NavLink>

                <NavLink
                    // href={route('company_profile')}
                    // active={route().current('company_profile')}
                >
                    Company Profile
                </NavLink>

                <InputLabel htmlFor="Sms" value="Sms" />


                {/* responsive sidebar */}
                <NavLink
                    className='-me-2 flex items-center sm:hidden'
                    href={route('profile.edit')}
                    active={route().current('profile,edit')}
                >
                    Profile
                </NavLink>

                <NavLink
                    className='-me-2 flex items-center sm:hidden'
                    method="post"
                    href={route('logout')}
                    as="button"
                >
                    Logout
                </NavLink>
            </nav>
        </div>
    );
}
