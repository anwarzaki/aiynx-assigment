import { useCallback, useEffect, useRef } from 'react'
import {
    ReactFlow,
    Background,
    BackgroundVariant,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    type Node,
    type Edge,
    ReactFlowProvider,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useAppGraph } from '@/hooks/useAppGraph'
import { useStore } from '@/store/useStore'
import type { ServiceNodeData } from '@/types'

function CanvasInner({ onFitView }: { onFitView: (fn: () => void) => void }) {
    const selectedAppId = useStore((state) => state.selectedAppId)
    const selectedNodeId = useStore((state) => state.selectedNodeId)
    const setSelectedNodeId = useStore((state) => state.setSelectedNodeId)

    const { data: graphData, isLoading, isError } = useAppGraph(selectedAppId)
    const [nodes, setNodes, onNodesChange] = useNodesState<Node<ServiceNodeData>>([])
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([])
    const reactFlowInstance = useRef<any>(null)

    useEffect(() => {
        if (graphData) {
            setNodes(graphData.nodes)
            setEdges(graphData.edges)
        }
    }, [graphData, setNodes, setEdges])

    useEffect(() => {
        if (reactFlowInstance.current && nodes.length > 0) {
            setTimeout(() => {
                reactFlowInstance.current?.fitView({ padding: 0.2 })
            }, 100)
        }
    }, [nodes.length])

    useEffect(() => {
        onFitView(() => {
            reactFlowInstance.current?.fitView({ padding: 0.2 })
        })
    }, [onFitView])

    const onNodeClick = useCallback(
        (_event: React.MouseEvent, node: Node) => {
            setSelectedNodeId(node.id)
        },
        [setSelectedNodeId]
    )

    const onPaneClick = useCallback(() => {
        setSelectedNodeId(null)
    }, [setSelectedNodeId])

    const onNodesDelete = useCallback(
        (deleted: Node[]) => {
            const deletedIds = deleted.map((n) => n.id)
            if (deletedIds.includes(selectedNodeId!)) {
                setSelectedNodeId(null)
            }
        },
        [selectedNodeId, setSelectedNodeId]
    )

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Delete' || event.key === 'Backspace') {
                if (selectedNodeId && document.activeElement?.tagName !== 'INPUT') {
                    setNodes((nds) => nds.filter((n) => n.id !== selectedNodeId))
                    setEdges((eds) => eds.filter((e) => e.source !== selectedNodeId && e.target !== selectedNodeId))
                    setSelectedNodeId(null)
                }
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [selectedNodeId, setNodes, setEdges, setSelectedNodeId])

    if (!selectedAppId) {
        return (
            <div className="flex items-center justify-center h-full bg-muted/20">
                <div className="text-center space-y-2">
                    <p className="text-lg font-medium text-muted-foreground">No app selected</p>
                    <p className="text-sm text-muted-foreground">Select an application to view its graph</p>
                </div>
            </div>
        )
    }

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full bg-muted/20">
                <div className="text-center space-y-2">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-sm text-muted-foreground">Loading graph...</p>
                </div>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="flex items-center justify-center h-full bg-muted/20">
                <div className="text-center space-y-2">
                    <p className="text-lg font-medium text-destructive">Failed to load graph</p>
                    <p className="text-sm text-muted-foreground">Please try again later</p>
                </div>
            </div>
        )
    }

    return (
        <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onNodesDelete={onNodesDelete}
            onInit={(instance) => {
                reactFlowInstance.current = instance
            }}
            fitView
            className="bg-muted/20"
            defaultEdgeOptions={{
                style: { strokeWidth: 2, stroke: '#94a3b8' },
            }}
            nodesDraggable={true}
            nodesConnectable={false}
            elementsSelectable={true}
        >
            <Background variant={BackgroundVariant.Dots} gap={16} size={1} color="#94a3b8" />
            <Controls />
            <MiniMap
                nodeColor={(node) => {
                    const status = (node.data as any).status
                    if (status === 'Healthy') return '#22c55e'
                    if (status === 'Degraded') return '#eab308'
                    if (status === 'Down') return '#ef4444'
                    return '#94a3b8'
                }}
                className="bg-background border border-border"
            />
        </ReactFlow>
    )
}

export function Canvas({ onFitView }: { onFitView: (fn: () => void) => void }) {
    return (
        <ReactFlowProvider>
            <CanvasInner onFitView={onFitView} />
        </ReactFlowProvider>
    )
}
