import {NextRequest,NextResponse} from "next/server";

export function proxy(request:NextRequest){
  const host=request.headers.get("host")||"";
  if(process.env.VERCEL_ENV!=="preview" && host.endsWith(".vercel.app")){
    const url=request.nextUrl.clone();
    url.protocol="https:";
    url.host="bujhi.page";
    return NextResponse.redirect(url,308);
  }
  return NextResponse.next();
}

export const config={
  matcher:["/((?!_next/static|_next/image|favicon.ico).*)"]
};
