import React, { use, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
const navigate = useNavigate();
const dispatch = useDispatch();
    const logout = () => {
        localStorage.clear();
        dispatch(logout());
        navigate("/login");
    };
    return (
        <header className="bg-white shadow-sm">
            <nav
                className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
                aria-label="Global"
            >

                {/* Mobile menu button */}
                <div className="flex lg:hidden">
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(true)}
                        className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                    >
                        <span className="sr-only">Open main menu</span>
                        <svg
                            className="size-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                            />
                        </svg>
                    </button>
                </div>

                {/* Desktop menu */}
                <div className="hidden lg:flex lg:gap-x-12">
                    <Link to="/" className="text-md font-bold text-gray-900 hover:text-indigo-600">
                        E-Commerce
                    </Link>
                </div>

                {/* Desktop login */}
                <div className="hidden lg:flex lg:flex-1 lg:justify-end">
                    <Link
                    onClick={logout}
                        className="text-sm font-semibold text-gray-900 hover:text-indigo-600"
                    >
                        Logout <span aria-hidden="true">&rarr;</span>
                    </Link>
                </div>
            </nav>

            {/* Mobile menu panel */}
            {mobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-50 bg-gray-900/50 backdrop-blur-sm">
                    <div className="fixed right-0 top-0 h-full w-3/4 bg-white shadow-xl p-6 overflow-y-auto">
                        <div className="flex items-center justify-between mb-8">
                            <Link to="/" className="-m-1.5 p-1.5 flex items-center gap-2">
                                <span className="text-md font-bold text-gray-900 text-lg">
                                    E-Commerce
                                </span>
                            </Link>
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="rounded-md p-2.5 text-gray-700 hover:bg-gray-100"
                            >
                                <svg
                                    className="size-6"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M6 18L18 6M6 6l12 12"
                                    />
                                </svg>
                            </button>
                        </div>

                        <div className="space-y-4">
                            <Link
                                className="block text-base font-semibold text-gray-900 hover:text-indigo-600"
                                to={'/'}
                            >
                                Home
                            </Link>
                            <Link
                                className="block text-base font-semibold text-indigo-600 mt-6"
                                onClick={logout}
                            >
                                Logout →
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}