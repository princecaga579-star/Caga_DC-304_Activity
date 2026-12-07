
import FavoriteButton from "./favorite-button";

export default function ProjectPage() {
    return (
        <main className="max-w-5xl mx-auto p-8">
            <h1 className="text-4xl font-bold mb-4">
                My Project
            </h1>

            <p className="text-gray-600">
                This is my project description.
            </p>

            <FavoriteButton />
        </main>
    );
}
