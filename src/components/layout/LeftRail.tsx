import { Github, Home, Settings, Database, Network } from 'lucide-react'

export function LeftRail() {
    const navItems = [
        { icon: Home, label: 'Home' },
        { icon: Network, label: 'Graph' },
        { icon: Database, label: 'Data' },
        { icon: Settings, label: 'Settings' },
        { icon: Github, label: 'GitHub' },
    ]

    return (
        <div className="w-16 border-r border-border bg-background flex flex-col items-center py-4 gap-4">
            {navItems.map((item) => (
                <button
                    key={item.label}
                    className="w-10 h-10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
                    title={item.label}
                >
                    <item.icon className="h-5 w-5" />
                </button>
            ))}
        </div>
    )
}
