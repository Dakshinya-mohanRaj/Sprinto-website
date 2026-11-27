import { ArrowDown, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

export default function Hero({ onExplore }) {
  const scrollToStory = () => {
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="hero wrap">
      <Reveal className="hero-copy">
        <div className="eyebrow">
          <span className="pulse" /> One campus printing platform
        </div>
        <h1>
          Printing, made simple <em>for both sides.</em>
        </h1>
        <p className="hero-lead">
          Sprinto helps students order campus prints with clarity and helps print shops receive and
          manage those orders in one connected flow.
        </p>
        <div className="hero-actions">
          <button className="btn primary" onClick={() => onExplore('try')}>
            Explore Sprinto <ArrowRight size={17} />
          </button>
        </div>
      </Reveal>

      <Reveal className="hero-visual" delay={120}>
        <div className="hero-scene">
          <svg
            className="hero-illustration"
            viewBox="0 0 620 520"
            role="img"
            aria-labelledby="heroSceneTitle heroSceneDesc"
          >
            <title id="heroSceneTitle">Sprinto campus print shop</title>
            <desc id="heroSceneDesc">
              A student places an online order, a Sprinto document mascot stands near a printer,
              and another student collects printed documents at the shop counter.
            </desc>
            <defs>
              <linearGradient id="sceneBackground" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F6F3FF" />
                <stop offset="100%" stopColor="#EDE8FF" />
              </linearGradient>
            </defs>

            <rect x="18" y="18" width="584" height="482" rx="38" fill="url(#sceneBackground)" />
            <circle className="scene-glow scene-glow-one" cx="506" cy="104" r="92" fill="#DDD4FF" opacity="0.65" />
            <circle className="scene-glow scene-glow-two" cx="92" cy="392" r="72" fill="#DFF5E8" opacity="0.7" />

            <g className="shop-sign">
              <rect x="322" y="72" width="158" height="48" rx="15" fill="#FFFFFF" stroke="#E3DCFA" strokeWidth="2" />
              <rect x="338" y="87" width="18" height="18" rx="5" fill="#7968DF" />
              <path d="M342 91h10M342 95h7" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              <text x="370" y="101" fill="#5846C5" fontFamily="Manrope, sans-serif" fontSize="13" fontWeight="800" letterSpacing="1.4">
                PRINT SHOP
              </text>
            </g>

            <g className="document-shelves">
              <rect x="52" y="112" width="228" height="206" rx="18" fill="#FFFFFF" stroke="#E3DCFA" strokeWidth="2" />
              <rect x="72" y="132" width="46" height="62" rx="7" fill="#EDE8FF" />
              <rect x="124" y="132" width="42" height="62" rx="7" fill="#DFF5E8" />
              <rect x="172" y="132" width="50" height="62" rx="7" fill="#F4E9D9" />
              <rect x="228" y="132" width="32" height="62" rx="7" fill="#E2D9FF" />
              <rect x="72" y="202" width="58" height="62" rx="7" fill="#E7F1FF" />
              <rect x="136" y="202" width="38" height="62" rx="7" fill="#EDE8FF" />
              <rect x="180" y="202" width="52" height="62" rx="7" fill="#DFF5E8" />
              <rect x="238" y="202" width="22" height="62" rx="7" fill="#F4E9D9" />
              <path d="M62 199H270M62 269H270" stroke="#D8CFF5" strokeWidth="6" strokeLinecap="round" />
            </g>

            <g className="order-bubble">
              <rect x="88" y="154" width="142" height="64" rx="17" fill="#FFFFFF" stroke="#E3DCFA" strokeWidth="2" />
              <path d="M118 211l8 13 16-23" fill="none" stroke="#FFFFFF" strokeWidth="8" strokeLinejoin="round" />
              <rect x="108" y="172" width="27" height="34" rx="6" fill="#F0ECFF" stroke="#7968DF" strokeWidth="2" />
              <path d="M115 179h13M115 184h9" stroke="#7968DF" strokeWidth="2" strokeLinecap="round" />
              <circle cx="150" cy="186" r="11" fill="#DFF5E8" />
              <path d="M145 186l3 3 7-8" fill="none" stroke="#20875B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <text x="170" y="190" fill="#5846C5" fontFamily="Manrope, sans-serif" fontSize="10" fontWeight="800">
                ORDERED
              </text>
            </g>

            <ellipse cx="318" cy="428" rx="228" ry="14" fill="#D8CFF5" opacity="0.55" />
            <path d="M44 421H576" stroke="#D8CFF5" strokeWidth="2" strokeLinecap="round" />

            <g className="visiting-student">
              <ellipse cx="128" cy="414" rx="48" ry="9" fill="#CFC5EE" opacity="0.65" />
              <path d="M96 410v-52c0-25 14-40 32-40s32 15 32 40v52" fill="#7968DF" />
              <path d="M101 347l-14-22" stroke="#F2C4A1" strokeWidth="12" strokeLinecap="round" />
              <path d="M157 350l20-20" stroke="#F2C4A1" strokeWidth="12" strokeLinecap="round" />
              <rect x="168" y="306" width="27" height="39" rx="7" fill="#FFFFFF" stroke="#5846C5" strokeWidth="2" />
              <rect x="173" y="312" width="17" height="24" rx="3" fill="#F0ECFF" />
              <path d="M176 324l4 4 8-10" fill="none" stroke="#20875B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M92 410v18M164 410v18" stroke="#5846C5" strokeWidth="10" strokeLinecap="round" />
              <path d="M88 428h14M158 428h14" stroke="#211E35" strokeWidth="8" strokeLinecap="round" />
              <path d="M89 352c-16 2-22 16-20 34l30 5 10-34z" fill="#5846C5" />
              <g className="student-head student-head-one">
                <circle cx="128" cy="268" r="28" fill="#F2C4A1" />
                <path d="M100 266c1-24 13-35 28-35s28 11 28 35c-9-13-19-17-28-17s-20 4-28 17z" fill="#2E2945" />
                <circle cx="118" cy="271" r="2.6" fill="#2E2945" />
                <circle cx="138" cy="271" r="2.6" fill="#2E2945" />
                <path d="M120 282c5 4 11 4 16 0" fill="none" stroke="#B66F63" strokeWidth="2" strokeLinecap="round" />
              </g>
            </g>

            <g className="counter">
              <rect x="116" y="338" width="436" height="86" rx="19" fill="#FFFFFF" stroke="#E3DCFA" strokeWidth="2" />
              <rect x="103" y="323" width="462" height="25" rx="13" fill="#EDE8FF" stroke="#D8CFF5" strokeWidth="2" />
              <rect x="284" y="364" width="104" height="32" rx="11" fill="#F0ECFF" />
              <text x="336" y="385" fill="#5846C5" fontFamily="Manrope, sans-serif" fontSize="15" fontWeight="800" textAnchor="middle">
                sprinto
              </text>
            </g>

            <g className="paper-stack">
              <rect x="170" y="302" width="70" height="11" rx="4" fill="#FFFFFF" stroke="#DED7F5" strokeWidth="2" />
              <rect x="174" y="291" width="62" height="11" rx="4" fill="#FFFFFF" stroke="#DED7F5" strokeWidth="2" />
              <rect x="178" y="280" width="54" height="11" rx="4" fill="#FFFFFF" stroke="#DED7F5" strokeWidth="2" />
              <g className="paper-stack-top">
                <rect x="182" y="269" width="46" height="11" rx="4" fill="#FFFFFF" stroke="#D8CFF5" strokeWidth="2" />
              </g>
            </g>

            <g className="printer">
              <rect x="274" y="231" width="142" height="24" rx="8" fill="#F8F6FF" stroke="#E3DCFA" strokeWidth="2" />
              <rect x="252" y="251" width="186" height="88" rx="19" fill="#FFFFFF" stroke="#D8CFF5" strokeWidth="2" />
              <rect x="272" y="272" width="146" height="13" rx="7" fill="#EDE8FF" />
              <circle cx="414" cy="317" r="5" fill="#2A9D68" />
              <circle cx="397" cy="317" r="3" fill="#A99CF4" />
              <rect x="271" y="329" width="148" height="14" rx="7" fill="#F2EFFF" />
              <g className="printed-sheet">
                <rect x="315" y="299" width="58" height="55" rx="5" fill="#FFFFFF" stroke="#D8CFF5" strokeWidth="2" />
                <path d="M325 312h38M325 322h31M325 332h35" stroke="#D8CFF5" strokeWidth="3" strokeLinecap="round" />
              </g>
            </g>

            <g className="document-mascot">
              <path d="M208 278h40l13 13v49c0 6-5 11-11 11h-42c-6 0-11-5-11-11v-51c0-6 5-11 11-11z" fill="#FFFFFF" stroke="#7968DF" strokeWidth="2.5" />
              <path d="M248 278l13 13h-13z" fill="#EDE8FF" stroke="#7968DF" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M216 296h20M216 305h14" stroke="#D8CFF5" strokeWidth="3" strokeLinecap="round" />
              <g className="mascot-face">
                <ellipse className="mascot-eye" cx="224" cy="326" rx="3" ry="4" fill="#5846C5" />
                <ellipse className="mascot-eye" cx="244" cy="326" rx="3" ry="4" fill="#5846C5" />
                <path d="M226 338c5 5 11 5 16 0" fill="none" stroke="#5846C5" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="214" cy="335" r="3" fill="#F3B6BC" opacity="0.7" />
                <circle cx="254" cy="335" r="3" fill="#F3B6BC" opacity="0.7" />
              </g>
              <path d="M199 322l-13 12" stroke="#7968DF" strokeWidth="6" strokeLinecap="round" />
              <g className="mascot-arm">
                <path d="M259 321l18-15" stroke="#7968DF" strokeWidth="6" strokeLinecap="round" />
                <path d="M277 306l8-8" stroke="#F2C4A1" strokeWidth="7" strokeLinecap="round" />
              </g>
              <path d="M215 351v9M242 351v9" stroke="#7968DF" strokeWidth="5" strokeLinecap="round" />
            </g>

            <g className="collecting-student">
              <ellipse cx="508" cy="414" rx="48" ry="9" fill="#CFC5EE" opacity="0.65" />
              <path d="M476 410v-52c0-25 14-40 32-40s32 15 32 40v52" fill="#52A981" />
              <path d="M478 346l-18-20M538 346l16-22" stroke="#F2C4A1" strokeWidth="12" strokeLinecap="round" />
              <path d="M476 410v18M544 410v18" stroke="#2F7D5C" strokeWidth="10" strokeLinecap="round" />
              <path d="M470 428h14M538 428h14" stroke="#211E35" strokeWidth="8" strokeLinecap="round" />
              <g className="student-head student-head-two">
                <circle cx="508" cy="266" r="28" fill="#C98F6A" />
                <path d="M480 267c0-25 12-37 28-37s28 12 28 37c-8-11-16-16-28-16s-20 5-28 16z" fill="#3A2C2B" />
                <circle cx="498" cy="270" r="2.6" fill="#3A2C2B" />
                <circle cx="518" cy="270" r="2.6" fill="#3A2C2B" />
                <path d="M500 281c5 4 11 4 16 0" fill="none" stroke="#8D4F45" strokeWidth="2" strokeLinecap="round" />
              </g>
              <g className="collected-papers">
                <rect x="466" y="315" width="58" height="44" rx="5" fill="#FFFFFF" stroke="#D8CFF5" strokeWidth="2" />
                <rect x="472" y="307" width="58" height="44" rx="5" fill="#FFFFFF" stroke="#D8CFF5" strokeWidth="2" />
                <path d="M482 321h35M482 330h30M488 339h30" stroke="#D8CFF5" strokeWidth="3" strokeLinecap="round" />
              </g>
            </g>

            <g className="tiny-details">
              <circle cx="586" cy="249" r="4" fill="#A99CF4" opacity="0.7" />
              <circle cx="36" cy="267" r="3" fill="#A99CF4" opacity="0.6" />
              <path d="M576 372l6-6M570 366l6 6" stroke="#A99CF4" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
            </g>
          </svg>
        </div>
      </Reveal>

      <button className="hero-scroll" onClick={scrollToStory}>
        <span>Meet the story</span>
        <ArrowDown size={15} />
      </button>
    </section>
  );
}
