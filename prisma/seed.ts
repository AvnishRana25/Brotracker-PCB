import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type ChapterSeed = {
  name: string;
  topics: string[];
};

// NCERT Class 12 (PCB) — comprehensive chapter + topic syllabus
const physics: ChapterSeed[] = [
  {
    name: "Electric Charges and Fields",
    topics: [
      "Electric charge and its properties",
      "Conductors and insulators; charging by induction",
      "Coulomb's law",
      "Forces between multiple charges (superposition)",
      "Electric field and field lines",
      "Electric field due to a system of charges",
      "Electric dipole and dipole field",
      "Torque on a dipole in a uniform field",
      "Electric flux",
      "Gauss's law and its applications",
      "Field due to an infinite line, sheet and shell",
    ],
  },
  {
    name: "Electrostatic Potential and Capacitance",
    topics: [
      "Electrostatic potential",
      "Potential due to a point charge and dipole",
      "Potential due to a system of charges",
      "Equipotential surfaces",
      "Potential energy of a system of charges",
      "Potential energy in an external field",
      "Electrostatics of conductors",
      "Dielectrics and polarisation",
      "Capacitors and capacitance",
      "Parallel plate capacitor with and without dielectric",
      "Combination of capacitors (series and parallel)",
      "Energy stored in a capacitor",
    ],
  },
  {
    name: "Current Electricity",
    topics: [
      "Electric current and drift of electrons",
      "Ohm's law and drift velocity",
      "Resistivity and its temperature dependence",
      "Electrical energy and power",
      "Combination of resistors (series and parallel)",
      "Cells, EMF and internal resistance",
      "Cells in series and parallel",
      "Kirchhoff's rules",
      "Wheatstone bridge",
      "Potentiometer and its applications",
    ],
  },
  {
    name: "Moving Charges and Magnetism",
    topics: [
      "Magnetic force and Lorentz force",
      "Motion of a charge in a magnetic field",
      "Motion in combined electric and magnetic fields",
      "Biot-Savart law",
      "Magnetic field due to a current loop",
      "Ampere's circuital law",
      "Solenoid and toroid",
      "Force between two parallel currents; the ampere",
      "Torque on a current loop; magnetic dipole",
      "Moving coil galvanometer",
    ],
  },
  {
    name: "Magnetism and Matter",
    topics: [
      "The bar magnet and magnetic field lines",
      "Magnetism and Gauss's law",
      "The earth's magnetism",
      "Magnetisation and magnetic intensity",
      "Magnetic properties of materials",
      "Diamagnetism, paramagnetism and ferromagnetism",
    ],
  },
  {
    name: "Electromagnetic Induction",
    topics: [
      "Magnetic flux",
      "Faraday's laws of induction",
      "Lenz's law and conservation of energy",
      "Motional EMF",
      "Energy consideration and eddy currents",
      "Self-inductance",
      "Mutual inductance",
      "AC generator",
    ],
  },
  {
    name: "Alternating Current",
    topics: [
      "AC voltage applied to a resistor",
      "Representation of AC by phasors",
      "AC applied to an inductor",
      "AC applied to a capacitor",
      "AC applied to a series LCR circuit",
      "Resonance",
      "Power in AC circuits; power factor",
      "LC oscillations",
      "Transformers",
    ],
  },
  {
    name: "Electromagnetic Waves",
    topics: [
      "Displacement current",
      "Maxwell's equations (qualitative)",
      "Nature and properties of electromagnetic waves",
      "Energy and momentum of EM waves",
      "Electromagnetic spectrum",
    ],
  },
  {
    name: "Ray Optics and Optical Instruments",
    topics: [
      "Reflection of light by spherical mirrors",
      "Refraction and total internal reflection",
      "Refraction at spherical surfaces and by lenses",
      "Lens maker's formula and lens combinations",
      "Refraction through a prism",
      "Dispersion by a prism",
      "The human eye and defects of vision",
      "Microscopes (simple and compound)",
      "Astronomical telescope",
    ],
  },
  {
    name: "Wave Optics",
    topics: [
      "Huygens' principle",
      "Refraction and reflection using wavefronts",
      "Coherent and incoherent sources",
      "Interference of light and Young's double-slit experiment",
      "Diffraction at a single slit",
      "Resolving power (qualitative)",
      "Polarisation and Malus' law",
      "Polarisation by scattering and reflection",
    ],
  },
  {
    name: "Dual Nature of Radiation and Matter",
    topics: [
      "Electron emission and work function",
      "Photoelectric effect and Hertz's observations",
      "Experimental study of photoelectric effect",
      "Einstein's photoelectric equation",
      "Particle nature of light: the photon",
      "Wave nature of matter; de Broglie relation",
      "Davisson-Germer experiment",
    ],
  },
  {
    name: "Atoms",
    topics: [
      "Alpha-particle scattering and Rutherford's model",
      "Atomic spectra",
      "Bohr model of the hydrogen atom",
      "The line spectra of hydrogen",
      "de Broglie's explanation of Bohr's postulates",
    ],
  },
  {
    name: "Nuclei",
    topics: [
      "Atomic masses and composition of the nucleus",
      "Size of the nucleus",
      "Mass-energy and nuclear binding energy",
      "Nuclear force",
      "Radioactivity (alpha, beta, gamma decay)",
      "Law of radioactive decay and half-life",
      "Nuclear fission and fusion",
    ],
  },
  {
    name: "Semiconductor Electronics: Materials, Devices and Simple Circuits",
    topics: [
      "Classification of metals, conductors and semiconductors",
      "Intrinsic and extrinsic semiconductors",
      "p-n junction and its formation",
      "Semiconductor diode and I-V characteristics",
      "Diode as a rectifier (half and full wave)",
      "Special purpose diodes (Zener, LED, photodiode, solar cell)",
      "Junction transistor (qualitative)",
      "Digital electronics and logic gates",
    ],
  },
];

