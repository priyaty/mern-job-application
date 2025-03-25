// export const baseURL = process.env.NEXT_PUBLIC_BASE_URL;
export const baseURL = process.env.NODE_ENV === "production" 
? "https://your-backend.onrender.com"  // Placeholder for production
: "http://localhost:4000"
export const secretKey: string = process.env.NEXT_PUBLIC_SECRET_KEY || 'secret';