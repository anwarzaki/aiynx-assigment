import { useQuery } from '@tanstack/react-query'
import { fetchAppGraph } from '@/api/mockApi'

export function useAppGraph(appId: string | null) {
    return useQuery({
        queryKey: ['appGraph', appId],
        queryFn: () => fetchAppGraph(appId!),
        enabled: !!appId,
    })
}
