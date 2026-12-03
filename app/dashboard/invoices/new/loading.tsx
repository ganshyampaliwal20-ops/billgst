export default function Loading() {
    return (
        <div className="w-full min-h-screen bg-[#F7F8FC] p-4 md:p-6 animate-pulse flex flex-col gap-4">
            <div className="h-24 bg-white rounded-2xl border border-slate-200"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 flex flex-col gap-4">
                    <div className="h-44 bg-white rounded-2xl border border-slate-200"></div>
                    <div className="h-64 bg-white rounded-2xl border border-slate-200"></div>
                </div>
                <div className="h-80 bg-white rounded-2xl border border-slate-200"></div>
            </div>
        </div>
    );
}
