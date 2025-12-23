import { useState } from 'react'
import { MoveLeft, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { toggleBetaUI } from '@/lib/navigation'

export function BetaUIToggle() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSwitchToClassic = async () => {
    setIsLoading(true)
    const success = await toggleBetaUI('trades_report', false)

    if (success) {
      // Reload current URL - Django will now serve the legacy template
      window.location.reload()
    } else {
      setIsLoading(false)
      alert('Failed to switch view. Please try again.')
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 gap-2 font-bold px-4 border-primary/20 hover:border-primary/40 hover:bg-primary/5 transition-all shadow-sm">
          <MoveLeft className="h-3.5 w-3.5 text-primary" />
          <span className="text-[11px] uppercase tracking-wider text-primary">Switch to Classic</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[440px]">
        <DialogHeader>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/5 mb-4">
            <MoveLeft className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-xl font-bold">Switch to Classic View?</DialogTitle>
          <DialogDescription className="text-sm py-2 leading-relaxed">
            You are currently using the enhanced React-based interface. Switching back will reload the application in its classic Django view.
            <br /><br />
            Don't worry, you can return to the Beta UI at any time from the classic settings.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="flex gap-2 pt-4">
          <Button
            variant="ghost"
            onClick={() => setIsOpen(false)}
            disabled={isLoading}
            className="flex-1 font-bold h-11"
          >
            Stay here
          </Button>
          <Button
            onClick={handleSwitchToClassic}
            disabled={isLoading}
            className="flex-1 font-bold h-11 shadow-lg shadow-primary/20"
          >
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Confirm Switch
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
