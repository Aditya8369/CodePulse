import CodebaseTopography3D from '@/components/topography/CodebaseTopography3D';

export const metadata = {
    title: '3D Spatial Codebase Topography | CodePulse',
    description: 'WebGL architectural heatmap and interactive interface blast radius simulator',
};

export default function TopographyPage() {
    return (
        <main className="mx-auto max-w-7xl space-y-4 p-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-slate-100">
                    3D Spatial Codebase Topography
                </h1>
                <p className="text-sm text-slate-400">
                    Inspect module complexity elevation, LOC footprint, live developer cursor luminescence, and
                    simulate interface breaking-change blast radii before merge.
                </p>
            </div>
            <CodebaseTopography3D />
        </main>
    );
}