// NCERT Class 12 Chemistry (rationalised syllabus)
const chemistry: ChapterSeed[] = [
  {
    name: "Solutions",
    topics: [
      "Types of solutions",
      "Expressing concentration of solutions",
      "Solubility of solids and gases in liquids",
      "Vapour pressure of liquid solutions and Raoult's law",
      "Ideal and non-ideal solutions",
      "Colligative properties: relative lowering of vapour pressure",
      "Elevation of boiling point",
      "Depression of freezing point",
      "Osmosis and osmotic pressure",
      "Determination of molar mass from colligative properties",
      "Abnormal molar mass and van't Hoff factor",
    ],
  },
  {
    name: "Electrochemistry",
    topics: [
      "Electrochemical cells",
      "Galvanic cells and electrode potential",
      "Standard electrode potential and EMF",
      "Nernst equation",
      "Equilibrium constant from Nernst equation",
      "Gibbs energy and cell potential",
      "Conductance of electrolytic solutions",
      "Molar conductivity and its variation with concentration",
      "Kohlrausch's law and applications",
      "Electrolysis and Faraday's laws",
      "Batteries (primary and secondary)",
      "Fuel cells and corrosion",
    ],
  },
  {
    name: "Chemical Kinetics",
    topics: [
      "Rate of a chemical reaction",
      "Factors influencing rate of reaction",
      "Rate law and rate constant",
      "Order and molecularity of a reaction",
      "Integrated rate equations (zero and first order)",
      "Half-life of a reaction",
      "Pseudo first order reactions",
      "Temperature dependence and Arrhenius equation",
      "Collision theory of chemical reactions",
    ],
  },
  {
    name: "The d- and f-Block Elements",
    topics: [
      "Position in the periodic table",
      "Electronic configurations of d-block elements",
      "General trends in the transition series",
      "Physical and chemical properties of transition metals",
      "Oxidation states and standard electrode potentials",
      "Formation of coloured ions and complexes",
      "Catalytic and magnetic properties",
      "Interstitial compounds and alloy formation",
      "Some important compounds (K2Cr2O7, KMnO4)",
      "The lanthanoids and lanthanoid contraction",
      "The actinoids",
    ],
  },
  {
    name: "Coordination Compounds",
    topics: [
      "Werner's theory of coordination compounds",
      "Definitions of important terms",
      "Nomenclature of coordination compounds",
      "Isomerism in coordination compounds",
      "Valence Bond Theory",
      "Crystal Field Theory",
      "Colour and magnetic properties",
      "Bonding in metal carbonyls",
      "Stability of coordination compounds",
      "Importance and applications of coordination compounds",
    ],
  },
  {
    name: "Haloalkanes and Haloarenes",
    topics: [
      "Classification and nomenclature",
      "Nature of the C-X bond",
      "Methods of preparation of haloalkanes",
      "Methods of preparation of haloarenes",
      "Physical properties",
      "Chemical reactions of haloalkanes (SN1 and SN2)",
      "Optical isomerism and chirality",
      "Chemical reactions of haloarenes",
      "Polyhalogen compounds and their uses",
    ],
  },
  {
    name: "Alcohols, Phenols and Ethers",
    topics: [
      "Classification and nomenclature",
      "Structures of functional groups",
      "Preparation of alcohols",
      "Preparation of phenols",
      "Physical properties of alcohols and phenols",
      "Chemical reactions of alcohols",
      "Chemical reactions of phenols",
      "Some commercially important alcohols",
      "Preparation of ethers",
      "Physical and chemical properties of ethers",
    ],
  },
  {
    name: "Aldehydes, Ketones and Carboxylic Acids",
    topics: [
      "Nomenclature and structure of the carbonyl group",
      "Preparation of aldehydes and ketones",
      "Physical properties of aldehydes and ketones",
      "Chemical reactions: nucleophilic addition",
      "Reactions due to alpha-hydrogen",
      "Oxidation and reduction reactions",
      "Uses of aldehydes and ketones",
      "Nomenclature and structure of carboxylic acids",
      "Preparation of carboxylic acids",
      "Physical and chemical properties of carboxylic acids",
    ],
  },
  {
    name: "Amines",
    topics: [
      "Structure and classification of amines",
      "Nomenclature of amines",
      "Preparation of amines",
      "Physical properties of amines",
      "Chemical reactions of amines",
      "Basic character of amines",
      "Diazonium salts: preparation and reactions",
      "Importance of diazonium salts in synthesis",
    ],
  },
  {
    name: "Biomolecules",
    topics: [
      "Carbohydrates: classification and monosaccharides",
      "Disaccharides and polysaccharides",
      "Importance of carbohydrates",
      "Proteins: amino acids and structure",
      "Structure of proteins and denaturation",
      "Enzymes",
      "Vitamins: classification and functions",
      "Nucleic acids: DNA and RNA",
      "Hormones (qualitative)",
    ],
  },
];

