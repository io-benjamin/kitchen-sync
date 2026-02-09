import { DashboardLayout } from '@/components/dashboard'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui'

export default function InsightsPage() {
  return (
    <DashboardLayout title="Insights" description="Analytics and reports for your restaurant">
      {/* Summary Cards */}
      <div className="mb-8 grid gap-6 md:grid-cols-4">
        <Card>
          <CardContent>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">This Week&apos;s Revenue</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">$14,890</p>
            <p className="mt-1 text-sm text-green-600">↑ 12% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Food Cost %</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">28.5%</p>
            <p className="mt-1 text-sm text-green-600">↓ 2% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Items Wasted</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">12</p>
            <p className="mt-1 text-sm text-green-600">↓ 5 from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Waste Cost</p>
            <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">$234</p>
            <p className="mt-1 text-sm text-green-600">↓ $89 from last week</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sales Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Sales Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-72 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-800">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                </svg>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Line chart showing daily/weekly sales
                </p>
                <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                  TODO: Integrate charting library (Recharts, Chart.js)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Sellers */}
        <Card>
          <CardHeader>
            <CardTitle>Top Sellers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-72 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-800">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Bar chart of top selling menu items
                </p>
                <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                  TODO: Integrate charting library (Recharts, Chart.js)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Waste Report */}
        <Card>
          <CardHeader>
            <CardTitle>Waste Report</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-72 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-800">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Pie chart of waste by category
                </p>
                <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                  TODO: Integrate charting library (Recharts, Chart.js)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Turnover */}
        <Card>
          <CardHeader>
            <CardTitle>Inventory Turnover</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex h-72 items-center justify-center rounded-lg bg-gray-50 dark:bg-gray-800">
              <div className="text-center">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Inventory turnover rate by item
                </p>
                <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                  TODO: Integrate charting library (Recharts, Chart.js)
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Expiring Soon Table */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Expiring Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Item
                    </th>
                    <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Quantity
                    </th>
                    <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Expires In
                    </th>
                    <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Value
                    </th>
                    <th className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      Suggested Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                  {[
                    { name: 'Fresh Salmon', qty: '5 lbs', expires: '1 day', value: '$65', action: 'Feature in special' },
                    { name: 'Heavy Cream', qty: '2 quarts', expires: '2 days', value: '$12', action: 'Use in desserts' },
                    { name: 'Avocados', qty: '8 each', expires: '2 days', value: '$16', action: 'Make guacamole' },
                    { name: 'Fresh Basil', qty: '3 bunches', expires: '3 days', value: '$9', action: 'Prep pesto' },
                  ].map((item, i) => (
                    <tr key={i}>
                      <td className="py-3 text-sm font-medium text-gray-900 dark:text-white">{item.name}</td>
                      <td className="py-3 text-sm text-gray-500 dark:text-gray-400">{item.qty}</td>
                      <td className="py-3">
                        <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          item.expires === '1 day' 
                            ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                            : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                        }`}>
                          {item.expires}
                        </span>
                      </td>
                      <td className="py-3 text-sm text-gray-500 dark:text-gray-400">{item.value}</td>
                      <td className="py-3 text-sm text-green-600 dark:text-green-400">{item.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
