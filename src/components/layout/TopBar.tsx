import { Maximize2, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useStore } from '@/store/useStore'

interface TopBarProps {
    onFitView: () => void
}

export function TopBar({ onFitView }: TopBarProps) {
    const setIsMobilePanelOpen = useStore((state) => state.setIsMobilePanelOpen)

    return (
        <div className="h-14 border-b border-border bg-background px-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md" />
                <h1 className="text-lg font-semibold">App Graph Builder</h1>
            </div>

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={onFitView}>
                    <Maximize2 className="h-4 w-4" />
                    Fit View
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    onClick={() => setIsMobilePanelOpen(true)}
                >
                    <Menu className="h-5 w-5" />
                </Button>
            </div>
        </div>
    )
}
