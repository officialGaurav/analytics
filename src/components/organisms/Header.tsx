export default function Header() {
    return (
        <header className="bg-white border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">GM</div>
                        <div className="hidden sm:block">
                            <p className="text-sm font-semibold">Drive</p>
                        </div>
                    </div>

                    {/* <div className="flex-1 px-4">
                        <div className="max-w-2xl mx-auto">
                            <input
                                className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-200"
                                placeholder="Search insights, distributors, campaigns..."
                            />
                        </div>
                    </div> */}

                    <div className="flex items-center space-x-4">
                        <button className="hidden md:inline-flex items-center px-3 py-2 rounded-md bg-gray-100">Insights</button>
                        <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center">🔔</div>
                        <div className="w-9 h-9 rounded-full overflow-hidden">
                            <img alt="avatar" src="/avatar.png" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    )

}