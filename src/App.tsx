import { useState } from 'react';

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;1,400&family=Jost:wght@300;400;500&display=swap');
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  :root{
    --cr:#FAF6F0;--wh:#FFFFFF;--nu:#EDE0D0;--nu2:#E4D3C0;--nu3:#C8B09A;
    --or:#C4963A;--orl:#E8C97A;--orp:#F5E9CE;--br:#7A5830;
    --tx:#3A2E22;--gr:#8A7F74;--vt:#7BA882;--ro:#C97A8A;
    --sh:0 2px 16px rgba(58,46,34,.06);--shh:0 6px 24px rgba(58,46,34,.12);
  }
  body{font-family:'Jost',sans-serif;background:var(--cr);color:var(--tx);min-height:100vh;}
  .layout{display:flex;min-height:100vh;}

  /* SIDEBAR */
  .sb{width:230px;background:var(--wh);border-right:1px solid var(--nu);display:flex;flex-direction:column;position:fixed;top:0;left:0;bottom:0;z-index:20;}
  .sb-br{padding:24px 20px 16px;border-bottom:1px solid var(--nu);}
  .sb-nm{font-family:'Playfair Display',serif;font-size:16px;color:var(--or);line-height:1.2;}
  .sb-tg{font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:var(--nu3);margin-top:3px;}
  .sb-us{padding:12px 20px;display:flex;align-items:center;gap:9px;border-bottom:1px solid var(--nu);}
  .sb-av{width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,var(--nu2),var(--orp));border:2px solid var(--orl);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:14px;color:var(--br);flex-shrink:0;}
  .sb-un{font-size:12px;font-weight:500;color:var(--tx);}
  .sb-ur{font-size:9px;color:var(--or);margin-top:1px;}
  .sb-nv{flex:1;padding:8px;overflow-y:auto;}
  .sb-sc{font-size:8px;letter-spacing:.18em;text-transform:uppercase;color:var(--nu3);padding:10px 10px 3px;}
  .sb-it{display:flex;align-items:center;gap:8px;padding:9px 10px;border-radius:8px;cursor:pointer;font-size:12px;color:var(--gr);transition:all .18s;}
  .sb-it:hover{background:var(--orp);color:var(--br);}
  .sb-it.on{background:var(--orp);color:var(--or);font-weight:500;}
  .sb-ic{font-size:13px;width:16px;text-align:center;flex-shrink:0;}
  .sb-ft{padding:12px 20px;border-top:1px solid var(--nu);font-size:9px;color:var(--nu3);}

  /* MAIN */
  .main{margin-left:230px;flex:1;padding:30px 30px 60px;min-height:100vh;}
  .topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;}
  .ph{font-family:'Playfair Display',serif;font-size:25px;font-weight:400;color:var(--tx);}
  .ph em{color:var(--or);font-style:italic;}
  .dp{background:var(--wh);border:1px solid var(--nu);border-radius:20px;padding:5px 13px;font-size:10px;color:var(--gr);}

  /* BANNER */
  .banner{background:linear-gradient(118deg,var(--orp),var(--nu));border:1px solid var(--nu2);border-radius:14px;padding:18px 22px;display:flex;align-items:center;gap:14px;margin-bottom:20px;position:relative;overflow:hidden;}
  .banner::after{content:'✦';position:absolute;right:22px;top:50%;transform:translateY(-50%);font-size:56px;color:var(--orl);opacity:.3;pointer-events:none;}
  .bn-t{font-family:'Playfair Display',serif;font-size:16px;color:var(--br);margin-bottom:2px;}
  .bn-s{font-size:11px;color:var(--gr);line-height:1.5;}

  /* BTN */
  .btn{display:inline-flex;align-items:center;gap:5px;padding:8px 16px;border-radius:30px;font-size:11px;font-family:'Jost',sans-serif;font-weight:500;cursor:pointer;transition:all .2s;border:none;white-space:nowrap;flex-shrink:0;}
  .b-or{background:var(--or);color:#fff;}
  .b-or:hover{background:var(--br);transform:translateY(-1px);box-shadow:0 4px 14px rgba(196,150,58,.3);}
  .b-out{background:transparent;border:1px solid var(--nu2);color:var(--br);}
  .b-out:hover{background:var(--orp);border-color:var(--orl);}
  .b-rose{background:rgba(201,122,138,.12);border:1px solid rgba(201,122,138,.3);color:var(--ro);}
  .b-rose:hover{background:rgba(201,122,138,.2);}

  /* KPIs */
  .kpi-g{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:20px;}
  .kpi{background:var(--wh);border:1px solid var(--nu);border-radius:12px;padding:16px 14px;box-shadow:var(--sh);transition:all .2s;}
  .kpi:hover{box-shadow:var(--shh);transform:translateY(-2px);}
  .kl{font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--gr);margin-bottom:6px;}
  .kv{font-family:'Playfair Display',serif;font-size:26px;font-weight:400;color:var(--or);line-height:1;}
  .kv small{font-size:13px;opacity:.6;}
  .ks{font-size:10px;color:var(--gr);margin-top:4px;}
  .ks.up{color:var(--vt);}

  /* TABS */
  .tabs{display:flex;gap:3px;background:var(--wh);border:1px solid var(--nu);border-radius:12px;padding:4px;margin-bottom:22px;width:100%;overflow-x:auto;}
  .tab{padding:8px 14px;border-radius:9px;font-size:11px;cursor:pointer;transition:all .18s;color:var(--gr);font-weight:400;border:none;background:transparent;font-family:'Jost',sans-serif;white-space:nowrap;display:flex;align-items:center;gap:5px;}
  .tab.on{background:var(--orp);color:var(--or);font-weight:500;border:1px solid var(--orl);}
  .tab:hover:not(.on){color:var(--br);background:var(--cr);}

  /* CARD */
  .card{background:var(--wh);border:1px solid var(--nu);border-radius:14px;padding:20px;box-shadow:var(--sh);}
  .ch{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}
  .ct{font-family:'Playfair Display',serif;font-size:16px;font-weight:400;color:var(--tx);}
  .chip{font-size:8px;letter-spacing:.14em;text-transform:uppercase;background:var(--orp);color:var(--or);padding:3px 9px;border-radius:20px;border:1px solid var(--orl);}

  /* 2col */
  .r2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}

  /* EXERCICES */
  .ex-g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;}
  .ex{background:var(--wh);border:1px solid var(--nu);border-radius:12px;padding:15px 13px;cursor:pointer;transition:all .2s;position:relative;}
  .ex:hover{border-color:var(--orl);box-shadow:var(--shh);transform:translateY(-2px);}
  .ex.dn{background:var(--orp);border-color:var(--orl);}
  .ex-n{font-family:'Playfair Display',serif;font-size:9px;color:var(--or);letter-spacing:.1em;margin-bottom:6px;}
  .ex-t{font-size:12px;font-weight:500;color:var(--tx);margin-bottom:3px;line-height:1.3;}
  .ex-d{font-size:10px;color:var(--gr);line-height:1.4;}
  .ex-i{position:absolute;top:10px;right:10px;font-size:13px;}
  .ex-tg{display:inline-block;margin-top:8px;font-size:8px;letter-spacing:.12em;text-transform:uppercase;background:var(--cr);color:var(--gr);padding:2px 7px;border-radius:20px;border:1px solid var(--nu);}
  .ex.dn .ex-tg{background:rgba(123,168,130,.1);color:var(--vt);border-color:rgba(123,168,130,.4);}

  /* MINDSET */
  .mind-g{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;}
  .mind-c{background:var(--cr);border:1px solid var(--nu);border-radius:12px;padding:16px;transition:all .2s;cursor:pointer;}
  .mind-c:hover{border-color:var(--orl);background:var(--orp);}
  .mind-em{font-size:24px;margin-bottom:8px;}
  .mind-t{font-family:'Playfair Display',serif;font-size:13px;color:var(--tx);margin-bottom:4px;}
  .mind-d{font-size:11px;color:var(--gr);line-height:1.4;}
  .mind-quote{background:linear-gradient(120deg,var(--orp),var(--nu));border-left:3px solid var(--or);border-radius:0 10px 10px 0;padding:14px 16px;margin-bottom:14px;font-family:'Playfair Display',serif;font-size:14px;font-style:italic;color:var(--br);line-height:1.5;}

  /* INSTA GROWTH */
  .ig-step{display:flex;gap:12px;padding:13px 0;border-bottom:1px solid var(--nu);}
  .ig-step:last-child{border-bottom:none;}
  .ig-nb{width:28px;height:28px;border-radius:50%;background:var(--orp);border:1px solid var(--orl);color:var(--or);font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-family:'Playfair Display',serif;}
  .ig-body{flex:1;}
  .ig-t{font-size:12px;font-weight:500;color:var(--tx);margin-bottom:2px;}
  .ig-d{font-size:11px;color:var(--gr);line-height:1.4;}
  .ig-tag{display:inline-block;margin-top:6px;font-size:9px;background:rgba(201,122,138,.08);color:var(--ro);border:1px solid rgba(201,122,138,.2);padding:2px 8px;border-radius:20px;letter-spacing:.08em;}

  /* TEMPLATES */
  .tpl-g{display:flex;flex-direction:column;gap:10px;}
  .tpl{background:var(--cr);border:1px solid var(--nu);border-radius:12px;overflow:hidden;transition:all .2s;}
  .tpl:hover{border-color:var(--orl);box-shadow:var(--shh);}
  .tpl-head{display:flex;align-items:center;justify-content:space-between;padding:13px 15px;cursor:pointer;}
  .tpl-ht{display:flex;align-items:center;gap:10px;}
  .tpl-em{font-size:18px;}
  .tpl-info{}
  .tpl-name{font-size:12px;font-weight:500;color:var(--tx);}
  .tpl-sub{font-size:10px;color:var(--gr);margin-top:1px;}
  .tpl-body{padding:0 15px 14px;border-top:1px solid var(--nu);background:var(--wh);}
  .tpl-txt{font-size:12px;color:var(--tx);line-height:1.7;white-space:pre-line;padding-top:13px;}
  .tpl-copy{margin-top:10px;}

  /* VENTES */
  .add-vente{background:var(--orp);border:1px dashed var(--orl);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;margin-bottom:14px;}
  .add-row{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;}
  .inp{background:var(--wh);border:1px solid var(--nu2);border-radius:8px;padding:8px 11px;font-size:12px;font-family:'Jost',sans-serif;color:var(--tx);width:100%;outline:none;}
  .inp:focus{border-color:var(--orl);}
  .v-table{width:100%;border-collapse:collapse;}
  .v-table th{font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:var(--gr);padding:0 7px 9px 0;text-align:left;border-bottom:1px solid var(--nu);font-weight:500;}
  .v-table td{padding:9px 7px 9px 0;font-size:12px;color:var(--tx);border-bottom:1px solid var(--nu);}
  .v-table tr:last-child td{border-bottom:none;}
  .bv{display:inline-block;padding:2px 9px;border-radius:20px;font-size:9px;background:rgba(123,168,130,.1);color:var(--vt);border:1px solid rgba(123,168,130,.3);}

  /* PROG */
  .prog-l{display:flex;flex-direction:column;gap:11px;}
  .pt{display:flex;justify-content:space-between;margin-bottom:4px;}
  .pl{font-size:11px;color:var(--tx);}
  .pp{font-size:11px;color:var(--or);font-weight:500;}
  .pb{height:5px;background:var(--nu);border-radius:5px;overflow:hidden;}
  .pf{height:100%;background:linear-gradient(90deg,var(--nu3),var(--or));border-radius:5px;}

  /* TUTOS */
  .tuto-l{display:flex;flex-direction:column;gap:7px;}
  .tuto{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--cr);border:1px solid var(--nu);border-radius:10px;cursor:pointer;transition:all .18s;}
  .tuto:hover{background:var(--orp);border-color:var(--orl);transform:translateX(3px);}
  .t-n{width:24px;height:24px;border-radius:50%;background:var(--orp);border:1px solid var(--orl);color:var(--or);font-size:11px;font-weight:600;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-family:'Playfair Display',serif;}
  .t-b{flex:1;}
  .t-t{font-size:11px;font-weight:500;color:var(--tx);margin-bottom:1px;}
  .t-s{font-size:10px;color:var(--gr);}
  .t-d{font-size:10px;color:var(--or);opacity:.7;}

  /* SCROLL */
  .sc{overflow-y:auto;max-height:320px;padding-right:3px;}
  .sc::-webkit-scrollbar{width:3px;}
  .sc::-webkit-scrollbar-thumb{background:var(--nu2);border-radius:3px;}

  /* ANIM */
  @keyframes fu{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  .fu{animation:fu .4s ease both;}
  .d1{animation-delay:.07s}.d2{animation-delay:.14s}.d3{animation-delay:.21s}

  @media(max-width:1100px){
    .kpi-g{grid-template-columns:repeat(2,1fr)}
    .r2{grid-template-columns:1fr}
    .ex-g{grid-template-columns:repeat(2,1fr)}
    .mind-g{grid-template-columns:1fr}
  }
`;

// ── DATA ──
const EXERCICES = [
  {
    n: 'Exercice 01',
    t: 'Définis ton avatar cliente idéale',
    d: 'Décris-la en 10 phrases : âge, douleurs, rêves, objections. Plus tu la connais, plus tu vends.',
    tg: 'Fondation',
    done: true,
  },
  {
    n: 'Exercice 02',
    t: 'Rédige ton message de présentation',
    d: "En 3 lignes : qui tu es, qui tu aides, comment. À poster en bio Instagram dès aujourd'hui.",
    tg: 'Branding',
    done: true,
  },
  {
    n: 'Exercice 03',
    t: 'Crée ta première story de vente',
    d: '5 slides : problème → solution → résultat → preuve → CTA. Utilise le template fourni.',
    tg: 'Réseaux',
    done: false,
  },
  {
    n: 'Exercice 04',
    t: 'Fixe ton objectif revenu du mois',
    d: 'Calcule combien de ventes pour ton objectif. Écris-le, affiche-le, visualise-le chaque matin.',
    tg: 'Mindset',
    done: false,
  },
  {
    n: 'Exercice 05',
    t: 'Publie ton premier contenu de valeur',
    d: 'Un post ou reel qui éduque. Pas de vente, juste de la valeur. Objectif : 1 DM entrant.',
    tg: 'Contenu',
    done: false,
  },
  {
    n: 'Exercice 06',
    t: 'Envoie 5 messages personnalisés',
    d: "Contacte 5 personnes de ton réseau susceptibles d'être intéressées. Script dans les templates.",
    tg: 'Prospection',
    done: false,
  },
  {
    n: 'Exercice 07',
    t: 'Configure ta page de vente',
    d: 'Stan Store ou Systeme.io — crée ta page avec le template fourni et mets le lien en bio.',
    tg: 'Technique',
    done: false,
  },
  {
    n: 'Exercice 08',
    t: 'Crée ta séquence email 3 jours',
    d: "Email 1 : bienvenue. Email 2 : ton histoire. Email 3 : offre. Rédige les 3 aujourd'hui.",
    tg: 'Email',
    done: false,
  },
  {
    n: 'Exercice 09',
    t: 'Analyse tes premières statistiques',
    d: 'Clics, vues, DMs reçus. Identifie ce qui a marché et double dessus la semaine suivante.',
    tg: 'Analytics',
    done: false,
  },
];

const MINDSET_QUOTES = [
  "Tu n'attends pas d'être prête. Tu deviens prête en agissant.",
  "Ton succès commence dans ta tête avant d'arriver sur ton compte.",
  "Chaque non t'amène plus près d'un oui.",
];

const MINDSET = [
  {
    em: '🌅',
    t: 'La routine du matin gagnante',
    d: '10 min de visualisation + 1 intention de vente par jour. Ce rituel change tout en 30 jours.',
  },
  {
    em: '💭',
    t: 'Reprogrammer ses croyances',
    d: "Identifie tes 3 croyances limitantes sur l'argent et transforme-les en affirmations puissantes.",
  },
  {
    em: '🔥',
    t: "Passer à l'action malgré la peur",
    d: 'Le secret des femmes qui réussissent : elles agissent avant de se sentir prêtes. Toujours.',
  },
  {
    em: '🌙',
    t: 'La règle des 1% chaque jour',
    d: "Améliore quelque chose d'1% par jour. En 1 an tu es 37x meilleure. La régularité bat le talent.",
  },
  {
    em: '👑',
    t: "Incarner ton identité de femme d'affaires",
    d: "Commence à te comporter comme la version de toi qui a déjà atteint son objectif. Dès aujourd'hui.",
  },
  {
    em: '💫',
    t: 'Visualisation de tes objectifs',
    d: 'Chaque soir, visualise ta journée idéale dans 6 mois. Ton cerveau commence à construire le chemin.',
  },
];

const IG_STEPS = [
  {
    t: 'Optimise ta bio en 3 lignes',
    d: "Ligne 1 : qui tu aides. Ligne 2 : ce que tu leur apportes. Ligne 3 : ton appel à l'action + lien.",
    tg: 'Bio',
  },
  {
    t: 'Poste 3x par semaine minimum',
    d: 'Reel x2 + Carousel x1. La régularité est plus importante que la perfection. Commence maintenant.',
    tg: 'Fréquence',
  },
  {
    t: 'Le format Reel qui convertit',
    d: 'Accroche 3 sec → Valeur → Résultat → CTA. Durée idéale : 7 à 15 secondes pour le MRR.',
    tg: 'Format',
  },
  {
    t: 'Les 5 types de contenu qui vendent',
    d: 'Éducatif, Inspirationnel, Preuve sociale, Coulisses, Offre directe. Alterne chaque semaine.',
    tg: 'Stratégie',
  },
  {
    t: 'Engage ta communauté chaque jour',
    d: '20 min/jour : réponds aux comments, envoie 5 DMs chaleureux, commente chez 10 comptes similaires.',
    tg: 'Engagement',
  },
  {
    t: 'Utilise les Stories pour vendre',
    d: '7 stories/jour minimum. Mix : 4 vie quotidienne + 2 valeur + 1 vente. La vente passe par la confiance.',
    tg: 'Stories',
  },
  {
    t: 'Analyse tes insights chaque lundi',
    d: 'Regarde reach, impressions, sauvegardes et partages. Double ce qui performe. Supprime ce qui stagne.',
    tg: 'Analytics',
  },
];

const TEMPLATES = [
  {
    em: '📸',
    name: "Reel d'introduction MRR",
    sub: 'Pour présenter la formation',
    txt: `✨ Tu veux générer des revenus depuis chez toi ?

Je t'explique exactement comment j'ai commencé avec les droits de revente MRR 👇

▸ Pas besoin de créer un produit
▸ Tu gardes 100% des bénéfices
▸ Tu travailles depuis n'importe où

Formation complète + accompagnement 🔗 lien en bio

#MRR #FemmesEntrepreneuses #RevenusPassifs #FemmesDImpact`,
  },
  {
    em: '💌',
    name: 'DM de prospection',
    sub: 'Message personnalisé à envoyer',
    txt: `Bonjour [Prénom] ! 🌸

J'ai vu ton profil et j'adorerais partager quelque chose avec toi.

Je propose une formation avec droits de revente : tu l'achètes une fois, tu la revends autant de fois que tu veux et tu gardes 100% des bénéfices.

Beaucoup de femmes autour de moi ont généré leurs premières ventes en moins de 7 jours.

Ça t'intéresse que je t'en dise plus ? 😊`,
  },
  {
    em: '📖',
    name: 'Carousel éducatif',
    sub: '5 slides pour engager',
    txt: `Slide 1 : "5 raisons de se lancer dans le MRR en 2025 🧵"

Slide 2 : "1. Tu ne crées rien — tu revends"
Sous-titre : Pas besoin d'expertise ni de produit

Slide 3 : "2. 100% des bénéfices pour toi"
Sous-titre : Pas de commission, pas d'intermédiaire

Slide 4 : "3. Formation de +200 modules incluse"
Sous-titre : Tu te formes ET tu revends

Slide 5 : "Prête à te lancer ? 👇"
CTA : Lien en bio pour accéder à la formation`,
  },
  {
    em: '🔥',
    name: 'Story de lancement',
    sub: 'Séquence 3 stories',
    txt: `Story 1 — QUESTION :
"Toi qui me lis… est-ce que tu cherches un moyen de générer des revenus en dehors de ton travail ?"
→ Sondage : OUI 🙋‍♀️ / PAS ENCORE

Story 2 — VALEUR :
"Voilà exactement ce que j'ai fait pour générer mes premières ventes MRR cette semaine ⬇️"
[Photo ou vidéo authentique]

Story 3 — OFFRE :
"La formation + les droits de revente = disponibles maintenant. Lien en bio ou envoie-moi 'INFO' en DM 💛"`,
  },
  {
    em: '✨',
    name: 'Caption inspirationnel',
    sub: 'Pour engager ta communauté',
    txt: `Il y a 3 mois, j'hésitais encore à me lancer. 🌸

J'avais peur de ne pas être légitime.
Peur de ne pas savoir vendre.
Peur du regard des autres.

Et puis j'ai réalisé quelque chose :

➤ L'argent n'attend pas que tu sois prête.
➤ L'opportunité n'attend pas non plus.

Alors j'ai agi. Même avec la peur.

Aujourd'hui je ne regrette pas une seule seconde.

Si tu ressens la même chose, réponds-moi "PRÊTE" en commentaire. Je t'envoie les infos 💛

#MindsetFéminin #FemmesDImpact #EntrepreneuriatFéminin`,
  },
];

