export default function Loading() {
    return (
        <div className="w-full h-full p-4 md:p-6 animate-pulse flex flex-col gap-4 md:gap-6">
            <div className="flex justify-between items-center gap-4">
                <div className="h-8 bg-slate-200/60 rounded-lg w-48"></div>
                <div className="h-10 bg-slate-200/60 rounded-xl w-32"></div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="h-28 bg-white rounded-2xl border border-slate-100 shadow-sm"></div>
                <div className="h-28 bg-white rounded-2xl border border-slate-100 shadow-sm"></div>
                <div className="h-28 bg-white rounded-2xl border border-slate-100 shadow-sm"></div>
                <div className="h-28 bg-white rounded-2xl border border-slate-100 shadow-sm"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="h-64 bg-white rounded-2xl border border-slate-100 shadow-sm"></div>
                <div className="h-64 bg-white rounded-2xl border border-slate-100 shadow-sm"></div>
            </div>
        </div>
    );
}
