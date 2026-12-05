import { useNavigate } from 'react-router-dom'

import { ROUTES } from '../../helpers/constants'
import { Button } from '../Button'
import { FeatureList } from './FeatureList'

const FEATURES = [
  'Presupuestos fijos o por rango',
  'Comparación mes a mes',
  'Cierre mensual con ahorro calculado',
]

const CATEGORIES = [
  { name: 'Comida', percent: 38, color: 'var(--color-primary-500)' },
  { name: 'Servicios', percent: 22, color: 'var(--color-amber-500)' },
  { name: 'Transporte', percent: 18, color: 'var(--color-blue-500)' },
  { name: 'Ocio', percent: 14, color: 'var(--color-violet-400)' },
  { name: 'Salud', percent: 8, color: 'var(--color-pink-500)' },
]

// Each slice starts where the previous ones end: "color start% end%"
const DONUT_SLICES = CATEGORIES.map((category, index) => {
  const start = CATEGORIES.slice(0, index).reduce((sum, previous) => sum + previous.percent, 0)
  return `${category.color} ${start}% ${start + category.percent}%`
}).join(', ')

const BUDGETS = [
  { name: 'Comida', spent: 489, limit: 600 },
  { name: 'Transporte', spent: 60, limit: 80 },
  { name: 'Servicios', spent: 215, limit: 200 },
  { name: 'Ocio', spent: 98, limit: 150 },
]

export const ReportsSection = () => {
  const navigate = useNavigate()

  return (
    <section id="reportes" className="bg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1fr_1.26fr] lg:gap-8 lg:py-10 xl:gap-20">
        {/* Text Container */}
        <div className="max-lg:text-center">
          <p className="text-[15px] font-bold uppercase tracking-[0.15em] text-primary-600">
            Reportes y presupuestos
          </p>
          <h2 className="mt-3 max-w-88 text-3xl font-bold leading-[1.2] text-gray-900 max-lg:mx-auto sm:text-[2.5rem]">
            Entiende a dónde va tu dinero
          </h2>
          <p className="mt-4 max-w-md text-[1.0625rem] leading-[1.75] text-gray-600 max-lg:mx-auto">
            Gráficos mensuales por categoría y medio de pago, presupuestos por categoría y un cierre
            de mes que guarda tu ahorro.
          </p>
          <FeatureList features={FEATURES} />
        </div>

        {/* Graphics and Information Container */}
        <div className="mx-auto w-full max-w-145 space-y-5">
          {/* Category Distribution Graphic */}
          <div className="card border border-gray-100 p-5 shadow-xl sm:p-6">
            <h3 className="text-lg font-bold text-gray-900">Gastos por categoría</h3>
            <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:gap-12 sm:px-4 sm:pb-2">
              {/* Donut: a conic gradient with a white circle on top */}
              <div
                className="flex size-39 shrink-0 items-center justify-center rounded-full"
                style={{ background: `conic-gradient(${DONUT_SLICES})` }}
              >
                <div className="flex size-25 flex-col items-center justify-center rounded-full bg-surface">
                  <span className="font-bold text-gray-900">€ 1.015</span>
                  <span className="text-[0.6875rem] text-gray-500">gastado</span>
                </div>
              </div>

              <ul className="w-full space-y-2">
                {CATEGORIES.map(category => (
                  <li key={category.name} className="flex items-center gap-3 text-sm">
                    <span
                      aria-hidden="true"
                      className="size-3 rounded-full"
                      style={{ backgroundColor: category.color }}
                    />
                    <span className="text-gray-800">{category.name}</span>
                    <span className="ml-auto font-bold text-gray-600">{category.percent}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Budget and Saves Cards Container */}
          <div className="grid gap-5 sm:grid-cols-[1.54fr_1fr]">
            {/* Budget Container */}
            <div className="card border border-gray-100 p-5 shadow-xl sm:p-6">
              <h3 className="text-lg font-bold text-gray-900">Presupuestos</h3>
              <ul className="mt-4 space-y-5">
                {BUDGETS.map(budget => {
                  const isExceeded = budget.spent > budget.limit
                  const usedPercent = Math.min((budget.spent / budget.limit) * 100, 100)

                  return (
                    <li key={budget.name}>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-900">{budget.name}</span>
                        {isExceeded && (
                          <span className="rounded-full bg-expense-light px-2 py-0.5 text-[0.625rem] font-semibold text-expense">
                            Excedido
                          </span>
                        )}
                        <span className="ml-auto whitespace-nowrap text-xs text-gray-500">
                          € {budget.spent} / € {budget.limit}
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-gray-200"
                      >
                        <div
                          className={`h-full rounded-full ${isExceeded ? 'bg-expense' : 'bg-primary-500'}`}
                          style={{ width: `${usedPercent}%` }}
                        />
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Month Saves Container */}
            <div className="card flex flex-col border border-gray-100 p-5 shadow-xl">
              <h3 className="text-lg font-bold text-gray-900">Ahorro del mes</h3>
              <p className="mt-1 text-sm text-gray-500">Octubre 2026</p>
              <p className="mt-4 text-2xl font-bold text-income">+ € 1.400</p>
              <dl className="mt-4 space-y-2 border-t border-gray-200 pt-4 text-[0.8125rem]">
                <div className="flex justify-between gap-2">
                  <dt className="text-gray-500">Ingresos</dt>
                  <dd className="font-bold text-gray-900">€ 2.600</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-gray-500">Gastos</dt>
                  <dd className="font-bold text-expense">− € 1.200</dd>
                </div>
              </dl>
              <p className="mt-auto flex items-center gap-2.5 rounded-full bg-income-light px-4 py-2.5 text-[0.8125rem] font-bold text-primary-700 max-sm:mt-5">
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
                  <path d="M4 7V5a4 4 0 0 1 8 0v2h.5A1.5 1.5 0 0 1 14 8.5v5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 13.5v-5A1.5 1.5 0 0 1 3.5 7H4Zm1.8 0h4.4V5a2.2 2.2 0 0 0-4.4 0v2Z" />
                </svg>
                Balance cerrado
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Invitation to test green container */}
      <div className="bg-linear-to-b from-primary-600 to-primary-500 px-4 py-8 text-center">
        <h2 className="text-2xl font-bold text-white sm:text-[2rem]">
          Empieza a ordenar tus finanzas
        </h2>
        <p className="mt-2 text-[1.0625rem] text-primary-50">
          Crea tu cuenta y registra tu primer gasto en minutos.
        </p>
        <Button
          variant="secondary"
          className="mt-4 border-white px-7 py-2.5 text-primary-700 shadow-lg"
          onClick={() => navigate(ROUTES.REGISTER)}
        >
          Crear cuenta
        </Button>
      </div>
    </section>
  )
}
