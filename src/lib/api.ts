import { API_URL, REVALIDATE } from "@/config/config";

type ApiFetchOptions = Omit<RequestInit, 'cache'> & {
    revalidate?:number;
    cache?: 'no-store' | 'force-cache' | 'default';
}

const DEFAULT_REVALIDATE = Number(REVALIDATE ?? 120);

export default async function apiFetch(endpoint:string, options?:ApiFetchOptions){
    try{
        const {revalidate= DEFAULT_REVALIDATE, cache, ...restOptions} = options ?? {};
        const isServer = typeof window === 'undefined';

        if (!API_URL) {
            return { data: null, error: 'NEXT_PUBLIC_API_URL is not configured' };
        }

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 15_000);
        const callerSignal = restOptions.signal;
        if (callerSignal) {
            if (callerSignal.aborted) {
                controller.abort();
            } else {
                callerSignal.addEventListener('abort', () => controller.abort(), { once: true });
            }
        }

        let response: Response;
        try {
            response = await fetch(`${API_URL.replace(/\/?$/, "/")}${endpoint}`, {
                headers:{
                    'Content-Type':"application/json",
                    'Accept':'application/json'
                },
                ...restOptions,
                signal: controller.signal,
                ...(cache === 'no-store' ? {cache:'no-store' as const} : isServer ? {next:{revalidate}} : {})
            });
        } finally {
            clearTimeout(timeout);
        }

        if(!response.ok){
            return {data:null, error:`Request failed with status ${response.status}`};
        }

        const data = await response.json();
        return {data, error:null}

    }catch(error){
        return { data: null, error: (error as Error).message ?? 'Server Error' };
    }
}