const VENTES_INIT = [
  { date: '29 Avr', canal: 'Instagram', mt: '497', note: 'Reel MRR' },
  { date: '28 Avr', canal: 'Lien perso', mt: '497', note: 'Profil bio' },
  { date: '27 Avr', canal: 'Stories', mt: '497', note: 'Story lancement' },
];

const TUTOS = [
  {
    t: 'Créer ta page de vente en 24h',
    s: 'Stan Store / Systeme.io — pas à pas',
    d: '22 min',
  },
  {
    t: 'Script Reel Instagram qui convertit',
    s: 'Copie-colle et personnalise',
    d: '15 min',
  },
  {
    t: 'Email de lancement — séquence 5 jours',
    s: 'Le bon message au bon moment',
    d: '30 min',
  },
  {
    t: 'Fixer ton prix & structurer ton offre',
    s: 'Stratégie selon ta niche',
    d: '18 min',
  },
  {
    t: 'Protocole lancement stories 3 jours',
    s: 'Méthode premières ventes',
    d: '20 min',
  },
];

const NAV = [
  { sec: 'TABLEAU DE BORD', items: [{ ic: '◇', lb: 'Accueil', k: 'home' }] },
  {
    sec: 'MA FORMATION',
    items: [
      { ic: '✦', lb: 'Mes Exercices', k: 'ex' },
      { ic: '👑', lb: 'Mindset', k: 'mind' },
      { ic: '📸', lb: 'Développer Instagram', k: 'ig' },
      { ic: '💌', lb: 'Templates', k: 'tpl' },
    ],
  },
  {
    sec: 'MON BUSINESS',
    items: [
      { ic: '📊', lb: 'Mes Ventes', k: 'ventes' },
      { ic: '▷', lb: 'Tutoriels', k: 'tutos' },
    ],
  },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [exDone, setExDone] = useState(EXERCICES.map((e) => e.done));
  const [openTpl, setOpenTpl] = useState(null);
  const [copiedTpl, setCopiedTpl] = useState(null);
  const [ventes, setVentes] = useState(VENTES_INIT);
  const [nv, setNv] = useState({ date: '', canal: '', mt: '', note: '' });
  const [quoteIdx] = useState(
    Math.floor(Math.random() * MINDSET_QUOTES.length)
  );

  const toggleEx = (i) => {
    const n = [...exDone];
    n[i] = !n[i];
    setExDone(n);
  };
  const nDone = exDone.filter(Boolean).length;
  const totalVentes = ventes.reduce((s, v) => s + Number(v.mt), 0);

  const addVente = () => {
    if (!nv.date || !nv.mt) return;
    setVentes([{ ...nv }, ...ventes]);
    setNv({ date: '', canal: '', mt: '', note: '' });
  };

  const copyTpl = (txt, i) => {
    navigator.clipboard?.writeText(txt).catch(() => {});
    setCopiedTpl(i);
    setTimeout(() => setCopiedTpl(null), 2000);
  };

  const TABS = [
    { k: 'home', lb: '🏠 Accueil' },
    { k: 'ex', lb: '✦ Exercices' },
    { k: 'mind', lb: '👑 Mindset' },
    { k: 'ig', lb: '📸 Instagram' },
    { k: 'tpl', lb: '💌 Templates' },
    { k: 'ventes', lb: '📊 Ventes' },
    { k: 'tutos', lb: '▷ Tutoriels' },
  ];

  return (
    <>
      <style>{css}</style>
      <div className="layout">
        {/* SIDEBAR */}
        <aside className="sb">
          <div className="sb-br">
            <div className="sb-nm">Femme d'Impact</div>
            <div className="sb-tg">The Woman's Business</div>
          </div>
          <div className="sb-us">
            <div className="sb-av">S</div>
            <div>
              <div className="sb-un">Sarah Martin</div>
              <div className="sb-ur">✦ Membre Elite</div>
            </div>
          </div>
          <nav className="sb-nv">
            {NAV.map((g) => (
              <div key={g.sec}>
                <div className="sb-sc">{g.sec}</div>
                {g.items.map((it) => (
                  <div
                    key={it.k}
                    className={`sb-it${page === it.k ? ' on' : ''}`}
                    onClick={() => setPage(it.k)}
                  >
                    <span className="sb-ic">{it.ic}</span>
                    {it.lb}
                  </div>
                ))}
              </div>
            ))}
          </nav>
          <div className="sb-ft">© 2026 Femme d'Impact</div>
        </aside>

        {/* MAIN */}
        <main className="main">
          <div className="topbar fu">
            <div className="ph">
              Bienvenue, <em>Sarah</em> 👑
            </div>
            <div className="dp">Mai 2026</div>
          </div>

          {/* TABS */}
          <div className="tabs fu d1">
            {TABS.map((t) => (
              <button
                key={t.k}
                className={`tab${page === t.k ? ' on' : ''}`}
                onClick={() => setPage(t.k)}
              >
                {t.lb}
              </button>
            ))}
          </div>

          {/* ══ ACCUEIL ══ */}
          {page === 'home' && (
            <>
              <div className="banner fu d2">
                <div style={{ fontSize: 28 }}>🌸</div>
                <div>
                  <div className="bn-t">
                    Tu bâtis ton empire, une vente à la fois.
                  </div>
                  <div className="bn-s">
                    Formation MRR · Droits de revente 100% · Chaque euro
                    t'appartient.
                  </div>
                </div>
                <button className="btn b-or" onClick={() => setPage('ex')}>
                  Mes exercices →
                </button>
              </div>

              <div className="kpi-g fu d2">
                {[
                  {
                    l: 'Revenus ce mois',
                    v: `${totalVentes.toLocaleString('fr')}`,
                    s: ' €',
                    sub: '↑ Excellente semaine',
                    up: true,
                  },
                  {
                    l: 'Ventes réalisées',
                    v: ventes.length,
                    s: '',
                    sub: 'Ce mois-ci',
                    up: false,
                  },
                  {
                    l: 'Exercices complétés',
                    v: nDone,
                    s: `/${EXERCICES.length}`,
                    sub: 'Continue !',
                    up: false,
                  },
                  {
                    l: 'Modules vus',
                    v: '87',
                    s: ' %',
                    sub: '↑ +5% cette semaine',
                    up: true,
                  },
                ].map((k, i) => (
                  <div className="kpi" key={i}>
                    <div className="kl">{k.l}</div>
                    <div className="kv">
                      {k.v}
                      <small>{k.s}</small>
                    </div>
                    <div className={`ks${k.up ? ' up' : ''}`}>{k.sub}</div>
                  </div>
                ))}
              </div>

              <div className="r2 fu d3">
                <div className="card">
                  <div className="ch">
                    <div className="ct">Progression formation</div>
                    <span style={{ fontSize: 10, color: 'var(--gr)' }}>
                      87%
                    </span>
                  </div>
                  <div className="prog-l">
                    {[
                      ['Mindset & Vision', 100],
                      ['Stratégie de Vente', 78],
                      ['Réseaux Sociaux', 92],
                      ['MRR & Revente', 65],
                      ['Email Marketing', 54],
                    ].map(([l, p]) => (
                      <div key={l}>
                        <div className="pt">
                          <span className="pl">{l}</span>
                          <span className="pp">{p}%</span>
                        </div>
                        <div className="pb">
                          <div className="pf" style={{ width: `${p}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="card">
                  <div className="ch">
                    <div className="ct">Tutoriels prioritaires</div>
                    <div className="chip">Action</div>
                  </div>
                  <div className="tuto-l">
                    {TUTOS.map((t, i) => (
                      <div
                        className="tuto"
                        key={i}
                        onClick={() => setPage('tutos')}
                      >
                        <div className="t-n">{i + 1}</div>
                        <div className="t-b">
                          <div className="t-t">{t.t}</div>
                          <div className="t-s">{t.s}</div>
                        </div>
                        <div className="t-d">{t.d}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ══ EXERCICES ══ */}
          {page === 'ex' && (
            <>
              <div className="card fu d1" style={{ marginBottom: 16 }}>
                <div className="ch">
                  <div className="ct">
                    ✦ Tes exercices pour réussir ta revente
                  </div>
                  <div className="chip">
                    {nDone}/{EXERCICES.length} complétés
                  </div>
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: 'var(--gr)',
                    marginBottom: 16,
                    lineHeight: 1.6,
                  }}
                >
                  Clique sur chaque exercice pour le marquer comme complété. Ces
                  étapes sont conçues pour t'amener à ta première vente le plus
                  rapidement possible. 🌸
                </p>
                <div className="ex-g">
                  {EXERCICES.map((ex, i) => (
                    <div
                      key={i}
                      className={`ex${exDone[i] ? ' dn' : ''}`}
                      onClick={() => toggleEx(i)}
                    >
                      <div className="ex-i">{exDone[i] ? '✅' : '○'}</div>
                      <div className="ex-n">{ex.n}</div>
                      <div className="ex-t">{ex.t}</div>
                      <div className="ex-d">{ex.d}</div>
                      <div className="ex-tg">{ex.tg}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ══ MINDSET ══ */}
          {page === 'mind' && (
            <>
              <div className="mind-quote fu">{MINDSET_QUOTES[quoteIdx]}</div>
              <div className="card fu d1" style={{ marginBottom: 16 }}>
                <div className="ch">
                  <div className="ct">
                    👑 Développer ton mindset de femme d'affaires
                  </div>
                </div>
                <div className="mind-g">
                  {MINDSET.map((m, i) => (
                    <div className="mind-c" key={i}>
                      <div className="mind-em">{m.em}</div>
                      <div className="mind-t">{m.t}</div>
                      <div className="mind-d">{m.d}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="card fu d2">
                <div className="ch">
                  <div className="ct">Affirmations du jour</div>
                  <div className="chip">Quotidien</div>
                </div>
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                >
                  {[
                    "Je suis une femme d'affaires capable et confiante.",
                    "Je mérite d'être bien payée pour la valeur que j'apporte.",
                    'Chaque jour je me rapproche de mes objectifs financiers.',
                    "Je suis à l'aise pour parler de mon offre et demander la vente.",
                    "Mon succès inspire d'autres femmes à se lancer.",
                  ].map((a, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '10px 12px',
                        background: 'var(--cr)',
                        borderRadius: 9,
                        border: '1px solid var(--nu)',
                      }}
                    >
                      <span style={{ color: 'var(--or)', fontSize: 12 }}>
                        ✦
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: 'var(--tx)',
                          lineHeight: 1.4,
                        }}
                      >
                        {a}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ══ INSTAGRAM ══ */}
          {page === 'ig' && (
            <>
              <div className="banner fu" style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 26 }}>📸</div>
                <div>
                  <div className="bn-t">
                    Développe ton Instagram pour vendre
                  </div>
                  <div className="bn-s">
                    7 étapes concrètes pour passer de 0 à tes premières ventes
                    via Instagram.
                  </div>
                </div>
              </div>
              <div className="r2 fu d1">
                <div className="card">
                  <div className="ch">
                    <div className="ct">Les 7 étapes clés</div>
                    <div className="chip">Stratégie</div>
                  </div>
                  <div className="sc">
                    {IG_STEPS.map((s, i) => (
                      <div className="ig-step" key={i}>
                        <div className="ig-nb">{i + 1}</div>
                        <div className="ig-body">
                          <div className="ig-t">{s.t}</div>
                          <div className="ig-d">{s.d}</div>
                          <div className="ig-tag">{s.tg}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div className="card">
                    <div className="ch">
                      <div className="ct">Checklist hebdomadaire</div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 7,
                      }}
                    >
                      {[
                        '2 Reels postés',
                        '1 Carousel éducatif',
                        '7 stories par jour',
                        "20 min d'engagement/jour",
                        '5 nouveaux DMs envoyés',
                        'Analyse des insights du lundi',
                      ].map((c, i) => (
                        <div
                          key={i}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 9,
                            fontSize: 12,
                            color: 'var(--tx)',
                            padding: '7px 10px',
                            background: 'var(--cr)',
                            borderRadius: 8,
                            border: '1px solid var(--nu)',
                          }}
                        >
                          <span style={{ color: 'var(--or)' }}>☐</span>
                          {c}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="card">
                    <div className="ch">
                      <div className="ct">Objectifs du mois</div>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                      }}
                    >
                      {[
                        ['Abonnés', '+200', 65],
                        ['Taux engagement', '4%+', 48],
                        ['DMs entrants', '30', 72],
                      ].map(([l, obj, p]) => (
                        <div key={l}>
                          <div className="pt">
                            <span className="pl">{l}</span>
                            <span style={{ fontSize: 10, color: 'var(--gr)' }}>
                              Objectif : {obj}
                            </span>
                          </div>
                          <div className="pb">
                            <div className="pf" style={{ width: `${p}%` }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ══ TEMPLATES ══ */}
          {page === 'tpl' && (
            <>
              <div className="card fu d1" style={{ marginBottom: 16 }}>
                <div className="ch">
                  <div className="ct">
                    💌 Templates Instagram prêts à l'emploi
                  </div>
                  <div className="chip">{TEMPLATES.length} templates</div>
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: 'var(--gr)',
                    marginBottom: 16,
                    lineHeight: 1.6,
                  }}
                >
                  Clique sur un template pour le voir et le copier. Personnalise
                  avec ton prénom et ton histoire. 🌸
                </p>
                <div className="tpl-g">
                  {TEMPLATES.map((tpl, i) => (
                    <div className="tpl" key={i}>
                      <div
                        className="tpl-head"
                        onClick={() => setOpenTpl(openTpl === i ? null : i)}
                      >
                        <div className="tpl-ht">
                          <div className="tpl-em">{tpl.em}</div>
                          <div className="tpl-info">
                            <div className="tpl-name">{tpl.name}</div>
                            <div className="tpl-sub">{tpl.sub}</div>
                          </div>
                        </div>
                        <span style={{ color: 'var(--gr)', fontSize: 14 }}>
                          {openTpl === i ? '▲' : '▼'}
                        </span>
                      </div>
                      {openTpl === i && (
                        <div className="tpl-body">
                          <div className="tpl-txt">{tpl.txt}</div>
                          <div className="tpl-copy">
                            <button
                              className="btn b-or"
                              onClick={() => copyTpl(tpl.txt, i)}
                            >
                              {copiedTpl === i
                                ? '✓ Copié !'
                                : 'Copier le template'}
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ══ VENTES ══ */}
          {page === 'ventes' && (
            <>
              <div
                className="kpi-g fu d1"
                style={{ gridTemplateColumns: 'repeat(3,1fr)' }}
              >
                <div className="kpi">
                  <div className="kl">Revenus totaux</div>
                  <div className="kv">
                    {totalVentes.toLocaleString('fr')}
                    <small> €</small>
                  </div>
                  <div className="ks up">↑ Ce mois</div>
                </div>
                <div className="kpi">
                  <div className="kl">Nombre de ventes</div>
                  <div className="kv">{ventes.length}</div>
                  <div className="ks">Ventes confirmées</div>
                </div>
                <div className="kpi">
                  <div className="kl">Panier moyen</div>
                  <div className="kv">
                    {ventes.length
                      ? Math.round(totalVentes / ventes.length)
                      : 0}
                    <small> €</small>
                  </div>
                  <div className="ks">Par vente</div>
                </div>
              </div>

              <div className="card fu d2" style={{ marginBottom: 16 }}>
                <div className="ch">
                  <div className="ct">➕ Ajouter une vente</div>
                </div>
                <div className="add-vente">
                  <div className="add-row">
                    <input
                      className="inp"
                      placeholder="Date (ex: 1 Mai)"
                      value={nv.date}
                      onChange={(e) => setNv({ ...nv, date: e.target.value })}
                    />
                    <input
                      className="inp"
                      placeholder="Canal (Instagram...)"
                      value={nv.canal}
                      onChange={(e) => setNv({ ...nv, canal: e.target.value })}
                    />
                    <input
                      className="inp"
                      placeholder="Montant (€)"
                      type="number"
                      value={nv.mt}
                      onChange={(e) => setNv({ ...nv, mt: e.target.value })}
                    />
                  </div>
                  <div
                    style={{ display: 'flex', gap: 8, alignItems: 'center' }}
                  >
                    <input
                      className="inp"
                      placeholder="Note (optionnel)"
                      value={nv.note}
                      onChange={(e) => setNv({ ...nv, note: e.target.value })}
                      style={{ flex: 1 }}
                    />
                    <button className="btn b-or" onClick={addVente}>
                      Ajouter
                    </button>
                  </div>
                </div>
              </div>

              <div className="card fu d3">
                <div className="ch">
                  <div className="ct">Historique des ventes</div>
                  <div className="chip">{ventes.length} ventes</div>
                </div>
                <table className="v-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Canal</th>
                      <th>Montant</th>
                      <th>Note</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ventes.map((v, i) => (
                      <tr key={i}>
                        <td style={{ color: 'var(--gr)' }}>{v.date}</td>
                        <td>{v.canal}</td>
                        <td
                          style={{
                            color: 'var(--or)',
                            fontFamily: "'Playfair Display',serif",
                            fontSize: 15,
                          }}
                        >
                          {Number(v.mt).toLocaleString('fr')} €
                        </td>
                        <td style={{ color: 'var(--gr)', fontSize: 11 }}>
                          {v.note || '—'}
                        </td>
                        <td>
                          <span className="bv">Confirmée</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {/* ══ TUTORIELS ══ */}
          {page === 'tutos' && (
            <>
              <div className="card fu d1">
                <div className="ch">
                  <div className="ct">▷ Tutoriels Revente Rapide</div>
                  <div className="chip">{TUTOS.length} tutoriels</div>
                </div>
                <div className="tuto-l">
                  {TUTOS.map((t, i) => (
                    <div className="tuto" key={i}>
                      <div className="t-n">{i + 1}</div>
                      <div className="t-b">
                        <div className="t-t">{t.t}</div>
                        <div className="t-s">{t.s}</div>
                      </div>
                      <div className="t-d">{t.d}</div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}