// NCERT Class 12 Biology (rationalised syllabus)
const biology: ChapterSeed[] = [
  {
    name: "Sexual Reproduction in Flowering Plants",
    topics: [
      "Flower structure",
      "Pre-fertilisation: structures and events",
      "Stamen, microsporangium and pollen grain",
      "The pistil, megasporangium and embryo sac",
      "Pollination and its types",
      "Outbreeding devices and pollen-pistil interaction",
      "Double fertilisation",
      "Post-fertilisation: structures and events",
      "Endosperm and embryo development",
      "Seed and fruit formation",
      "Apomixis and polyembryony",
    ],
  },
  {
    name: "Human Reproduction",
    topics: [
      "The male reproductive system",
      "The female reproductive system",
      "Gametogenesis (spermatogenesis and oogenesis)",
      "Menstrual cycle",
      "Fertilisation and implantation",
      "Pregnancy and embryonic development",
      "Parturition and lactation",
    ],
  },
  {
    name: "Reproductive Health",
    topics: [
      "Reproductive health: problems and strategies",
      "Population stabilisation and birth control",
      "Contraceptive methods",
      "Medical termination of pregnancy (MTP)",
      "Sexually transmitted infections (STIs)",
      "Infertility and assisted reproductive technologies",
    ],
  },
  {
    name: "Principles of Inheritance and Variation",
    topics: [
      "Mendel's laws of inheritance",
      "Inheritance of one gene (monohybrid cross)",
      "Inheritance of two genes (dihybrid cross)",
      "Incomplete dominance and co-dominance",
      "Multiple alleles and pleiotropy",
      "Chromosomal theory of inheritance",
      "Linkage and recombination",
      "Sex determination",
      "Mutation",
      "Genetic disorders (Mendelian and chromosomal)",
    ],
  },
  {
    name: "Molecular Basis of Inheritance",
    topics: [
      "The DNA and its structure",
      "The search for genetic material",
      "RNA world",
      "Replication of DNA",
      "Transcription",
      "Genetic code",
      "Translation",
      "Regulation of gene expression (lac operon)",
      "Human Genome Project",
      "DNA fingerprinting",
    ],
  },
  {
    name: "Evolution",
    topics: [
      "Origin of life",
      "Evolution of life forms and evidences",
      "Adaptive radiation",
      "Biological evolution",
      "Mechanism of evolution",
      "Hardy-Weinberg principle",
      "A brief account of evolution",
      "Origin and evolution of man",
    ],
  },
  {
    name: "Human Health and Disease",
    topics: [
      "Common diseases in humans",
      "Immunity (innate and acquired)",
      "The immune system in the body",
      "AIDS",
      "Cancer",
      "Drugs and alcohol abuse",
    ],
  },
  {
    name: "Microbes in Human Welfare",
    topics: [
      "Microbes in household products",
      "Microbes in industrial products",
      "Microbes in sewage treatment",
      "Microbes in production of biogas",
      "Microbes as biocontrol agents",
      "Microbes as biofertilisers",
    ],
  },
  {
    name: "Biotechnology: Principles and Processes",
    topics: [
      "Principles of biotechnology",
      "Tools of recombinant DNA technology",
      "Restriction enzymes and cloning vectors",
      "Competent host for transformation",
      "Processes of recombinant DNA technology",
      "Isolation of the genetic material",
      "Amplification of gene of interest (PCR)",
      "Bioreactors and downstream processing",
    ],
  },
  {
    name: "Biotechnology and its Applications",
    topics: [
      "Biotechnological applications in agriculture",
      "Bt crops and pest-resistant plants",
      "Biotechnological applications in medicine",
      "Genetically engineered insulin",
      "Gene therapy",
      "Molecular diagnosis",
      "Transgenic animals",
      "Ethical issues and biopiracy",
    ],
  },
  {
    name: "Organisms and Populations",
    topics: [
      "Organism and its environment",
      "Major abiotic factors and responses",
      "Adaptations",
      "Populations and population attributes",
      "Population growth models",
      "Life history variation",
      "Population interactions",
    ],
  },
  {
    name: "Ecosystem",
    topics: [
      "Ecosystem: structure and function",
      "Productivity",
      "Decomposition",
      "Energy flow",
      "Ecological pyramids",
      "Ecological succession",
      "Nutrient cycling (carbon and phosphorus)",
      "Ecosystem services",
    ],
  },
  {
    name: "Biodiversity and Conservation",
    topics: [
      "Biodiversity and its levels",
      "Patterns of biodiversity",
      "Importance of species diversity",
      "Loss of biodiversity",
      "Causes of biodiversity loss",
      "Biodiversity conservation (in-situ and ex-situ)",
      "Hotspots and protected areas",
    ],
  },
];

