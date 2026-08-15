// Curated library of proteins for the Protein Library page.
// Sequences are canonical UniProt reference sequences (or well-known
// N-terminal fragments for very large proteins) — the SonifiedPlayer caps
// playback at ~200 residues, so fragments are fine for auditory exploration.

export type ProteinCategory =
  | "Oxygen Transport"
  | "Hormones"
  | "Immune System"
  | "Enzymes"
  | "Muscle Proteins"
  | "Structural Proteins"
  | "DNA Replication & Repair"
  | "Viral Proteins"
  | "Cancer-Related Proteins"
  | "Genetic Disease Proteins"
  | "Plant Proteins";

export type LibraryProtein = {
  slug: string;
  name: string;
  category: ProteinCategory;
  emoji: string;
  short: string;         // one-line card description
  function: string;      // scientific function
  role: string;          // biological role
  description: string;   // longer educational blurb
  sequence: string;      // amino acid sequence (single-letter)
  pdbId?: string;
  chain?: string;
};

export const CATEGORY_META: {
  key: ProteinCategory;
  label: string;
  emoji: string;
  blurb: string;
}[] = [
  { key: "Oxygen Transport",         label: "Oxygen Transport",         emoji: "🩸", blurb: "Proteins that carry O₂ through blood and muscle." },
  { key: "Hormones",                 label: "Hormones",                 emoji: "💉", blurb: "Chemical messengers that regulate the body." },
  { key: "Immune System",            label: "Immune System",            emoji: "🛡️", blurb: "Defenders that recognise and fight pathogens." },
  { key: "Enzymes",                  label: "Enzymes",                  emoji: "⚡", blurb: "Catalysts that speed up biochemistry." },
  { key: "Muscle Proteins",          label: "Muscle Proteins",          emoji: "💪", blurb: "The machinery of movement and contraction." },
  { key: "Structural Proteins",      label: "Structural Proteins",      emoji: "🦴", blurb: "The scaffolding of tissues and cells." },
  { key: "DNA Replication & Repair", label: "DNA Replication & Repair", emoji: "🧬", blurb: "Copy and fix the genome." },
  { key: "Viral Proteins",           label: "Viral Proteins",           emoji: "🦠", blurb: "How viruses invade and hijack cells." },
  { key: "Cancer-Related Proteins",  label: "Cancer-Related Proteins",  emoji: "🎗️", blurb: "Genes and proteins that go wrong in cancer." },
  { key: "Genetic Disease Proteins", label: "Genetic Disease Proteins", emoji: "🧬", blurb: "Proteins whose mutations cause inherited disease." },
  { key: "Plant Proteins",           label: "Plant Proteins",           emoji: "🌱", blurb: "The molecular basis of photosynthesis." },
];

