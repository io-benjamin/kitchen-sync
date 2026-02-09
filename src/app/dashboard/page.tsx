import { DashboardLayout, StatsCard } from '@/components/dashboard'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui'

export default function DashboardPage() {
  return (
    <DashboardLayout title="Dashboard" description="Overview of your restaurant inventory">
      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Low Stock Items"
          value="5"
          variant="warning"
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
        />
        <StatsCard
          title="Today's Sales"
          value="$2,340"
          variant="success"
          trend={{ value: 12, isPositive: true }}
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <StatsCard
          title="Waste Alert"
          value="3"
          variant="danger"
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          }
        />
        <StatsCard
          title="Top Seller"
          value="Burger"
          variant="default"
          icon={
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          }
        />
      </div>

      {/* Charts Row */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Sales Chart Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Sales This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-64 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                📊 Chart placeholder - integrate with charting library
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Status Placeholder */}
        <Card>
          <CardHeader>
            <CardTitle>Inventory Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-64 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-800">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                📈 Chart placeholder - integrate with charting library
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Low Stock */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: 'Burger sold', time: '2 mins ago', type: 'sale' },
                { action: 'Tomatoes running low', time: '15 mins ago', type: 'alert' },
                { action: 'Delivery received', time: '1 hour ago', type: 'delivery' },
                { action: 'Caesar Salad sold', time: '1 hour ago', type: 'sale' },
                { action: 'Chicken expires in 2 days', time: '2 hours ago', type: 'warning' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${
                    item.type === 'sale' ? 'bg-green-500' :
                    item.type === 'alert' ? 'bg-yellow-500' :
                    item.type === 'warning' ? 'bg-orange-500' :
                    'bg-blue-500'
                  }`} />
                  <span className="flex-1 text-sm text-gray-700 dark:text-gray-300">{item.action}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Low Stock Items */}
        <Card>
          <CardHeader>
            <CardTitle>Low Stock Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: 'Tomatoes', current: 5, par: 20, unit: 'lbs' },
                { name: 'Lettuce', current: 3, par: 15, unit: 'heads' },
                { name: 'Chicken Breast', current: 8, par: 30, unit: 'lbs' },
                { name: 'Olive Oil', current: 2, par: 10, unit: 'bottles' },
                { name: 'Parmesan', current: 1, par: 5, unit: 'lbs' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {item.current}/{item.par} {item.unit}
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                      <div 
                        className="h-1.5 rounded-full bg-yellow-500"
                        style={{ width: `${(item.current / item.par) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
