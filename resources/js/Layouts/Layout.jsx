import { Link } from "@inertiajs/react"

export default function Layout({ children, title }) {
    return (
        <>
            <header>
                <nav>
                    <Link href="/">Home</Link>
                    <Link href="/about">About</Link>
                    <Link href="/contact">Contact</Link>
                </nav>
            </header>

            <main>
                {children}
            </main>
        </>
    )
}
