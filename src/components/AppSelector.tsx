import { useApps } from '@/hooks/useApps'
import { useStore } from '@/store/useStore'
import { ChevronRight, Search, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export function AppSelector() {
    const { data: apps, isLoading, isError } = useApps()
    const selectedAppId = useStore((state) => state.selectedAppId)
    const setSelectedAppId = useStore((state) => state.setSelectedAppId)

    if (isLoading) {
        return (
            <div className="space-y-3">
                <h2 className="text-sm font-semibold text-foreground">Application</h2>
                <div className="space-y-2">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-12 bg-muted animate-pulse rounded-md" />
                    ))}
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="space-y-3">
                <h2 className="text-sm font-semibold text-foreground">Application</h2>
                <div className="text-sm text-destructive">Failed to load applications</div>
            </div>
        )
    }

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold text-foreground">Application</h2>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                    <Plus className="h-4 w-4" />
                </Button>
            </div>

            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search..." className="pl-8 h-9" />
            </div>

            <div className="space-y-1">
                {apps?.map((app) => (
                    <button
                        key={app.id}
                        onClick={() => setSelectedAppId(app.id)}
                        className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm transition-colors ${selectedAppId === app.id
                                ? 'bg-primary/10 text-primary font-medium'
                                : 'hover:bg-accent text-foreground'
                            }`}
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-xs font-semibold">
                                {app.name.charAt(0).toUpperCase()}
                            </div>
                            <span className="truncate">{app.name}</span>
                        </div>
                        <ChevronRight className="h-4 w-4 flex-shrink-0" />
                    </button>
                ))}
            </div>
        </div>
    )
}
