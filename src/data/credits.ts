/** Sources and licences of every product photo (all from Wikimedia Commons, downloaded into /public — no hotlinking). */
export interface ImageCredit {
  slug: string;
  file: string;
  source: string;
  author: string;
  license: string;
  licenseUrl?: string;
}

export const imageCredits: ImageCredit[] = [
  {
    slug: "sodium-hydroxide-pellets",
    file: "SodiumHydroxide.jpg",
    source: "https://commons.wikimedia.org/wiki/File:SodiumHydroxide.jpg",
    author: "Walkerma",
    license: "Public domain",
  },
  {
    slug: "sulfuric-acid-98",
    file: "Sulphuric acid 96 percent extra pure.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Sulphuric_acid_96_percent_extra_pure.jpg",
    author: "W. Oelen",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  {
    slug: "ethanol-96",
    file: "Lab wash-bottles water EtOH.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Lab_wash-bottles_water_EtOH.jpg",
    author: "Masur",
    license: "Public domain",
  },
  {
    slug: "acetone",
    file: "Acetone (8789288850).jpg",
    source: "https://commons.wikimedia.org/wiki/File:Acetone_(8789288850).jpg",
    author: "UCL Mathematical & Physical Sciences from London, UK",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
  },
  {
    slug: "copper-sulfate-pentahydrate",
    file: "Copper sulfate.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Copper_sulfate.jpg",
    author: "Stephanb",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    slug: "potassium-permanganate",
    file: "Potassium Permanganate.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Potassium_Permanganate.jpg",
    author: "Crystal Titan",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  {
    slug: "hydrochloric-acid-37",
    file: "Hydrochloric acid 02.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Hydrochloric_acid_02.jpg",
    author: "Bartłomiej Bulicz",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  {
    slug: "borosilicate-beaker-set",
    file: "Beakers.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Beakers.jpg",
    author: "Skorpion87",
    license: "CC BY-SA 2.5",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5",
  },
  {
    slug: "erlenmeyer-flask",
    file: "Glass Conical Flask.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Glass_Conical_Flask.jpg",
    author: "Srini297",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  {
    slug: "graduated-cylinder-class-a",
    file: "Glass graduated cylinder-250ml 1.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Glass_graduated_cylinder-250ml_1.jpg",
    author: "Lilly_M",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  {
    slug: "volumetric-pipette",
    file: "Vollpipetten.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Vollpipetten.jpg",
    author: "Gmhofmann",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  {
    slug: "magnetic-stirrer-hotplate",
    file: "RCT basic IKAMAG® safety control magnetic stirrer.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:RCT_basic_IKAMAG%C2%AE_safety_control_magnetic_stirrer.jpg",
    author: "Lucasbosch",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
  {
    slug: "digital-ph-meter",
    file: "Ph-meter hanna hg.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Ph-meter_hanna_hg.jpg",
    author: "Hannes Grobe",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0",
  },
  {
    slug: "analytical-balance",
    file: "Balance Mettler AJ100.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Balance_Mettler_AJ100.jpg",
    author: "Karelj",
    license: "Public domain",
  },
  {
    slug: "whatman-filter-paper-grade-1",
    file: "Faltenfilter in Trichter.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Faltenfilter_in_Trichter.jpg",
    author: "Rhetos",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
  },
  {
    slug: "nitrile-gloves",
    file: "Protective nitrile gloves.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Protective_nitrile_gloves.jpg",
    author: "Praewnaaaaaam",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
  },
  {
    slug: "micropipette-tips",
    file: "Yellow pipette tips box.jpg",
    source:
      "https://commons.wikimedia.org/wiki/File:Yellow_pipette_tips_box.jpg",
    author: "Nadina Wiórkiewicz (Nadine90)",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
  },
];

export const creditFor = (slug: string) =>
  imageCredits.find((c) => c.slug === slug);
