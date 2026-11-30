import AuthDesk from "../components/AuthDesk";
export const dynamic="force-dynamic";
export default function Signup(){return <AuthDesk kind="signup" awareAuthEnabled={process.env.AWARE_AUTH_ENABLED==="true"}/>}