const subjects = [
  { name: "Physics", short: "P", color: "#5aa9ff", chapters: physics },
  { name: "Chemistry", short: "C", color: "#5fd0a3", chapters: chemistry },
  { name: "Biology", short: "B", color: "#ff8fb1", chapters: biology },
];

async function main() {
  const studentCount = await prisma.student.count();
  if (studentCount === 0) {
    await prisma.student.create({
      data: { name: "Bro", className: "12", board: "CBSE" },
    });
  }

  let totalTopics = 0;

  for (const s of subjects) {
    const subject = await prisma.subject.upsert({
      where: { name: s.name },
      update: { color: s.color, short: s.short },
      create: { name: s.name, short: s.short, color: s.color },
    });

    for (let i = 0; i < s.chapters.length; i++) {
      const ch = s.chapters[i];
      const existing = await prisma.chapter.findFirst({
        where: { name: ch.name, subjectId: subject.id },
      });
      const chapter = existing
        ? await prisma.chapter.update({
            where: { id: existing.id },
            data: { order: i },
          })
        : await prisma.chapter.create({
            data: { name: ch.name, subjectId: subject.id, order: i },
          });

      // Reconcile topics: keep existing matches, add missing, drop stale.
      await prisma.topic.deleteMany({
        where: {
          chapterId: chapter.id,
          name: { notIn: ch.topics },
        },
      });
      for (const t of ch.topics) {
        const exists = await prisma.topic.findFirst({
          where: { name: t, chapterId: chapter.id },
        });
        if (!exists) {
          await prisma.topic.create({
            data: { name: t, chapterId: chapter.id },
          });
        }
      }
      totalTopics += ch.topics.length;
    }
  }

  console.log(
    `Seed complete. Synced ${subjects.length} subjects, ${subjects.reduce(
      (n, s) => n + s.chapters.length,
      0
    )} chapters, ${totalTopics} topics.`
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
