export default async function AboutPage() {

    await new Promise((resolve) => setTimeout(resolve, 4000));

    throw new Error("Simulated error for testing the About page error boundary.");
    return (
        <div>
            <h1>About Us</h1>
            <p>This is the about page of our application.</p>
        </div>
    );
}