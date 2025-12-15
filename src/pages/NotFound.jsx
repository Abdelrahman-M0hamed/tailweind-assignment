import React from 'react'

export default function NotFound() {
    return <>
        <div className="flex justify-center bg-[#1abc9c] items-center h-[80vh] text-center">
            <div>
                <h1 className="text-4xl text-red-600 font-bold mb-4">Not Found</h1>
                <h5 className="text-lg text-red-600 mb-2">This page doesn't exist.</h5>
                <p className="text-red-600">
                    Please check the URL or go back to the Home page.
                </p>
            </div>
        </div>

    </>
}