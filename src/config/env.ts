 function getEnvVar(name: string) {
   const value = import.meta.env[name]
   if (!value) {
     throw new Error(`Missing environment variable: ${name}`)
   }
   return value
 }

 export const VITE_API_BASE_URL = getEnvVar('VITE_API_BASE_URL')
 export const VITE_API_KEY = getEnvVar('VITE_API_KEY')