export type Banana = {
  id: string;
  name: string;
  scientificName: string;
  origin: string;
  description: string;
  funFact: string;
  color: string;
};

export const BANANAS: Banana[] = [
  {
    id: "cavendish",
    name: "Cavendish",
    scientificName: "Musa acuminata",
    origin: "Asia de Sud-Est",
    description:
      "Cea mai populară banană din lume, reprezintă peste 47% din producția globală. Are o coajă galbenă strălucitoare și un gust dulce, cremos.",
    funFact: "Toate bananele Cavendish sunt clone genetice - fiecare banană e identică genetic!",
    color: "#FFE135",
  },
  {
    id: "lady-finger",
    name: "Lady Finger",
    scientificName: "Musa acuminata 'Lady Finger'",
    origin: "Asia Tropicală",
    description:
      "Cunoscută și ca 'Sugar Banana', este mai mică și mai dulce decât Cavendish. Are o textură mai cremoasă și un gust intens de miere.",
    funFact: "În Australia, Lady Finger e mai populară decât Cavendish!",
    color: "#FFC300",
  },
  {
    id: "red-banana",
    name: "Red Banana",
    scientificName: "Musa acuminata 'Red Dacca'",
    origin: "India",
    description:
      "Are o coajă roșie-violet distinctivă și pulpa roz-portocalie. Gustul e mai dulce cu note de zmeură și oferă mai mult beta-caroten.",
    funFact: "Coaja devine mai închisă pe măsură ce banana se coace - opusul bananelor galbene!",
    color: "#C41E3A",
  },
  {
    id: "blue-java",
    name: "Blue Java",
    scientificName: "Musa acuminata × balbisiana",
    origin: "Asia de Sud-Est",
    description:
      "Cunoscută ca 'Banana Înghețată' datorită texturii cremoase și aromei de vanilie. Coaja are o nuanță albăstruie unică când e necoaptă.",
    funFact: "Textura e atât de cremoasă încât poți înlocui înghețata cu o Blue Java congelată!",
    color: "#6495ED",
  },
  {
    id: "plantain",
    name: "Plantain",
    scientificName: "Musa × paradisiaca",
    origin: "India",
    description:
      "Banana de gătit, bogată în amidon și mai puțin dulce. Se consumă prăjită, fiartă sau coaptă. E un aliment de bază în Africa și Caraibe.",
    funFact: "Plantain conține de 3 ori mai mult potasiu decât banana obișnuită!",
    color: "#9ACD32",
  },
  {
    id: "gros-michel",
    name: "Gros Michel",
    scientificName: "Musa acuminata 'Gros Michel'",
    origin: "Asia de Sud-Est",
    description:
      "Cunoscut ca 'Big Mike', era banana nr. 1 până în anii '50 când a fost aproape distrusă de Panama Disease. Are un gust mai intens și mai dulce.",
    funFact: "Aroma artificială de banană e bazată pe Gros Michel, nu pe Cavendish - de asta gustă diferit!",
    color: "#FFD700",
  },
  {
    id: "pisang-raja",
    name: "Pisang Raja",
    scientificName: "Musa 'Pisang Raja'",
    origin: "Indonezia",
    description:
      "Numele înseamnă 'Banana Regală'. Are o coajă galben-portocalie și un gust delicat de miere cu note de caramel.",
    funFact: "În Indonezia, Pisang Raja e considerată cea mai bună banană pentru deserturi tradiționale!",
    color: "#FFA500",
  },
];
