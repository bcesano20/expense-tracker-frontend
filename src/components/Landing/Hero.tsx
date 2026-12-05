import { useNavigate } from 'react-router-dom'

import { branding } from '../../config/branding'
import { ROUTES } from '../../helpers/constants'
import { Button } from '../Button'

const HIGHLIGHTS = ['Multi-cuenta y moneda', 'Tarjetas y cuotas', 'Reportes mensuales']

export const Hero = () => {
  const navigate = useNavigate()

  const handleShowFeatures = () => {
    document.getElementById('funciones')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="overflow-hidden bg-linear-to-b from-primary-50 to-surface-secondary">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-14 pb-20 lg:min-h-160 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
        {/* Description and Text Section */}
        <div className="max-lg:text-center">
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl xl:text-6xl">
            Gestiona Tus Gastos <span className="block text-primary-600">Inteligentemente</span>
          </h1>
          <p className="mt-5 max-w-md max-lg:mx-auto text-lg leading-8 text-gray-600">
            {branding.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4 max-lg:justify-center">
            <Button
              className="px-6 py-3.5 text-lg shadow-md"
              onClick={() => navigate(ROUTES.REGISTER)}
            >
              Comenzar ahora
            </Button>
            <Button
              variant="secondary"
              className="px-6 py-3.5 text-lg"
              onClick={handleShowFeatures}
            >
              Ver funciones
            </Button>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 max-lg:justify-center">
            {HIGHLIGHTS.map(highlight => (
              <li
                key={highlight}
                className="flex items-center gap-2 text-[0.9375rem] text-gray-600"
              >
                <span
                  aria-hidden="true"
                  className="flex size-5.5 items-center justify-center rounded-full bg-primary-100 text-xs text-primary-600"
                >
                  ✓
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Image with Cards Section */}
        <div className="relative mx-auto aspect-square w-full max-w-131">
          {/* Light green ring with the white circle inside */}
          <div className="size-full rounded-full bg-primary-100/70 p-[7%]">
            <div className="flex size-full items-center justify-center rounded-full bg-surface">
              <img src="/SpendWise-Logo.svg" alt={branding.appName} className="h-[85%] w-auto" />
            </div>
          </div>

          {/* Card about Month Saves */}
          <div className="card absolute bottom-[82%] left-[2%] flex shadow-card-hover w-48 items-center gap-3 border border-gray-100 p-3 sm:top-[14%] sm:bottom-auto sm:w-60 sm:p-4">
            <span
              aria-hidden="true"
              className="flex size-9 shrink-0 items-center justify-center rounded-full bg-income-light text-sm text-income"
            >
              ▲
            </span>
            <div>
              <p className="text-sm text-gray-500">Ahorro del mes</p>
              <p className="text-xl font-bold text-income">+ € 1.400</p>
            </div>
          </div>

          {/* Card about Budgets */}
          <div className="card absolute top-[87%] right-[-1%] w-52 border border-gray-100 p-3 shadow-card-hover sm:top-auto sm:bottom-[-4%] sm:w-55 sm:p-4 lg:bottom-[-12%] xl:bottom-[-4%]">
            <div className="flex items-center justify-between gap-2 text-sm">
              <p className="text-gray-500">Presupuesto · Comida</p>
              <span className="font-bold text-income">82%</span>
            </div>
            <div aria-hidden="true" className="mt-3 h-2 overflow-hidden rounded-full bg-gray-200">
              <div className="h-full w-[82%] rounded-full bg-primary-500" />
            </div>
            <p className="mt-2 text-xs text-gray-400">€ 489 de € 600</p>
          </div>
        </div>
      </div>
    </section>
  )
}
