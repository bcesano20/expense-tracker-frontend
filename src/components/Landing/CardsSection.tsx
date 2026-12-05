import { FeatureList } from './FeatureList'

const FEATURES = [
  'Cuotas por mes, con pago en un clic',
  'Saldo de billetera y débito sincronizado',
  'Avisos claros cuando el saldo no alcanza',
]

const BALANCES = [
  {
    label: 'Billetera',
    value: '€ 3.200',
    className: 'border-primary-200 bg-primary-50',
    labelClassName: 'text-gray-600',
  },
  {
    label: 'Débito',
    value: '€ 855',
    className: 'border-blue-200 bg-blue-50',
    labelClassName: 'text-gray-600',
  },
  {
    label: 'Saldo total',
    value: '€ 4.055',
    className: 'border-primary-600 bg-primary-600 text-white shadow-lg',
    labelClassName: 'text-primary-50',
  },
]

const INSTALLMENTS = [
  { name: 'Notebook', detail: 'Cuota 4 de 12 · •••• 4821', amount: '€ 625' },
  { name: 'Zapatillas', detail: 'Cuota 2 de 3 · •••• 1177', amount: '€ 283' },
  { name: 'Heladera', detail: 'Cuota 7 de 18 · •••• 4821', amount: '€ 412' },
]

const PendingBadge = () => (
  <span className="inline-block rounded-full bg-warning-light px-2.5 py-0.5 text-xs font-semibold text-warning">
    Pendiente
  </span>
)

export const CardsSection = () => {
  return (
    <section id="tarjetas" className="bg-surface-secondary">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[1.26fr_1fr] lg:gap-8 xl:gap-20">
        {/* Text Container: first in the markup so it is read first, moved to the right on desktop */}
        <div className="max-lg:text-center">
          <p className="text-[15px] font-bold uppercase tracking-[0.15em] text-primary-600">
            Tarjetas y billetera
          </p>
          <h2 className="mt-3 max-w-sm text-3xl font-bold leading-[1.2] text-gray-900 max-lg:mx-auto sm:text-[2.5rem]">
            Tarjetas, cuotas y billetera al día
          </h2>
          <p className="mt-4 max-w-md text-[1.0625rem] leading-[1.75] text-gray-600 max-lg:mx-auto">
            Administra tus tarjetas de crédito y débito, sigue cada cuota de tus compras y mantén tu
            billetera actualizada con cada movimiento.
          </p>
          <FeatureList features={FEATURES} />
        </div>

        {/* Sample balances and table with installments */}
        <div className="mx-auto w-full max-w-145 lg:order-first">
          <dl className="grid grid-cols-3 gap-2 sm:gap-5">
            {BALANCES.map(balance => (
              <div
                key={balance.label}
                className={`rounded-xl border p-2.5 sm:p-4 ${balance.className}`}
              >
                <dt className={`text-xs sm:text-sm ${balance.labelClassName}`}>{balance.label}</dt>
                <dd className="mt-2 font-bold sm:text-xl">{balance.value}</dd>
              </div>
            ))}
          </dl>

          <div className="card relative mt-8 border border-gray-100 p-4 shadow-xl sm:p-6">
            {/* Credit card illustration, overlapping the top edge of the panel */}
            <div
              aria-hidden="true"
              className="absolute -top-3 right-3 h-18 w-28 overflow-hidden rounded-xl bg-primary-600 text-white shadow-lg sm:right-5 sm:h-24 sm:w-37.5"
            >
              <div className="absolute -top-10 -right-8 size-28 rounded-full bg-white/15" />
              <div className="absolute top-4 left-3 h-3 w-5 rounded-sm bg-amber-200 sm:top-6 sm:left-4 sm:h-4 sm:w-6.5" />
              <div className="absolute inset-x-2.5 bottom-2 flex items-center justify-between sm:inset-x-4 sm:bottom-3">
                <span className="text-xs font-semibold sm:text-sm">•••• 4821</span>
                <span className="text-[0.625rem] sm:text-[0.6875rem]">Crédito</span>
              </div>
            </div>

            <div className="border-b border-gray-200 pb-5">
              <h3 className="text-lg font-bold text-gray-900">Cuotas a pagar</h3>
              <p className="mt-1 text-[0.8125rem] text-gray-500 sm:text-sm">
                Vencidas hasta octubre
              </p>
            </div>

            <table className="mt-2 w-full border-b border-gray-100 text-left">
              <thead className="sr-only">
                <tr>
                  <th>Compra</th>
                  <th className="max-sm:hidden">Estado</th>
                  <th>Monto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {INSTALLMENTS.map(installment => (
                  <tr key={installment.name}>
                    <td className="py-3 pr-2">
                      <p className="text-[0.9375rem] font-bold text-gray-900">{installment.name}</p>
                      <p className="text-xs text-gray-500">{installment.detail}</p>
                      {/* The status column does not fit on phones, so the badge moves here */}
                      <div className="mt-1 sm:hidden">
                        <PendingBadge />
                      </div>
                    </td>
                    <td className="py-3 text-right max-sm:hidden">
                      <PendingBadge />
                    </td>
                    <td className="w-px whitespace-nowrap py-3 pl-2 text-right text-[0.9375rem] font-medium text-gray-900 sm:pl-7">
                      {installment.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-gray-500">Total a pagar</p>
                <p className="text-2xl font-bold text-gray-900">€ 1.320</p>
              </div>
              {/* Illustration of the button */}
              <span className="rounded-xl bg-primary-500 px-9 py-3 text-center font-medium text-white shadow-md max-sm:w-full">
                Pagar cuotas
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
