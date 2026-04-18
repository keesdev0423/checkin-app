import { NextResponse } from 'next/server'

export function middleware(req) {
  const isAuth = req.cookies.get('sb-access-token')

  if (!isAuth && req.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', req.url))
  }

  return NextResponse.next()
}