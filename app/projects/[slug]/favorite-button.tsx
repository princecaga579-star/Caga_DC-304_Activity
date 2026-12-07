
"use client";

import { useState } from "react";

export default function FavoriteButton() {
    const [isFavorite, setIsFavorite] = useState(false);

    return (
        <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="mt-4 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
        >
            {isFavorite ? "Favorited" : "Add to favorites"}
        </button>
    );
}
