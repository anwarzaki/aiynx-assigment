import { AppSelector } from '@/components/AppSelector'
import { NodeInspector } from '@/components/NodeInspector'
import { useStore } from '@/store/useStore'
import { Sheet, SheetContent } from '@/components/ui/sheet'

export function RightPanel() {
    const selectedNodeId = useStore((state) => state.selectedNodeId)
    const isMobilePanelOpen = useStore((state) => state.isMobilePanelOpen)
    const setIsMobilePanelOpen = useStore((state) => state.setIsMobilePanelOpen)

    const content = (
        <div className="flex flex-col h-full">
            <AppSelector />
            {selectedNodeId && (
                <>
                    <div className="border-t border-border my-4" />
                    <NodeInspector />
                </>
            )}
        </div>
    )

    return (
        <>
            {/* Desktop Panel */}
            <div className="hidden md:block w-80 border-l border-border bg-background p-4 overflow-y-auto">
                {content}
            </div>

            {/* Mobile Sheet */}
            <Sheet open={isMobilePanelOpen} onOpenChange={setIsMobilePanelOpen}>
                <SheetContent>
                    {content}
                </SheetContent>
            </Sheet>
        </>
    )
}
