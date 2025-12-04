import { useState } from 'react'
import { FlaskConical, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { toggleBetaUI, getLegacyUrl, isBetaUIEnabled } from '@/lib/navigation'

export function BetaUIToggle() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [enabled, setEnabled] = useState(isBetaUIEnabled())

  const handleToggle = async (checked: boolean) => {
    setIsLoading(true)
    const success = await toggleBetaUI('trades_report', checked)
    
    if (success) {
      setEnabled(checked)
      // Reload the page to apply the change
      setTimeout(() => {
        window.location.reload()
      }, 500)
    } else {
      setIsLoading(false)
      // Could show error toast here
      alert('Failed to update preference. Please try again.')
    }
  }

  const handleSwitchToLegacy = () => {
    window.location.href = getLegacyUrl()
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <FlaskConical className="h-4 w-4" />
          <span className="hidden sm:inline">Beta UI</span>
          <Badge variant="secondary" className="ml-1">
            {enabled ? 'ON' : 'OFF'}
          </Badge>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FlaskConical className="h-5 w-5" />
            Beta UI Settings
          </DialogTitle>
          <DialogDescription>
            You're using the new React-based interface. Toggle beta mode or
            switch back to the classic view.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex items-center justify-between space-x-4 rounded-lg border p-4">
            <div className="flex-1 space-y-1">
              <Label htmlFor="beta-toggle" className="text-sm font-medium">
                Enable Beta UI
              </Label>
              <p className="text-sm text-muted-foreground">
                Use the new React interface for Trades Report
              </p>
            </div>
            <Switch
              id="beta-toggle"
              checked={enabled}
              onCheckedChange={handleToggle}
              disabled={isLoading}
            />
          </div>

          <div className="rounded-lg bg-muted p-4">
            <h4 className="mb-2 text-sm font-semibold">What's New?</h4>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Modern, responsive design</li>
              <li>• Improved performance and speed</li>
              <li>• Enhanced data table interactions</li>
              <li>• Better mobile experience</li>
            </ul>
          </div>

          <div className="rounded-lg border border-orange-200 bg-orange-50 p-4 dark:border-orange-800 dark:bg-orange-950">
            <p className="text-sm text-orange-900 dark:text-orange-100">
              <strong>Note:</strong> This is a beta version. If you encounter
              any issues, you can switch back to the classic view at any time.
            </p>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row">
          <Button
            variant="outline"
            onClick={handleSwitchToLegacy}
            className="w-full sm:w-auto"
          >
            Switch to Classic View
          </Button>
          <Button
            onClick={() => setIsOpen(false)}
            disabled={isLoading}
            className="w-full sm:w-auto"
          >
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isLoading ? 'Saving...' : 'Done'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