export const PROTEIN_LIBRARY: LibraryProtein[] = [
  // 🩸 Oxygen Transport
  {
    slug: "hemoglobin-alpha",
    name: "Hemoglobin Alpha",
    category: "Oxygen Transport",
    emoji: "🩸",
    short: "One of the two subunits of adult hemoglobin.",
    function: "Binds oxygen at the iron atom of its heme group and releases it in tissues that need it.",
    role: "Two α-chains pair with two β-chains in red blood cells to form the O₂-carrying tetramer.",
    description:
      "Hemoglobin alpha is the alpha-globin subunit of adult hemoglobin (HbA). Its cooperative oxygen binding is a textbook example of how quaternary protein structure creates emergent behavior — the whole tetramer switches between a low- and high-affinity state.",
    sequence:
      "VLSPADKTNVKAAWGKVGAHAGEYGAEALERMFLSFPTTKTYFPHFDLSHGSAQVKGHGKKVADALTNAVAHVDDMPNALSALSDLHAHKLRVDPVNFKLLSHCLLVTLAAHLPAEFTPAVHASLDKFLASVSTVLTSKYR",
    pdbId: "1HHO",
    chain: "A",
  },
  {
    slug: "hemoglobin-beta",
    name: "Hemoglobin Beta",
    category: "Oxygen Transport",
    emoji: "🩸",
    short: "Adult hemoglobin's beta subunit — mutated in sickle cell disease.",
    function: "Binds O₂ cooperatively with the alpha chains in the hemoglobin tetramer.",
    role: "A single point mutation (Glu6→Val) causes sickle-cell anemia by making beta chains stick together.",
    description:
      "Hemoglobin beta is the classic example in genetics classes: one letter change in the DNA rewires a whole protein and reshapes red blood cells into crescents that clog capillaries.",
    sequence:
      "VHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH",
    pdbId: "1HHO",
    chain: "B",
  },
  {
    slug: "fetal-hemoglobin",
    name: "Fetal Hemoglobin (γ)",
    category: "Oxygen Transport",
    emoji: "🩸",
    short: "The high-affinity hemoglobin used before birth.",
    function: "Pulls oxygen from the mother's hemoglobin across the placenta.",
    role: "HbF (α₂γ₂) dominates in the fetus and is gradually replaced by adult HbA after birth.",
    description:
      "Because gamma binds O₂ more tightly than beta, fetal blood can grab oxygen from maternal blood. Re-activating this gene in adults is being explored as a therapy for sickle cell disease.",
    sequence:
      "GHFTEEDKATITSLWGKVNVEDAGGETLGRLLVVYPWTQRFFDSFGNLSSASAIMGNPKVKAHGKKVLTSLGDAIKHLDDLKGTFAQLSELHCDKLHVDPENFKLLGNVLVTVLAIHFGKEFTPEVQASWQKMVTGVASALSSRYH",
    pdbId: "1FDH",
    chain: "G",
  },
  {
    slug: "myoglobin",
    name: "Myoglobin",
    category: "Oxygen Transport",
    emoji: "🩸",
    short: "Muscle's oxygen storage protein.",
    function: "Stores oxygen inside muscle cells and releases it during exercise.",
    role: "Gives red meat its color and lets marine mammals hold their breath for a long time.",
    description:
      "Myoglobin was the first protein whose 3D structure was solved (Kendrew, 1958). It's a single globin chain with a heme group and a beautifully compact fold.",
    sequence:
      "GLSDGEWQLVLNVWGKVEADIPGHGQEVLIRLFKGHPETLEKFDKFKHLKSEDEMKASEDLKKHGATVLTALGGILKKKGHHEAEIKPLAQSHATKHKIPVKYLEFISECIIQVLQSKHPGDFGADAQGAMNKALELFRKDMASNYKELGFQG",
    pdbId: "1MBO",
    chain: "A",
  },

  // 💉 Hormones
  {
    slug: "insulin",
    name: "Insulin",
    category: "Hormones",
    emoji: "💉",
    short: "The hormone that lets cells take up sugar.",
    function: "Signals cells (especially muscle and fat) to import glucose from the blood.",
    role: "Loss or resistance to insulin causes type 1 and type 2 diabetes.",
    description:
      "Insulin is made of two short chains (A and B) linked by disulfide bonds. It was the first protein to be sequenced (Sanger, 1955) and the first to be produced as recombinant medicine.",
    sequence: "GIVEQCCTSICSLYQLENYCNFVNQHLCGSHLVEALYLVCGERGFFYTPKT",
    pdbId: "4INS",
    chain: "A",
  },
  {
    slug: "glucagon",
    name: "Glucagon",
    category: "Hormones",
    emoji: "💉",
    short: "Insulin's opposite — releases sugar into the blood.",
    function: "Tells the liver to break down glycogen and raise blood glucose.",
    role: "Acts alongside insulin to keep blood sugar in a narrow range.",
    description:
      "A tiny 29-amino-acid peptide. Emergency glucagon injections rescue people with severe low blood sugar (hypoglycemia).",
    sequence: "HSQGTFTSDYSKYLDSRRAQDFVQWLMNT",
    pdbId: "1GCN",
    chain: "A",
  },
  {
    slug: "growth-hormone",
    name: "Growth Hormone",
    category: "Hormones",
    emoji: "💉",
    short: "Drives childhood growth and adult metabolism.",
    function: "Stimulates cell growth, bone lengthening, and protein synthesis.",
    role: "Released by the pituitary gland; too much causes gigantism, too little causes dwarfism.",
    description:
      "Human growth hormone (hGH) is a four-helix bundle. Recombinant hGH is used medically to treat growth disorders.",
    sequence:
      "FPTIPLSRLFDNAMLRAHRLHQLAFDTYQEFEEAYIPKEQKYSFLQNPQTSLCFSESIPTPSNREETQQKSNLELLRISLLLIQSWLEPVQFLRSVFANSLVYGASDSNVYDLLKDLEEGIQTLMGRLEDGSPRTGQIFKQTYSKFDTNSHNDDALLKNYGLLYCFRKDMDKVETFLRIVQCRSVEGSCGF",
    pdbId: "1HGU",
    chain: "A",
  },
  {
    slug: "oxytocin",
    name: "Oxytocin",
    category: "Hormones",
    emoji: "💉",
    short: "The 'social bonding' peptide — 9 amino acids long.",
    function: "Triggers uterine contractions during birth and milk ejection during breastfeeding.",
    role: "Also involved in trust, pair bonding and social recognition in the brain.",
    description:
      "One of the smallest signalling peptides — just nine residues folded by a single disulfide bridge. Nature packs a lot of biology into a tiny loop.",
    sequence: "CYIQNCPLG",
    pdbId: "1NPO",
    chain: "A",
  },
  {
    slug: "leptin",
    name: "Leptin",
    category: "Hormones",
    emoji: "💉",
    short: "The 'satiety' hormone from fat tissue.",
    function: "Tells the brain how much energy is stored as fat.",
    role: "Loss-of-function mutations cause severe early-onset obesity.",
    description:
      "Leptin was a huge discovery of the 1990s: fat isn't inert, it's an endocrine organ that talks back to the brain about long-term energy balance.",
    sequence:
      "VPIQKVQDDTKTLIKTIVTRINDISHTQSVSSKQKVTGLDFIPGLHPILTLSKMDQTLAVYQQILTSMPSRNVIQISNDLENLRDLLHVLAFSKSCHLPWASGLETLDSLGGVLEASGYSTEVVALSRLQGSLQDMLWQLDLSPGC",
    pdbId: "1AX8",
    chain: "A",
  },

  // 🛡️ Immune System
  {
    slug: "igg-antibody",
    name: "Antibody (IgG)",
    category: "Immune System",
    emoji: "🛡️",
    short: "The Y-shaped protein that recognises pathogens.",
    function: "Binds specific antigens with the tips of the Y and flags them for destruction.",
    role: "The most abundant antibody in blood and the workhorse of adaptive immunity.",
    description:
      "IgG is made of two heavy chains and two light chains held together by disulfide bonds. Vaccines work by training your body to make the right IgG in advance.",
    sequence:
      "ASTKGPSVFPLAPSSKSTSGGTAALGCLVKDYFPEPVTVSWNSGALTSGVHTFPAVLQSSGLYSLSSVVTVPSSSLGTQTYICNVNHKPSNTKVDKKVEPKSCDKTHTCPPCPAPELLGGPSVFLFPPKPKDTLMISRTPEV",
    pdbId: "1IGY",
    chain: "H",
  },
  {
    slug: "interferon-alpha",
    name: "Interferon Alpha",
    category: "Immune System",
    emoji: "🛡️",
    short: "An early-warning cytokine against viruses.",
    function: "Alerts nearby cells to switch on antiviral defences.",
    role: "Used therapeutically against hepatitis C and some cancers.",
    description:
      "Interferons literally 'interfere' with viral replication — cells that get the signal produce enzymes that chop up viral RNA.",
    sequence:
      "CDLPQTHSLGSRRTLMLLAQMRKISLFSCLKDRHDFGFPQEEFGNQFQKAETIPVLHEMIQQIFNLFSTKDSSAAWDETLLDKFYTELYQQLNDLEACVIQGVGVTETPLMKEDSILAVRKYFQRITLYLKEKKYSPCAWEVVRAEIMRSFSLSTNLQESLRSKE",
    pdbId: "1ITF",
    chain: "A",
  },
  {
    slug: "interleukin-2",
    name: "Interleukin-2",
    category: "Immune System",
    emoji: "🛡️",
    short: "Growth factor for T cells.",
    function: "Drives T-cell proliferation during an immune response.",
    role: "Used in cancer immunotherapy to boost anti-tumor T cells.",
    description:
      "A small four-helix bundle cytokine. Modified versions of IL-2 are an active area of cancer drug development.",
    sequence:
      "APTSSSTKKTQLQLEHLLLDLQMILNGINNYKNPKLTRMLTFKFYMPKKATELKHLQCLEEELKPLEEVLNLAQSKNFHLRPRDLISNINVIVLELKGSETTFMCEYADETATIVEFLNRWITFCQSIISTLT",
    pdbId: "1M47",
    chain: "A",
  },
  {
    slug: "complement-c3",
    name: "Complement C3",
    category: "Immune System",
    emoji: "🛡️",
    short: "The hub of the complement cascade.",
    function: "Splits into C3a and C3b to tag pathogens and recruit immune cells.",
    role: "Central node connecting all three complement activation pathways.",
    description:
      "C3 is one of the most abundant proteins in your blood plasma. It coats invaders like paint so phagocytes know what to eat.",
    sequence:
      "SPMYSIITPNILRLESEETMVLEAHDAQGDVPVTVTVHDFPGKKLVLSSEKTVLTPATNHMGNVTFTIPANREFKSEKGRNKFVTVQATFGTQVVEKVVLVSLQSGYLFIQTDKTIYTPGSTVLYRIFTVNHKLLPVGRTVMVNIENPEGIPVKQDSLSSQNQLGVLPLSWDIP",
    pdbId: "2A73",
    chain: "A",
  },
  {
    slug: "defensin",
    name: "Defensin (HNP-1)",
    category: "Immune System",
    emoji: "🛡️",
    short: "A tiny antimicrobial peptide.",
    function: "Punches holes in bacterial membranes to kill them.",
    role: "Part of the innate immune system, stored in neutrophils.",
    description:
      "Only 30 residues long, but its three disulfide bonds lock it into a rigid, membrane-busting shape.",
    sequence: "ACYCRIPACIAGERRYGTCIYQGRLWAFCC",
    pdbId: "1DFN",
    chain: "A",
  },

  // ⚡ Enzymes
  {
    slug: "catalase",
    name: "Catalase",
    category: "Enzymes",
    emoji: "⚡",
    short: "Detoxifies hydrogen peroxide.",
    function: "Converts H₂O₂ into harmless water and oxygen at a staggering rate.",
    role: "Protects cells from oxidative damage; especially abundant in the liver.",
    description:
      "One of the fastest enzymes known: a single molecule can process millions of H₂O₂ molecules per second. That's why cut potatoes fizz with hydrogen peroxide.",
    sequence:
      "ADSRDPASDQMQHWKEQRAAQKADVLTTGAGNPVGDKLNVITVGPRGPLLVQDVVFTDEMAHFDRERIPERVVHAKGAGAFGYFEVTHDITKYSKAKV",
    pdbId: "1DGB",
    chain: "A",
  },
  {
    slug: "lysozyme",
    name: "Lysozyme",
    category: "Enzymes",
    emoji: "⚡",
    short: "Bacteria-busting enzyme in tears and egg whites.",
    function: "Cuts the sugar polymers in bacterial cell walls.",
    role: "Part of innate defence at mucosal surfaces.",
    description:
      "Discovered by Alexander Fleming (of penicillin fame) after some snot dripped onto a bacterial plate. It was the first enzyme whose structure was solved.",
    sequence:
      "KVFERCELARTLKRLGMDGYRGISLANWMCLAKWESGYNTRATNYNAGDRSTDYGIFQINSRYWCNDGKTPGAVNACHLSCSALLQDNIADAVACAKRVVRDPQGIRAWVAWRNRCQNRDVRQYVQGCGV",
    pdbId: "2LYZ",
    chain: "A",
  },
  {
    slug: "amylase",
    name: "Amylase",
    category: "Enzymes",
    emoji: "⚡",
    short: "Starts breaking down starch — in your mouth.",
    function: "Cleaves starch into shorter sugars.",
    role: "Secreted by salivary glands and the pancreas.",
    description:
      "This is why bread starts to taste sweet if you chew it long enough — amylase is already carving up the starch.",
    sequence:
      "YKQADVIYFLLTDRFARTDGSTTATCNTADQKYCGGTWQGIIDKLDYIQGMGFTAIWITPVTAQLPQTTAYGDAYHGYWQQDIYSLNENYGTADDLKALS",
    pdbId: "1SMD",
    chain: "A",
  },
  {
    slug: "lactase",
    name: "Lactase",
    category: "Enzymes",
    emoji: "⚡",
    short: "Digests milk sugar (lactose).",
    function: "Splits lactose into glucose and galactose in the small intestine.",
    role: "Its persistence in adults is one of the fastest recent human evolutionary adaptations.",
    description:
      "Most mammals switch off lactase after weaning. In populations with dairy farming, mutations kept lactase active — that's why some people can drink milk as adults and others can't.",
    sequence:
      "ELSRDWHFDNKTFRTLDGDNKKDLLYRTIVLRSSSSGDDAERGVSFYQMLNAITKAVGDDLSPQQMSHFSAQTFGKAENYRVGAAIDLWNGKMSFLQKPQGT",
  },
  {
    slug: "carbonic-anhydrase",
    name: "Carbonic Anhydrase",
    category: "Enzymes",
    emoji: "⚡",
    short: "Interconverts CO₂ and bicarbonate.",
    function: "Catalyzes CO₂ + H₂O ↔ HCO₃⁻ + H⁺ — critical for breathing and pH balance.",
    role: "Key to CO₂ transport from tissues back to the lungs.",
    description:
      "Uses a zinc ion at its active site. Without it, your blood couldn't dump enough CO₂ fast enough to breathe.",
    sequence:
      "SHHWGYGKHNGPEHWHKDFPIAKGERQSPVDIDTHTAKYDPSLKPLSVSYDQATSLRILNNGHAFNVEFDDSQDKAVLKGGPLDGTYRLIQFHFHWGSLDG",
    pdbId: "1CA2",
    chain: "A",
  },

  // 💪 Muscle Proteins
  {
    slug: "actin",
    name: "Actin",
    category: "Muscle Proteins",
    emoji: "💪",
    short: "The 'track' half of the muscle motor.",
    function: "Polymerizes into filaments that myosin motors walk along.",
    role: "One of the most abundant proteins in every cell, not just muscle.",
    description:
      "Actin filaments also drive cell movement, cell division, and the shape of every cell. In muscle they're the thin filaments of sarcomeres.",
    sequence:
      "DDDIAALVVDNGSGMCKAGFAGDDAPRAVFPSIVGRPRHQGVMVGMGQKDSYVGDEAQSKRGILTLKYPIEHGIVTNWDDMEKIWHHTFYNELRVAPEEHPVLLTEAPLNPKANREKMTQIMFETFNTPAMYVAIQAVLSLYASGRTTGIV",
    pdbId: "1ATN",
    chain: "A",
  },
  {
    slug: "myosin",
    name: "Myosin",
    category: "Muscle Proteins",
    emoji: "💪",
    short: "The motor that walks along actin.",
    function: "Burns ATP to generate the force of muscle contraction.",
    role: "Thick filament of the sarcomere; also a general cargo motor in cells.",
    description:
      "Myosin heads swing like tiny oars, pulling on actin filaments. Multiply that by trillions of copies and you get a heartbeat.",
    sequence:
      "MSSDSEMAVFGAAAPYLRKSEKERLEAQTRPFDLKKDCFVPDDKQEFVKAKIVSREGGKVTAETEYGKTVTVKEDQVMQQNPPKFDKIEDMAMLTFLHEPAVLYNLKERYAAWMIYTYSGLFCVTVNPYKWLPVYNP",
    pdbId: "1B7T",
    chain: "A",
  },
  {
    slug: "troponin",
    name: "Troponin (C)",
    category: "Muscle Proteins",
    emoji: "💪",
    short: "The calcium switch of muscle contraction.",
    function: "Binds Ca²⁺ and unblocks actin so myosin can grab it.",
    role: "Elevated troponin in blood is the classic marker of a heart attack.",
    description:
      "When a nerve fires, calcium floods the muscle cell. Troponin C senses it, shifts tropomyosin off the actin track, and contraction begins.",
    sequence:
      "MDDIYKAAVEQLTEEQKNEFKAAFDIFVLGAEDGCISTKELGKVMRMLGQNPTPEELQEMIDEVDEDGSGTVDFDEFLVMMVRCMKDDSKGKSEEELSDLFRMFDKNADGYIDLDELKIMLQATGETITEDDIEELMKDGDKNNDGRIDYDEFLEFMKGVE",
    pdbId: "1YTZ",
    chain: "A",
  },
  {
    slug: "tropomyosin",
    name: "Tropomyosin",
    category: "Muscle Proteins",
    emoji: "💪",
    short: "A coiled-coil that gates access to actin.",
    function: "Lies along actin filaments and blocks myosin until troponin says go.",
    role: "Regulates every contraction cycle in striated muscle.",
    description:
      "A gorgeous example of a two-stranded α-helical coiled coil that stretches across seven actin subunits.",
    sequence:
      "MDAIKKKMQMLKLDKENALDRAEQAEADKKAAEDRSKQLEDELVSLQKKLKGTEDELDKYSEALKDAQEKLELAEKKATDAEADVASLNRRIQLVEEELDRAQERLATALQKLE",
    pdbId: "1C1G",
    chain: "A",
  },

  // 🦴 Structural Proteins
  {
    slug: "collagen",
    name: "Collagen",
    category: "Structural Proteins",
    emoji: "🦴",
    short: "The most abundant protein in your body.",
    function: "Forms the triple-helical fibres that give skin, bone, and tendon strength.",
    role: "About a third of all protein in the human body.",
    description:
      "Notice the Gly-X-Y repeats in the sequence? Glycine is the only residue small enough to sit at the center of the triple helix — that's why the pattern is so strict.",
    sequence:
      "QLSYGYDEKSTGGISVPGPMGPSGPRGLPGPPGAPGPQGFQGPPGEPGEPGASGPMGPRGPPGPPGKNGDDGEAGKPGRPGERGPPGPQGARGLPGTAGLPGMKGHRGFSGLDGAKGDAGPAGPKGE",
    pdbId: "1CAG",
    chain: "A",
  },
  {
    slug: "keratin",
    name: "Keratin",
    category: "Structural Proteins",
    emoji: "🦴",
    short: "The stuff of hair, nails, and skin.",
    function: "Forms tough intermediate filaments in epithelial cells.",
    role: "Waterproof, chemically resistant, mechanically strong.",
    description:
      "Different keratins build different tissues — soft keratins for skin, hard keratins for hair and nails, all from the same protein family.",
    sequence:
      "MSRQSSVSFRSGGSRSFSTASAITPSVSRTSFTSVSRSGGGGGGGFGRVSLAGACGVGGYGSRSLYNLGGSKRISISTSGGSFRNRFGAGAGGGYGFGGGAGSGFGFGGGAGGGFGLGGGAGFGGGFGGPGFPVCPPGGIQEVTVNQ",
    pdbId: "3TNU",
    chain: "A",
  },
  {
    slug: "elastin",
    name: "Elastin",
    category: "Structural Proteins",
    emoji: "🦴",
    short: "Lets tissues stretch and bounce back.",
    function: "Forms elastic fibres in skin, lungs, and arteries.",
    role: "Gradually degrades with age — one of the reasons skin loses its snap.",
    description:
      "Elastin is heavily cross-linked. Individual chains are disordered, but the network as a whole acts like a molecular rubber band.",
    sequence:
      "GGVPGAIPGGVPGGVFYPGAGLGALGGGALGPGGKPLKPVPGGLAGAGLGAGLGAFPAVTFPGALVPGGVADAAAAYKAAKAGAGLGGVPGVGGLGVSAGAVVPQPGAGVKPGKVPGVGLPGVYPGGVLPGARFPGVGVLPGVPTGAGVKPKAP",
    pdbId: "2LGD",
    chain: "A",
  },
  {
    slug: "laminin",
    name: "Laminin",
    category: "Structural Proteins",
    emoji: "🦴",
    short: "A cross-shaped protein of the basement membrane.",
    function: "Anchors cells to the extracellular matrix and guides tissue organisation.",
    role: "Critical during embryonic development and wound healing.",
    description:
      "Laminin looks like a plus sign — three long arms that latch onto other matrix proteins and one arm that talks to cells through integrin receptors.",
    sequence:
      "LEGCTGCPCLPGYEGADCGVGVSFGSAECRQCTCLPGYAGAKCEACGPGYYGDPTAGRCVPCNCNGHSDDCLPETGACIGCQHNTAGDHCERCKAGYYGDATLGKACRACPCPGYPGPRGKSPCEDGFRCTPCPKGYAGKY",
    pdbId: "1KLO",
    chain: "A",
  },

  // 🧬 DNA Replication & Repair
  {
    slug: "dna-polymerase",
    name: "DNA Polymerase",
    category: "DNA Replication & Repair",
    emoji: "🧬",
    short: "Copies DNA one letter at a time.",
    function: "Adds nucleotides to a growing DNA strand using a template.",
    role: "Central engine of DNA replication and PCR.",
    description:
      "DNA polymerases have a proofreading domain that snips out mistakes — one reason your genome is copied with astonishing accuracy.",
    sequence:
      "MISYDNYVTILDEETLKAWIAKLEKAPVFAFDTETDSLDNISANLVGLSFAIEPGVAAYIPVAHDYLDAPDQISRERALELLKPLLEDEKALKVGQNLKYDRGILANYGIELRGIAFDTMLES",
    pdbId: "1TAU",
    chain: "A",
  },
  {
    slug: "rna-polymerase",
    name: "RNA Polymerase",
    category: "DNA Replication & Repair",
    emoji: "🧬",
    short: "Transcribes DNA into RNA.",
    function: "Reads a DNA template and synthesises a matching RNA strand.",
    role: "First step of gene expression; the target of many antibiotics and toxins.",
    description:
      "Amanitin — the poison in the death cap mushroom — kills by binding RNA polymerase II and shutting down transcription.",
    sequence:
      "MHGGGPPSGDSACPLRTIKRVQFGVLSPDELKRMSVTEGGIKYPETTEGGRPKLGGLMDPRQGVIDRTGRCQTCAGNMTECPGHFGHIELAKPVFHVGFLVKTMKVLRCVCFFCSKLLVDSNNPKIKD",
    pdbId: "1I6H",
    chain: "A",
  },
  {
    slug: "dna-ligase",
    name: "DNA Ligase",
    category: "DNA Replication & Repair",
    emoji: "🧬",
    short: "Seals nicks in the DNA backbone.",
    function: "Joins two DNA fragments by forming a phosphodiester bond.",
    role: "Finishes lagging-strand replication and every DNA repair pathway.",
    description:
      "Molecular biology's favourite tool: DNA ligase is what stitches together DNA fragments during cloning.",
    sequence:
      "MQRSFLWNIFQKKEEEISYAENVKKQKQEDEKPGSSSAEEEPPPKAALKVKPDVCKICSGCLSVTPSDKKARARGQFGTKTSQTFKSAGKLGLTELIWQNAEEDIRRHFN",
    pdbId: "1X9N",
    chain: "A",
  },
  {
    slug: "helicase",
    name: "Helicase",
    category: "DNA Replication & Repair",
    emoji: "🧬",
    short: "Unwinds the DNA double helix.",
    function: "Uses ATP to pry the two DNA strands apart at the replication fork.",
    role: "Without helicase, polymerases would have nothing to copy.",
    description:
      "Some helicases are so processive they'll unwind thousands of base pairs before letting go.",
    sequence:
      "MAEQAEEVLIAVDIETTGLDPDNCEIISFGAILVDRETLECIVGEKNVIEVKPEHNRSAAKVHGISDEALKKALPFQEKVKAFVLFLREFEKPVVGYYVDFDLKMLE",
    pdbId: "1PJR",
    chain: "A",
  },
  {
    slug: "topoisomerase",
    name: "Topoisomerase",
    category: "DNA Replication & Repair",
    emoji: "🧬",
    short: "Relieves DNA supercoiling.",
    function: "Cuts DNA, lets it swivel, then rejoins it — releasing torsional stress.",
    role: "Target of several chemotherapy drugs (e.g., etoposide, doxorubicin).",
    description:
      "As helicases open the double helix, downstream DNA gets over-twisted. Topoisomerases are the pressure-release valves that keep replication going.",
    sequence:
      "MSGDHLHNDSQIEADFRLNDSHKHKDKHKDREHRHKEHKKEKDREKSKHSNSEHKDSEKKHKEKEKTKHKDGSSEKHKDKHKDRDKEKRKEEKVRASGDAKIKKEKENGFSSPPQIKDEPEDDGYFV",
    pdbId: "1A36",
    chain: "A",
  },

  // 🦠 Viral Proteins
  {
    slug: "spike",
    name: "SARS-CoV-2 Spike",
    category: "Viral Proteins",
    emoji: "🦠",
    short: "The 'key' the coronavirus uses to enter cells.",
    function: "Binds the human ACE2 receptor and fuses viral and human membranes.",
    role: "The target of every COVID-19 vaccine.",
    description:
      "The mRNA vaccines encode this exact spike protein so your immune system can prepare antibodies before ever meeting the real virus.",
    sequence:
      "MFVFLVLLPLVSSQCVNLTTRTQLPPAYTNSFTRGVYYPDKVFRSSVLHSTQDLFLPFFSNVTWFHAIHVSGTNGTKRFDNPVLPFNDGVYFASTEKSNIIRGWIFGTTLDSKTQSLLIVNNATNVVIKVCEFQFCNDPFLGVYYHKNNKSWMESEFRVYSSAN",
    pdbId: "6VXX",
    chain: "A",
  },
  {
    slug: "influenza-ha",
    name: "Influenza Hemagglutinin",
    category: "Viral Proteins",
    emoji: "🦠",
    short: "The flu virus's cell-entry protein.",
    function: "Binds sialic-acid receptors on airway cells and drives membrane fusion.",
    role: "The 'H' in H1N1 — its variants define flu strains.",
    description:
      "Because HA mutates so quickly, we need a new flu shot every year — the vaccine is a moving target.",
    sequence:
      "MKAILVVLLYTFATANADTLCIGYHANNSTDTVDTVLEKNVTVTHSVNLLEDKHNGKLCKLRGVAPLHLGKCNIAGWILGNPECESLSTASSWSYIVETSSSDNGTCYPGDFIDYEELREQLSSVSSFERFEIFPKTSSWPNHDS",
    pdbId: "1RUZ",
    chain: "A",
  },
  {
    slug: "hiv-gp120",
    name: "HIV gp120",
    category: "Viral Proteins",
    emoji: "🦠",
    short: "How HIV grabs onto immune cells.",
    function: "Binds CD4 and a coreceptor to let HIV fuse with T cells.",
    role: "A moving-target vaccine problem because gp120 is heavily glycosylated and highly variable.",
    description:
      "gp120 is coated in sugars that hide it from antibodies — one reason an HIV vaccine has been so hard to design.",
    sequence:
      "MRVMGIQRNCQHLWRWGTMILGMIIICSAAENLWVTVYYGVPVWKEATTTLFCASDAKAYDTEVHNVWATHACVPTDPNPQEIVLENVTENFNMWKNNMVEQMHEDIISLWDQSLKPCVKLTPLC",
    pdbId: "1GC1",
    chain: "G",
  },

  // 🎗️ Cancer-Related Proteins
  {
    slug: "p53",
    name: "p53",
    category: "Cancer-Related Proteins",
    emoji: "🎗️",
    short: "The 'guardian of the genome'.",
    function: "Detects DNA damage and either pauses the cell cycle or triggers cell death.",
    role: "Mutated in more than half of all human cancers.",
    description:
      "When p53 works, damaged cells get repaired or destroyed. When p53 breaks, damaged cells keep dividing — one of the most common first steps toward cancer.",
    sequence:
      "MEEPQSDPSVEPPLSQETFSDLWKLLPENNVLSPLPSQAMDDLMLSPDDIEQWFTEDPGPDEAPRMPEAAPPVAPAPAAPTPAAPAPAPSWPLSSSVPSQKTYQGSYGFRLGFLHSGTAKSVTCTYSPALNKMFCQLAKTCPVQ",
    pdbId: "1TUP",
    chain: "A",
  },
  {
    slug: "brca1",
    name: "BRCA1",
    category: "Cancer-Related Proteins",
    emoji: "🎗️",
    short: "Repairs double-strand DNA breaks.",
    function: "Part of the homologous-recombination DNA repair machinery.",
    role: "Inherited mutations sharply raise the risk of breast and ovarian cancer.",
    description:
      "Angelina Jolie's public disclosure of a BRCA1 mutation made this one of the most famous genes in the world.",
    sequence:
      "MDLSALRVEEVQNVINAMQKILECPICLELIKEPVSTKCDHIFCKFCMLKLLNQKKGPSQCPLCKNDITKRSLQESTRFSQLVEELLKIICAFQLDTGLEYANSYNFAKKENNSPEHLKDEVSIIQSMGYRNRAKR",
    pdbId: "1JM7",
    chain: "A",
  },
  {
    slug: "brca2",
    name: "BRCA2",
    category: "Cancer-Related Proteins",
    emoji: "🎗️",
    short: "Partners with RAD51 to fix DNA breaks.",
    function: "Loads the RAD51 recombinase onto damaged DNA for repair.",
    role: "Mutations increase risk of breast, ovarian, pancreatic, and prostate cancers.",
    description:
      "BRCA2 is huge (over 3,400 residues). Its central region hosts multiple 'BRC' repeats that grab RAD51.",
    sequence:
      "MPIGSKERPTFFEIFKTRCNKADLGPISLNWFEELSSEAPPYNSEPAEESEHKNNNYEPNLFKTPQRKPSYNQLASTPIIFKEQGLTLPLYQSPVKELDKFKLDLGRNVPNSRHKSLRTVKTKMDQ",
    pdbId: "1MJE",
    chain: "A",
  },
  {
    slug: "egfr",
    name: "EGFR",
    category: "Cancer-Related Proteins",
    emoji: "🎗️",
    short: "A growth-signal receptor often hyperactive in cancer.",
    function: "Tyrosine-kinase receptor that tells cells to grow when it binds EGF.",
    role: "Target of drugs like gefitinib and cetuximab.",
    description:
      "Some lung cancers are driven by activating EGFR mutations — and respond dramatically to small-molecule EGFR inhibitors.",
    sequence:
      "LEEKKVCQGTSNKLTQLGTFEDHFLSLQRMFNNCEVVLGNLEITYVQRNYDLSFLKTIQEVAGYVLIALNTVERIPLENLQIIRGNMYYENSYALAVLSNYDANKTGLKELPMRNLQEILHGAVRFSNNPALCNVE",
    pdbId: "1M17",
    chain: "A",
  },
  {
    slug: "kras",
    name: "KRAS",
    category: "Cancer-Related Proteins",
    emoji: "🎗️",
    short: "A tiny GTPase switch — and a huge cancer driver.",
    function: "Toggles between GDP-off and GTP-on to relay growth signals.",
    role: "Mutated KRAS is stuck 'on' and drives ~25% of all human cancers.",
    description:
      "KRAS was called 'undruggable' for decades. The first KRAS-G12C inhibitor was approved in 2021 — a milestone in oncology.",
    sequence:
      "MTEYKLVVVGAGGVGKSALTIQLIQNHFVDEYDPTIEDSYRKQVVIDGETCLLDILDTAGQEEYSAMRDQYMRTGEGFLCVFAINNTKSFEDIHHYREQIKRVKDSEDVPMVLVGNKCDLPSRTVDTKQAQDLARSYGIPFIETSAKTRQGVDDAFYTLVREIRKHKEKMSKDGKKKKKKSKTKCVIM",
    pdbId: "4OBE",
    chain: "A",
  },

  // 🧬 Genetic Disease Proteins
  {
    slug: "cftr",
    name: "CFTR",
    category: "Genetic Disease Proteins",
    emoji: "🧬",
    short: "Broken in cystic fibrosis.",
    function: "A chloride channel in the membranes of epithelial cells.",
    role: "Loss of function causes thick mucus in lungs and pancreas — cystic fibrosis.",
    description:
      "The most common CF mutation — ΔF508 — deletes one amino acid, and the protein gets destroyed by the cell's quality-control system before it reaches the membrane.",
    sequence:
      "MQRSPLEKASVVSKLFFSWTRPILRKGYRQRLELSDIYQIPSVDSADNLSEKLEREWDRELASKKNPKLINALRRCFFWRFMFYGIFLYLGEVTKAVQPLLLGRIIASYDPDNKEERSIAIYLGIGL",
    pdbId: "5UAK",
    chain: "A",
  },
  {
    slug: "dystrophin",
    name: "Dystrophin",
    category: "Genetic Disease Proteins",
    emoji: "🧬",
    short: "Missing in Duchenne muscular dystrophy.",
    function: "Links the muscle cell's cytoskeleton to the extracellular matrix.",
    role: "Without dystrophin, muscle cells tear themselves apart during contraction.",
    description:
      "Dystrophin is encoded by one of the largest genes in the human genome — which is part of why mutations are so common.",
    sequence:
      "MLWWEEVEDCYEREDVQKKTFTKWVNAQFSKFGKQHIENLFSDLQDGRRLLDLLEGLTGQKLPKEKGSTRVHALNNVNKALRVLQNNNVDLVNIGSTDIVDGNHKLTLGLIWNIILHWQVKNVMKNIMAGLQQTNSEKILLSWVR",
    pdbId: "1EG3",
    chain: "A",
  },
  {
    slug: "huntingtin",
    name: "Huntingtin",
    category: "Genetic Disease Proteins",
    emoji: "🧬",
    short: "Expanded CAG repeats cause Huntington's disease.",
    function: "Normal roles in neuron transport and development.",
    role: "When the polyglutamine tract gets too long, the protein aggregates and kills neurons.",
    description:
      "You can literally see the disease in the sequence — the run of 'Q' letters near the start. Longer runs mean earlier disease onset.",
    sequence:
      "MATLEKLMKAFESLKSFQQQQQQQQQQQQQQQQQQQQQPPPPPPPPPPPQLPQPPPQAQPLLPQPQPPPPPPPPPPGPAVAEEPLHRPKKELSATKKDRVNHCLTICENIVAQSVRNSPEFQKLLGIAMELFLLCSDDAESDVRMV",
    pdbId: "6EZ8",
    chain: "A",
  },

  // 🌱 Plant Proteins
  {
    slug: "rubisco",
    name: "RuBisCO",
    category: "Plant Proteins",
    emoji: "🌱",
    short: "The most abundant protein on Earth.",
    function: "Fixes atmospheric CO₂ into sugar during photosynthesis.",
    role: "Every carbon atom in your body was once grabbed by a RuBisCO.",
    description:
      "RuBisCO is surprisingly slow and error-prone — plants compensate by making enormous amounts of it.",
    sequence:
      "MSPQTETKASVGFKAGVKDYKLTYYTPDYETKDTDILAAFRVTPQPGVPPEEAGAAVAAESSTGTWTTVWTDGLTSLDRYKGRCYHIEPVPGEDNQYIAYVAYPLDLFEEGSVTNMFTSIVGNVFGFKALRALRLED",
    pdbId: "1RCX",
    chain: "L",
  },
  {
    slug: "photosystem-ii-d1",
    name: "Photosystem II (D1)",
    category: "Plant Proteins",
    emoji: "🌱",
    short: "Splits water to make oxygen.",
    function: "The core reaction-center protein of PSII, where photons rip electrons off water.",
    role: "Every O₂ molecule you breathe came from an enzyme like this one.",
    description:
      "D1 is one of the most damaged proteins in a plant — sunlight destroys it constantly and it's replaced every few minutes.",
    sequence:
      "MTAILERRESESLWGRFCNWITSTENRLYIGWFGVLMIPTLLTATSVFIIAFIAAPPVDIDGIREPVSGSLLYGNNIISGAIIPTSAAIGLHFYPIWEAASVDEWLYNGGPYELIVLHFLLGVACYMGREWELS",
    pdbId: "3WU2",
    chain: "A",
  },
  {
    slug: "lhcb1",
    name: "Chlorophyll Binding Protein (LHCB1)",
    category: "Plant Proteins",
    emoji: "🌱",
    short: "The antenna that funnels sunlight to photosynthesis.",
    function: "Holds chlorophyll and carotenoid pigments and channels captured light energy to Photosystem II.",
    role: "Makes leaves green and lets plants exploit low light.",
    description:
      "Each LHCB monomer binds a dozen or so chlorophyll molecules like a tiny solar panel.",
    sequence:
      "RKSATTKKVASSGSPWYGPDRVKYLGPFSGESPSYLTGEFPGDYGWDTAGLSADPETFAKNRELEVIHSRWAMLGALGCVFPELLARNGVKFGEAVWFKAGSQIFSEGGLDYLGNPSLVHAQSILAIWATQVILMGA",
    pdbId: "2BHW",
    chain: "A",
  },
];

export function getProteinBySlug(slug: string): LibraryProtein | undefined {
  return PROTEIN_LIBRARY.find((p) => p.slug === slug);
}
