import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
            <h1 className="text-9xl font-extrabold text-blue-600 tracking-widest">404</h1>
            <div className="bg-blue-100 px-2 text-sm rounded rotate-12 absolute shadow-sm text-blue-600 font-semibold tracking-wider">
                Page Not Found
            </div>
            <p className="mt-8 text-2xl font-semibold text-gray-900 md:text-3xl">Whoops, that page is gone.</p>
            <p className="mt-4 mb-8 text-gray-500 max-w-lg">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link
                to="/"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all transform hover:-translate-y-1"
            >
                <svg className="mr-2 -ml-1 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Home
            </Link>
        </div>
    );
};

export default NotFound;
