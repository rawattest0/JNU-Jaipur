'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'

const HIDE_SECTIONS = ['.testim_sec']

export default function HeaderScroll({
    children,
    customClass,
}: {
    children: React.ReactNode;
    customClass?:string
}) {
    const headerRef = useRef<HTMLElement>(null)
    const lastScrollTop = useRef(0)
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const isSchoolScopedDetail =
        !customClass &&
        (pathname.startsWith('/faculty/') || pathname.startsWith('/alumni/')) &&
        Boolean(searchParams.get('school'))

    const isHomePage = pathname === '/'
    const isProgramPage = pathname.includes('program')
    const isSchoolPage = pathname.includes('school') && !pathname.includes('schools')
    const isDepartmentPage = pathname.includes('department')
    const hasSchoolHeaderClass = customClass?.split(/\s+/).includes('school_header') ?? false
    const isSchoolRelated = isSchoolPage || isDepartmentPage || hasSchoolHeaderClass
    const isInnerPage = !isHomePage && !isSchoolRelated

    const baseClass = [
    'main_header',
    isHomePage ? 'home_header' : '',
    isProgramPage ? 'inner_header' : '',
    isInnerPage ? 'main_innerpage' : '',   
    customClass || '',
]
    .filter(Boolean)
    .join(' ')
    useEffect(() => {
        const header = headerRef.current
        if (!header) return

        const onScroll = () => {
            const scrollTop =
                window.scrollY || document.documentElement.scrollTop

            header.classList.toggle('header_fix', scrollTop > 0)

            // Hide/show on scroll direction
            // and force-hide inside certain sections
            let insideAnySection = false

            for (const selector of HIDE_SECTIONS) {
                const section =
                    document.querySelector<HTMLElement>(selector)

                if (!section) continue

                const sectionTop =
                    section.getBoundingClientRect().top + window.scrollY

                const sectionBottom =
                    sectionTop + section.offsetHeight

                if (
                    scrollTop >= sectionTop - 100 &&
                    scrollTop <= sectionBottom
                ) {
                    insideAnySection = true
                    break
                }
            }

            if (insideAnySection) {
                header.style.top = '-100%'
            } else if (
                scrollTop > lastScrollTop.current &&
                scrollTop > 100
            ) {
                header.style.top = '-100%'
            } else if (scrollTop < lastScrollTop.current) {
                header.style.top = '0'
            }

            // Always show header at page top
            if (scrollTop <= 0) {
                header.style.top = '0'
            }
    
            // school_header should only be present on school & department pages, and only at the top
            if (isSchoolPage || isDepartmentPage || hasSchoolHeaderClass) {
                // header.classList.toggle('school_header')
            } else {
                // header.classList.remove('school_header')
            }

            lastScrollTop.current = scrollTop
        }

        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [pathname, isSchoolPage, isDepartmentPage, hasSchoolHeaderClass])

    if (isSchoolScopedDetail) return null

    return (
        <header ref={headerRef} className={baseClass}>
            {children}
        </header>
    )
}