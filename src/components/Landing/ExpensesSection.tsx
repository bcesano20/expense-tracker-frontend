import { FeatureList } from './FeatureList'

type Category = 'Comida' | 'Transporte' | 'Ocio' | 'Salud' | 'Servicios'

interface SampleExpense {
  description: string
  detail: string
  category: Category
  amount: string
}

const FEATURES = [
  'Varias cuentas, cada una con su moneda',
  'Filtros por mes, año y categoría',
  'Edición y borrado con confirmación',
]

const STATS = [
  { label: 'Total del mes', value: '€ 1.015', className: 'border-blue-200 bg-blue-50' },
  { label: 'Promedio', value: '€ 203', className: 'border-primary-200 bg-primary-50' },
  { label: 'Mayor gasto', value: '€ 489', className: 'border-orange-200 bg-orange-50' },
]

const EXPENSES: SampleExpense[] = [
  {
    description: 'Mercadona',
    detail: '12/11/2026 · Débito',
    category: 'Comida',
    amount: '€ 489',
  },
  {
    description: 'T-USUAL',
    detail: '10/11/2026 · Efectivo',
    category: 'Transporte',
    amount: '€ 60',
  },
  { description: 'Netflix', detail: '08/11/2026 · Crédito', category: 'Ocio', amount: '€ 98' },
  {
    description: 'Farmacia',
    detail: '05/11/2026 · Transferencia',
    category: 'Salud',
    amount: '€ 153',
  },
  {
    description: 'Internet',
    detail: '03/11/2026 · Transferencia',
    category: 'Servicios',
    amount: '€ 215',
  },
]

const CATEGORY_CLASS: Record<Category, string> = {
  Comida: 'bg-amber-100 text-amber-800',
  Transporte: 'bg-blue-100 text-blue-700',
  Ocio: 'bg-purple-100 text-purple-700',
  Salud: 'bg-primary-100 text-primary-700',
  Servicios: 'bg-orange-100 text-orange-700',
}

const CategoryBadge = ({ category }: { category: Category }) => (
  <span
    className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${CATEGORY_CLASS[category]}`}
  >
    {category}
  </span>
)

export const ExpensesSection = () => {
  return (
    <section id="funciones" className="bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1fr_1.26fr] lg:gap-8 xl:gap-20">
        {/* Text Container */}
        <div className="max-lg:text-center">
          <p className="text-[15px] font-bold uppercase tracking-[0.15em] text-primary-600">
            Gastos e ingresos
          </p>
          <h2 className="mt-3 max-w-sm text-3xl font-bold leading-[1.2] text-gray-900 max-lg:mx-auto sm:text-[2.5rem]">
            Todo tu dinero en un solo lugar
          </h2>
          <p className="mt-4 max-w-md text-[1.0625rem] leading-[1.75] text-gray-600 max-lg:mx-auto">
            Registra gastos e ingresos en efectivo, transferencia o tarjeta, organizados por
            categoría y por cuenta. Cada cuenta tiene su propia moneda: ARS, USD o EUR.
          </p>
          <FeatureList features={FEATURES} />
        </div>

        {/* Table of expenses Container */}
        <div className="card mx-auto w-full max-w-145 border border-gray-100 p-4 shadow-xl sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-bold text-gray-900">Gastos</h3>
            {/* Ilustration of the month selector */}
            <div className="flex items-center justify-between gap-4 rounded-xl bg-surface-muted px-3.5 py-2 text-sm sm:w-45">
              <span>Noviembre 2026</span>
              <span aria-hidden="true" className="text-xs text-gray-500">
                ▼
              </span>
            </div>
          </div>

          <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {STATS.map(stat => (
              <div
                key={stat.label}
                className={`rounded-xl border p-2.5 sm:p-3.5 ${stat.className}`}
              >
                <dt className="text-xs text-gray-600">{stat.label}</dt>
                <dd className="mt-2 font-bold text-gray-900 sm:text-lg">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <table className="mt-6 w-full text-left">
            <thead>
              <tr className="border-b border-gray-200 text-[0.6875rem] uppercase text-gray-400">
                <th className="pb-2 font-bold">Descripción</th>
                <th className="pb-2 font-bold max-sm:hidden">Categoría</th>
                <th className="pb-2 text-right font-bold">Monto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {EXPENSES.map(expense => (
                <tr key={expense.description}>
                  <td className="py-2.5 pr-2">
                    <p className="text-sm font-bold text-gray-900">{expense.description}</p>
                    <p className="text-xs text-gray-500">{expense.detail}</p>
                    {/* The category column does not fit on phones, so the badge moves here */}
                    <div className="mt-1 sm:hidden">
                      <CategoryBadge category={expense.category} />
                    </div>
                  </td>
                  <td className="py-2.5 pr-2 max-sm:hidden">
                    <CategoryBadge category={expense.category} />
                  </td>
                  <td className="whitespace-nowrap py-2.5 text-right text-sm font-medium text-expense">
                    − {expense.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
