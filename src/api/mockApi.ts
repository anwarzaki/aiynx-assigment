import type { App, AppGraph, NodeStatus } from '@/types'

// Simulated latency for realistic loading states
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

const mockApps: App[] = [
    {
        id: 'supertokens-golang',
        name: 'supertokens-golang',
        description: 'Golang authentication service',
    },
    {
        id: 'supertokens-java',
        name: 'supertokens-java',
        description: 'Java authentication service',
    },
    {
        id: 'supertokens-python',
        name: 'supertokens-python',
        description: 'Python authentication service',
    },
]

const createMockGraph = (appId: string): AppGraph => {
    const statuses: NodeStatus[] = ['Healthy', 'Degraded', 'Down']
    const getRandomStatus = () => statuses[Math.floor(Math.random() * statuses.length)]

    const nodeStyle = {
        backgroundColor: '#ffffff',
        color: '#1e293b',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '12px 16px',
        fontSize: '14px',
        fontWeight: '500',
    }

    return {
        nodes: [
            {
                id: `${appId}-node-1`,
                type: 'default',
                position: { x: 100, y: 100 },
                data: {
                    label: 'Postgres',
                    status: getRandomStatus(),
                    cpuValue: 2,
                },
                style: nodeStyle,
            },
            {
                id: `${appId}-node-2`,
                type: 'default',
                position: { x: 400, y: 100 },
                data: {
                    label: 'Redis',
                    status: getRandomStatus(),
                    cpuValue: 2,
                },
                style: nodeStyle,
            },
            {
                id: `${appId}-node-3`,
                type: 'default',
                position: { x: 250, y: 300 },
                data: {
                    label: 'MongoDB',
                    status: getRandomStatus(),
                    cpuValue: 2,
                },
                style: nodeStyle,
            },
        ],
        edges: [
            {
                id: `${appId}-edge-1`,
                source: `${appId}-node-1`,
                target: `${appId}-node-2`,
            },
            {
                id: `${appId}-edge-2`,
                source: `${appId}-node-2`,
                target: `${appId}-node-3`,
            },
        ],
    }
}

export async function fetchApps(): Promise<App[]> {
    await delay(800)
    return mockApps
}

export async function fetchAppGraph(appId: string): Promise<AppGraph> {
    await delay(600)
    return createMockGraph(appId)
}
