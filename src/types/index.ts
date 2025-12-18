import type { Node, Edge } from '@xyflow/react'

export type NodeStatus = 'Healthy' | 'Degraded' | 'Down'

export interface App {
    id: string
    name: string
    description: string
}

export interface ServiceNodeData {
    label: string
    status: NodeStatus
    cpuValue: number
    [key: string]: unknown
}

export type ServiceNode = Node<ServiceNodeData, 'default'>

export interface AppGraph {
    nodes: ServiceNode[]
    edges: Edge[]
}
