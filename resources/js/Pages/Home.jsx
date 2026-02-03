import Layout from "../Layouts/Layout";

function Home() {
    return (
        <h1 className="mx-auto text-center">Hello</h1>
    );
}

Home.layout = page => (
    <Layout title="Welcome">
        {page}
    </Layout>
);

export default Home;
