import { DashboardLayout } from '@/components/dashboard'
import { Button, Card, CardHeader, CardTitle, CardContent, Input } from '@/components/ui'

export default function SettingsPage() {
  return (
    <DashboardLayout title="Settings" description="Manage your account and integrations">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Settings */}
        <div className="space-y-6 lg:col-span-2">
          {/* POS Integrations */}
          <Card>
            <CardHeader>
              <CardTitle>POS Integrations</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-6 text-sm text-gray-500 dark:text-gray-400">
                Connect your point-of-sale system to automatically sync sales and menu items.
              </p>

              <div className="space-y-4">
                {/* Clover */}
                <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                      <svg className="h-6 w-6 text-green-600 dark:text-green-400" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Clover</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Sync orders and menu items from Clover POS
                      </p>
                    </div>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>

                {/* Toast */}
                <div className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30">
                      <svg className="h-6 w-6 text-orange-600 dark:text-orange-400" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18.06 22.99h1.66c.84 0 1.53-.64 1.63-1.46L23 5.05l-5 5 1.06 12.94zM12.06 5.99L3 16.93l5-5 4.06-5.94zM5.66 22.99h12.68L12 11.06l-6.34 11.93z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Toast</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Sync orders and menu items from Toast POS
                      </p>
                    </div>
                  </div>
                  <Button variant="outline">Connect</Button>
                </div>

                {/* Square (Coming Soon) */}
                <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50 p-4 opacity-60 dark:border-gray-700 dark:bg-gray-800/50">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-200 dark:bg-gray-700">
                      <svg className="h-6 w-6 text-gray-500" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M3 3h18v18H3V3zm16.5 16.5v-15h-15v15h15zM7.5 7.5h9v9h-9v-9z"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">Square</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Coming soon
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" disabled>Coming Soon</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Restaurant Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Restaurant Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input label="Restaurant Name" placeholder="Your Restaurant" />
                <Input label="Email" type="email" placeholder="contact@restaurant.com" />
                <Input label="Phone" type="tel" placeholder="+1 (555) 000-0000" />
                <Input label="Address" placeholder="123 Main St" />
              </div>
              <div className="mt-6">
                <Button variant="primary">Save Changes</Button>
              </div>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { label: 'Low stock alerts', description: 'Get notified when items fall below par level' },
                  { label: 'Expiration warnings', description: 'Alert 2 days before items expire' },
                  { label: 'Daily summary', description: 'Receive a daily report of inventory status' },
                  { label: 'Sales sync updates', description: 'Notify when sales are synced from POS' },
                ].map((setting, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{setting.label}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{setting.description}</p>
                    </div>
                    <label className="relative inline-flex cursor-pointer items-center">
                      <input type="checkbox" className="peer sr-only" defaultChecked={i < 2} />
                      <div className="peer h-6 w-11 rounded-full bg-gray-200 after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-green-600 peer-checked:after:translate-x-full peer-checked:after:border-white dark:bg-gray-700"></div>
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account */}
          <Card>
            <CardHeader>
              <CardTitle>Account</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
                  <span className="text-xl font-bold">R</span>
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Restaurant Owner</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">owner@restaurant.com</p>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                <Button variant="outline" className="w-full">Edit Profile</Button>
                <Button variant="ghost" className="w-full text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-900/20">
                  Sign Out
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Subscription */}
          <Card>
            <CardHeader>
              <CardTitle>Subscription</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-gradient-to-r from-green-500 to-green-600 p-4 text-white">
                <p className="text-sm opacity-80">Current Plan</p>
                <p className="mt-1 text-xl font-bold">Free Trial</p>
                <p className="mt-2 text-sm opacity-80">14 days remaining</p>
              </div>
              <div className="mt-4">
                <Button variant="outline" className="w-full">Upgrade Plan</Button>
              </div>
            </CardContent>
          </Card>

          {/* API Keys */}
          <Card>
            <CardHeader>
              <CardTitle>API Keys</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                Use API keys for custom integrations
              </p>
              <div className="rounded-lg bg-gray-100 p-3 font-mono text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                ks_live_••••••••••••••••
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm">Reveal</Button>
                <Button variant="outline" size="sm">Regenerate</Button>
              </div>
            </CardContent>
          </Card>

          {/* Danger Zone */}
          <Card className="border-red-200 dark:border-red-900/50">
            <CardHeader>
              <CardTitle className="text-red-600 dark:text-red-400">Danger Zone</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
                Permanently delete your account and all data
              </p>
              <Button variant="outline" className="w-full border-red-300 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20">
                Delete Account
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
