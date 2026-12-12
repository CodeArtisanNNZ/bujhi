import type {NextConfig} from "next";
const config:NextConfig={images:{remotePatterns:[{protocol:"https",hostname:"upload.wikimedia.org",pathname:"/wikipedia/commons/**"}]},async headers(){return [{source:"/fonts/:path*",headers:[{key:"Access-Control-Allow-Origin",value:"*"}]}]}};
export default config;
