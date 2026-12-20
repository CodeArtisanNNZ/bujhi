import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {ArrowLeft} from "lucide-react";
import {games} from "../catalog";
import CircuitMaster from "../prototypes/CircuitMaster";
import TimeTraveller from "../prototypes/TimeTraveller";
import SurviveIsland from "../prototypes/SurviveIsland";
import CodeTheBujhi from "../prototypes/CodeTheBujhi";
import styles from "../brain-games.module.css";

const prototypes={"circuit-master":CircuitMaster,"time-traveller":TimeTraveller,"survive-the-island":SurviveIsland,"code-the-bujhi":CodeTheBujhi};
type Props={params:Promise<{slug:string}>};

export function generateStaticParams(){return games.map(({slug})=>({slug}));}

export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {slug}=await params;
  const game=games.find(g=>g.slug===slug);
  return game?{title:`${game.name} | BUJHI Brain Games`,description:game.description}:{};
}

export default async function BrainGamePage({params}:Props){
  const {slug}=await params;
  const game=games.find(g=>g.slug===slug);
  if(!game)notFound();
  const Prototype=prototypes[game.slug];
  return <main className={styles.gamePage} data-no-translate>
    <div className={styles.gameBar}><Link href="/brain-games"><ArrowLeft size={17} aria-hidden="true"/> Brain Games</Link><span>BUJHI · Prototype {game.number}</span></div>
    <h1 className={styles.srOnly}>{game.name}</h1>
    <div className="bujhi-prototypes" lang="bn"><Prototype/></div>
  </main>;
}
