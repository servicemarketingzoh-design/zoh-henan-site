// Articles du blog.
// Dans les textes, **mot** s'affiche en gras.

export type BlogBlock =
  | { type: "lead"; text: string }
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "quote"; text: string };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingTime: number;
  author: string;
  image: string;
  featured?: boolean;
  blocks: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "villa-basse-ou-duplex-comment-choisir",
    title: "Villa basse ou duplex : comment choisir la maison adaptée à votre famille ?",
    excerpt:
      "Plain-pied ou maison à étage ? Le bon choix dépend surtout de votre façon de vivre. Les critères qui comptent, les 4 questions à vous poser et les villas de la Cité Prestige.",
    category: "Conseils",
    date: "3 décembre 2026",
    readingTime: 6,
    author: "Équipe Zoh-Henan",
    image: "/images/nos-proprietes/cite-prestige/DUPLEX 4P/VILLA DUPLEX 4P VUE01.webp",
    featured: true,
    blocks: [
      {
        type: "lead",
        text: "Et vous, vous vous voyez plutôt monter l'escalier chaque soir pour rejoindre votre chambre, ou ouvrir directement votre porte sur la terrasse au réveil ?",
      },
      {
        type: "p",
        text: "Si vous préparez l'achat de votre maison, cette question vous a sûrement déjà traversé l'esprit. Villa de plain-pied (villa basse) ou maison à étage (villa duplex) : on pense souvent que c'est une affaire de goût. En réalité, le bon choix dépend surtout de votre façon de vivre.",
      },
      {
        type: "p",
        text: "Chez Zoh-Henan, promoteur immobilier et constructeur agréé depuis bientôt dix ans, cette question est au cœur de notre métier. À la Cité Prestige, à Bingerville, nous construisons des cadres de vie paisibles et sécurisés, avec des villas basses comme des duplex. Alors, qui va habiter la maison ? Comment recevez-vous ? Quel budget voulez-vous y consacrer ? Faisons ensemble le tour des critères qui comptent vraiment, voyons quel modèle correspond à chaque famille, et pourquoi il est si important d'être bien accompagné pour faire ce choix.",
      },
      { type: "h2", text: "La villa basse : toute la vie sur un seul niveau" },
      {
        type: "p",
        text: "La villa basse, qu'on appelle aussi villa de plain-pied, rassemble toutes les pièces au rez-de-chaussée. Pas de marches à monter, pas d'étage à gérer : tout est à portée de main. Ses atouts :",
      },
      {
        type: "list",
        items: [
          "**Aucun escalier.** C'est un vrai confort au quotidien pour les jeunes enfants, les parents âgés ou les personnes à mobilité réduite.",
          "**Une vie tournée vers l'extérieur.** On passe du salon à la terrasse, puis à la cour, en quelques pas.",
          "**Un budget plus accessible**, à nombre de pièces égal.",
          "**Un entretien plus simple**, parce que tout se fait sur un seul niveau.",
        ],
      },
      { type: "h2", text: "Le duplex : plus d'espace, plus d'intimité" },
      {
        type: "p",
        text: "Le duplex, lui, répartit la maison sur deux niveaux. En général, les pièces de vie sont au rez-de-chaussée et les chambres à l'étage. Chacun trouve plus facilement son coin à soi. Ses atouts :",
      },
      {
        type: "list",
        items: [
          "**Une séparation entre le jour et la nuit.** Vous pouvez recevoir au salon sans déranger ceux qui dorment à l'étage.",
          "**Plus de pièces**, ce qui change tout pour les grandes familles.",
          "**Des vues dégagées** depuis les balcons de l'étage.",
          "**Une image de standing** appréciée, y compris le jour où vous voudrez revendre ou mettre en location.",
        ],
      },
      { type: "h2", text: "Les 4 questions à vous poser avant de choisir" },
      {
        type: "p",
        text: "Villa basse ou duplex, chacun a donc ses atouts. Pour savoir lequel vous correspond vraiment, posez-vous ces quatre questions.",
      },
      {
        type: "p",
        text: "**1. Qui va vivre dans la maison ?** Un couple avec de jeunes enfants, ou une famille qui accueille des parents âgés, sera souvent plus à l'aise de plain-pied. Une grande famille avec des adolescents appréciera l'intimité qu'offre un duplex : chacun son espace, chacun son rythme.",
      },
      {
        type: "p",
        text: "**2. Comment aimez-vous recevoir ?** Si la famille et les amis passent souvent à la maison, le duplex garde les chambres à l'abri des allées et venues. Si vous rêvez plutôt de fêtes en plein air, une villa basse avec une grande terrasse sera idéale.",
      },
      {
        type: "p",
        text: "**3. Quel est votre budget ?** À nombre de pièces égal, la villa basse reste plus abordable. Pour faire le calcul sereinement, notre article sur les prix vous guide pas à pas.",
      },
      {
        type: "p",
        text: "**4. Et dans cinq ou dix ans ?** La maison que vous choisissez aujourd'hui accueillera votre famille pendant longtemps. La famille va-t-elle s'agrandir ? Vos parents viendront-ils s'installer chez vous ? Aurez-vous besoin d'un bureau pour travailler à la maison ? Pensez à demain autant qu'à aujourd'hui.",
      },
      { type: "h2", text: "Les 5 villas de la Cité Prestige Zoh-Henan" },
      {
        type: "p",
        text: "Pour répondre à chacune de ces situations, nous avons imaginé à la Cité Prestige une diversité de modèles, de la villa basse pour un premier achat au grand duplex familial.",
      },
      {
        type: "table",
        head: ["Villa", "Type", "Pour qui ?"],
        rows: [
          ["Saphir · 3 pièces · 200 m²", "Basse", "Jeune couple, premier achat. Cuisine ouverte, deux terrasses, petite cour à transformer en jardin."],
          ["Émeraude · 5 pièces · 300 m²", "Basse", "Famille qui veut de l'espace sans escalier. Chambres avec salle d'eau, grande terrasse arrière."],
          ["Topaze · 4 pièces · 250 m²", "Duplex", "Famille moyenne. Garage, salon et salle à manger au rez-de-chaussée, suite parentale avec dressing et balcon."],
          ["Diamant · 5 pièces · 350 m²", "Duplex", "Famille qui aime la lumière. Grandes baies vitrées, terrasse panoramique au-dessus du garage."],
          ["Prestige · 6 pièces · 350 m²", "Duplex", "Grande famille. Quatre chambres autonomes à l'étage, balcons avec garde-corps en verre."],
        ],
      },
      {
        type: "p",
        text: "Toutes nos villas disposent d'un garage et sont pensées pour la ventilation naturelle et l'économie d'énergie.",
      },
      { type: "h2", text: "L'essentiel" },
      {
        type: "list",
        items: [
          "**Villa basse** : confort sans escalier, vie à l'extérieur, budget plus doux.",
          "**Duplex** : plus de pièces et une vraie séparation jour/nuit.",
          "**Choisissez pour vos besoins futurs** : une villa basse ne se transforme pas en duplex.",
        ],
      },
      { type: "h2", text: "Zoh-Henan, votre allié pour faire le bon choix" },
      {
        type: "p",
        text: "Ce choix compte d'autant plus chez Zoh-Henan que nos maisons ne sont pas modifiables : seul l'intérieur peut évoluer. Le modèle que vous choisissez sera donc celui de votre famille pendant de longues années. C'est pourquoi, en toute transparence et avec notre expertise, nos commerciaux prennent le temps de vous écouter et de vous expliquer, étape par étape, comment les choses se passent. Ils vous aident à trouver, parmi nos modèles, la villa qui correspond à votre famille d'aujourd'hui et de demain, puis restent à vos côtés jusqu'à la remise des clés.",
      },
      { type: "quote", text: "Un cadre de vie paisible et sécurisé pour votre famille ? Ici, c'est possible." },
      {
        type: "p",
        text: "**Vous hésitez encore entre deux modèles ?** Venez visiter nos villas à Bingerville et comparez sur place. Contactez-nous au **+225 07 16 17 17 17**.",
      },
    ],
  },
];

export const blogCategories = Array.from(new Set(blogPosts.map((p) => p.category)));

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
