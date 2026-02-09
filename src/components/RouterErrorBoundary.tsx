import { useRouteError, Link } from 'react-router-dom';

export default function RouterErrorBoundary() {
    const error = useRouteError() as Error;

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
            <div className="max-w-2xl w-full bg-white rounded-3xl shadow-lg p-10 md:p-16 text-center">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg
                        className="w-10 h-10 text-red-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                    </svg>
                </div>

                <h1 className="text-4xl md:text-5xl font-semibold tracking-tight mb-4">
                    Oops! Something went wrong
                </h1>
                <p className="text-gray-600 text-lg mb-8">
                    We encountered an unexpected error. Don't worry, our team has been notified.
                </p>

                {import.meta.env.DEV && error && (
                    <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-8 text-left">
                        <h3 className="font-semibold text-red-900 mb-2">Error Details:</h3>
                        <p className="text-sm text-red-800 font-mono mb-3">
                            {error.toString()}
                        </p>
                        {error.stack && (
                            <details className="text-xs text-red-700">
                                <summary className="cursor-pointer font-semibold mb-2">
                                    Stack Trace
                                </summary>
                                <pre className="whitespace-pre-wrap overflow-auto max-h-60 bg-red-100 p-3 rounded">
                                    {error.stack}
                                </pre>
                            </details>
                        )}
                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => window.location.reload()}
                        className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-gray-800 transition-colors"
                    >
                        Try Again
                    </button>
                    <Link
                        to="/"
                        className="px-8 py-3 bg-gray-100 text-gray-900 rounded-full font-medium hover:bg-gray-200 transition-colors"
                    >
                        Go to Homepage
                    </Link>
                </div>
            </div>
        </div>
    );
}
