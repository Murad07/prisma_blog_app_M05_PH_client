'use client'

import { useEffect } from "react";

export default function AboutError({ error, reset }: { error: Error, reset: () => void }) {

    useEffect(() => {
        console.log(error)
        // Log the error to an error reporting service
    })

    return (
        <div className="flex items-center justify-center min-h-screen">
            <h1 className="text-2xl font-bold text-red-600">Failed to load About Page.</h1>
        </div>
    );
}