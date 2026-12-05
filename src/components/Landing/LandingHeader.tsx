import { useNavigate } from 'react-router-dom'

import { branding } from '../../config/branding'
import { ROUTES } from '../../helpers/constants'
import { Button } from '../Button'

// Each href matches the id of a section of the landing page
const SECTION_LINKS = [
  { label: 'Tarjetas', href: '#tarjetas' },
  { label: 'Reportes', href: '#reportes' },
]

export const LandingHeader = () => {
  const navigate = useNavigate()

  return (
    <header className="border-b border-primary-100 bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-4 py-3 sm:min-h-20">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Empty alt: the name is already written next to the image */}
          <img src="/SpendWise-Logo.svg" alt="" className="h-11 w-auto" />
          <span className="text-lg font-bold text-gray-900 sm:text-[1.375rem]">
            {branding.appName}
          </span>
        </div>

        {/* On phones the links take their own row; on desktop they sit next to the button */}
        <nav
          aria-label="Secciones"
          className="flex gap-10 max-sm:order-last max-sm:w-full max-sm:justify-center lg:mr-4 lg:ml-auto"
        >
          {SECTION_LINKS.map(link => (
            <a key={link.href} href={link.href} className="text-gray-600 hover:text-primary-600">
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          variant="secondary"
          className="px-3.5 text-sm sm:px-5 sm:text-[0.9375rem]"
          onClick={() => navigate(ROUTES.LOGIN)}
        >
          Iniciar sesión
        </Button>
      </div>
    </header>
  )
}
