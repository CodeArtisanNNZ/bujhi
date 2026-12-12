import type {NextConfig} from "next";
const config:NextConfig={images:{remotePatterns:[{protocol:"https",hostname:"upload.wikimedia.org",pathname:"/wikipedia/commons/**"},{protocol:"https",hostname:"static.wixstatic.com",pathname:"/media/05c508_3bd62f64d3924456860c3f98c90ca67b~mv2_d_1824_1459_s_2.jpg/**"}]},async headers(){return [{source:"/fonts/:path*",headers:[{key:"Access-Control-Allow-Origin",value:"*"}]}]}};
export default config;
