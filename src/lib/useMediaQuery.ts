"use client"
import { useEffect, useState, useSyncExternalStore } from "react"

const useMediaQuery = (query:string, serverFallback = false)=>{
    return useSyncExternalStore((callback)=>{
        const mql = window.matchMedia(query)
        mql.addEventListener('change', callback)
        return ()=>mql.removeEventListener('change', callback)
        }, ()=>window.matchMedia(query).matches, ()=>serverFallback
    )
}

export const useIsDesktop = () => useMediaQuery("(min-width: 992px)")
export const useIsMobile = () => useMediaQuery("(max-width: 991px)", true)