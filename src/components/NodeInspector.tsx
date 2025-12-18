import { useState, useEffect } from 'react'
import { useStore } from '@/store/useStore'
import { useAppGraph } from '@/hooks/useAppGraph'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'
import type { NodeStatus, ServiceNodeData } from '@/types'

export function NodeInspector() {
    const selectedAppId = useStore((state) => state.selectedAppId)
    const selectedNodeId = useStore((state) => state.selectedNodeId)
    const activeTab = useStore((state) => state.activeInspectorTab)
    const setActiveTab = useStore((state) => state.setActiveInspectorTab)

    const { data: graphData } = useAppGraph(selectedAppId)

    const node = graphData?.nodes.find((n) => n.id === selectedNodeId)
    const [nodeName, setNodeName] = useState(node?.data.label || '')
    const [cpuValue, setCpuValue] = useState(node?.data.cpuValue || 0)

    useEffect(() => {
        if (node) {
            setNodeName(node.data.label)
            setCpuValue(node.data.cpuValue)
        }
    }, [node])

    if (!node) return null

    const getStatusVariant = (status: NodeStatus) => {
        switch (status) {
            case 'Healthy':
                return 'success'
            case 'Degraded':
                return 'warning'
            case 'Down':
                return 'destructive'
            default:
                return 'default'
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Service Node</h3>
                <Badge variant={getStatusVariant(node.data.status)}>
                    {node.data.status}
                </Badge>
            </div>

            <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">Node Name</label>
                <Input
                    value={nodeName}
                    onChange={(e) => setNodeName(e.target.value)}
                    placeholder="Enter node name"
                />
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="w-full">
                    <TabsTrigger value="config" className="flex-1">Config</TabsTrigger>
                    <TabsTrigger value="runtime" className="flex-1">Runtime</TabsTrigger>
                </TabsList>

                <TabsContent value="config" className="space-y-4">
                    <div className="space-y-3">
                        <label className="text-xs font-medium text-muted-foreground">
                            CPU Allocation (GB)
                        </label>
                        <Slider
                            value={[cpuValue]}
                            onValueChange={([value]) => setCpuValue(value)}
                            max={100}
                            step={1}
                            className="w-full"
                        />
                        <div className="flex items-center gap-2">
                            <Input
                                type="number"
                                value={cpuValue}
                                onChange={(e) => setCpuValue(Number(e.target.value))}
                                min={0}
                                max={100}
                                className="w-20"
                            />
                            <span className="text-xs text-muted-foreground">GB</span>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-medium text-muted-foreground">Memory</label>
                        <div className="flex gap-2">
                            <button className="flex-1 px-3 py-2 text-xs rounded-md border border-input hover:bg-accent">
                                0.05 GB
                            </button>
                            <button className="flex-1 px-3 py-2 text-xs rounded-md border border-input hover:bg-accent">
                                10.00 GB
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-medium text-muted-foreground">Region</label>
                        <div className="grid grid-cols-2 gap-2">
                            <button className="px-3 py-2 text-xs rounded-md border border-input hover:bg-accent">
                                Disk
                            </button>
                            <button className="px-3 py-2 text-xs rounded-md border border-input hover:bg-accent">
                                Region
                            </button>
                        </div>
                    </div>
                </TabsContent>

                <TabsContent value="runtime" className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                        Runtime metrics and monitoring data will appear here.
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Uptime</span>
                            <span className="font-medium">99.9%</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Requests/min</span>
                            <span className="font-medium">1,234</span>
                        </div>
                        <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Latency (avg)</span>
                            <span className="font-medium">45ms</span>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
