import { DashboardLayout } from '@/components/dashboard'
import { Button, Card, CardHeader, CardTitle, CardContent, Input } from '@/components/ui'

// Mock data for skeleton
const mockRecipes = [
  {
    id: '1',
    menuItem: 'Classic Burger',
    price: 14.99,
    foodCost: 4.25,
    margin: 71.6,
    ingredients: [
      { name: 'Ground Beef Patty', qty: '6 oz' },
      { name: 'Burger Bun', qty: '1 each' },
      { name: 'Lettuce', qty: '1 oz' },
      { name: 'Tomato', qty: '2 slices' },
      { name: 'Cheese', qty: '1 slice' },
    ],
  },
  {
    id: '2',
    menuItem: 'Caesar Salad',
    price: 12.99,
    foodCost: 3.50,
    margin: 73.1,
    ingredients: [
      { name: 'Romaine Lettuce', qty: '4 oz' },
      { name: 'Parmesan', qty: '1 oz' },
      { name: 'Caesar Dressing', qty: '2 oz' },
      { name: 'Croutons', qty: '1 oz' },
    ],
  },
  {
    id: '3',
    menuItem: 'Grilled Salmon',
    price: 24.99,
    foodCost: 9.75,
    margin: 61.0,
    ingredients: [
      { name: 'Salmon Fillet', qty: '8 oz' },
      { name: 'Lemon', qty: '2 wedges' },
      { name: 'Asparagus', qty: '4 spears' },
      { name: 'Butter', qty: '1 tbsp' },
    ],
  },
]

export default function RecipesPage() {
  return (
    <DashboardLayout title="Recipes" description="Map menu items to ingredients for automatic tracking">
      {/* Toolbar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <Input
            type="search"
            placeholder="Search menu items..."
            className="w-64"
          />
        </div>
        <div className="flex gap-3">
          <Button variant="outline">
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Sync from POS
          </Button>
          <Button variant="primary">
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Recipe
          </Button>
        </div>
      </div>

      {/* Info Banner */}
      <div className="mb-6 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20">
        <div className="flex items-start gap-3">
          <svg className="h-5 w-5 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h4 className="font-medium text-blue-900 dark:text-blue-100">How Recipe Mapping Works</h4>
            <p className="mt-1 text-sm text-blue-700 dark:text-blue-300">
              Link each menu item to its ingredients. When a sale is recorded, inventory is automatically deducted based on the recipe.
              This enables accurate food cost tracking and real-time inventory levels.
            </p>
          </div>
        </div>
      </div>

      {/* Recipe Cards */}
      <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
        {mockRecipes.map((recipe) => (
          <Card key={recipe.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle>{recipe.menuItem}</CardTitle>
                  <p className="mt-1 text-lg font-semibold text-green-600">${recipe.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Food Cost</p>
                  <p className="font-medium text-gray-900 dark:text-white">${recipe.foodCost.toFixed(2)}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Margin indicator */}
              <div className="mb-4 flex items-center gap-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">Margin:</span>
                <div className="flex-1">
                  <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-700">
                    <div 
                      className="h-2 rounded-full bg-green-500"
                      style={{ width: `${recipe.margin}%` }}
                    />
                  </div>
                </div>
                <span className="text-sm font-medium text-green-600">{recipe.margin}%</span>
              </div>

              {/* Ingredients list */}
              <div className="border-t border-gray-200 pt-4 dark:border-gray-700">
                <h4 className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">Ingredients</h4>
                <ul className="space-y-1.5">
                  {recipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">{ing.name}</span>
                      <span className="text-gray-900 dark:text-white">{ing.qty}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  Edit
                </Button>
                <Button variant="ghost" size="sm">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Add New Recipe Card */}
        <Card className="flex min-h-[300px] cursor-pointer items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50/50 transition-colors hover:border-green-500 hover:bg-green-50/50 dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-green-500 dark:hover:bg-green-900/10">
          <div className="text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-700">
              <svg className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p className="mt-3 text-sm font-medium text-gray-600 dark:text-gray-400">Add New Recipe</p>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-500">Click to create a new recipe mapping</p>
          </div>
        </Card>
      </div>

      {/* Unmapped Menu Items */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle>Unmapped Menu Items</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
              These items from your POS don&apos;t have recipes yet. Add ingredients to enable automatic inventory tracking.
            </p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {['Fries', 'Onion Rings', 'Milkshake', 'Soda', 'Coffee', 'Cheesecake'].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2 dark:border-gray-700"
                >
                  <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                  <Button variant="ghost" size="sm">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
