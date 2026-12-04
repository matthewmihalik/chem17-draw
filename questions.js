// Chem 17 Exam 3 question bank — Modules 8–10 (L23–L31)
// Each question: id, lecture, topic, type, prompt, hint, key (shown on reveal), rubric (sent to grader, never shown).
// type: "product" | "mechanism" | "synthesis" | "concept"

window.QUESTIONS = [
  // ───────────── L23: Addition to alkenes I ─────────────
  {
    id: "L23-01", lecture: 23, topic: "Alkene addition I", type: "product",
    answer: [["CC(C)(Br)CC", "2-bromo-2-methylbutane"]],
    scheme: {"left": ["CC(C)=CC"], "over": "HBr", "under": "(no peroxides)", "right": "?"},
    prompt: "Draw the major product when 2-methyl-2-butene is treated with HBr (no peroxides).",
    hint: "Markovnikov: H adds to the carbon that gives the more stable carbocation.",
    key: "2-bromo-2-methylbutane (Br on the tertiary carbon). Protonation gives the tertiary carbocation, which bromide then attacks.",
    rubric: "Correct product: 2-bromo-2-methylbutane — a 5-carbon chain with Br and CH3 both on C2 (tertiary carbon). Full credit for a correct skeletal structure. Deduct for Br on the secondary carbon (anti-Markovnikov, 2-bromo-3-methylbutane), wrong carbon count, or a carbocation drawn as the final product."
  },
  {
    id: "L23-02", lecture: 23, topic: "Alkene addition I", type: "mechanism",
    answer: [["CC1([OH2+])CCCCC1", "oxonium ion"], ["CC1(O)CCCCC1", "1-methylcyclohexanol"]],
    scheme: {"left": ["CC1=CCCCC1"], "over": "H2O", "under": "cat. H2SO4", "right": "?", "ask": "mechanism + product"},
    prompt: "Draw the complete curved-arrow mechanism for the acid-catalyzed hydration of 1-methylcyclohexene (H2O, catalytic H2SO4), including all intermediates and the final product.",
    hint: "Three steps: protonate the alkene, water attacks the carbocation, deprotonate the oxonium ion.",
    key: "Step 1: alkene π bond attacks H3O+ (or H2SO4), forming the tertiary carbocation at the methyl-bearing carbon. Step 2: water lone pair attacks the carbocation to give an oxonium ion (ROH2+). Step 3: another water deprotonates the oxonium ion, regenerating H3O+. Product: 1-methylcyclohexanol.",
    rubric: "Check: (1) first arrow from the C=C π bond to the proton of H3O+/H2SO4, forming the TERTIARY carbocation on the methyl-bearing carbon (not the secondary one); (2) arrow from water oxygen lone pair to the cation forming an oxonium ion with a positive charge on O; (3) a second water removes a proton from the oxonium — arrow from the O–H bond to the base, or from base lone pair to H; (4) final product 1-methylcyclohexanol with a neutral OH. Deduct for arrows drawn backwards, missing charges, secondary carbocation, hydroxide as the nucleophile (wrong under acidic conditions), or skipping the oxonium/deprotonation step."
  },
  {
    id: "L23-03", lecture: 23, topic: "Alkene addition I", type: "product",
    answer: [["CC(C)C(C)(C)Cl", "major product"]],
    scheme: {"left": ["C=CC(C)(C)C"], "over": "HCl", "right": "?"},
    prompt: "Draw the major product of 3,3-dimethyl-1-butene + HCl. Show the key intermediate(s) that lead to it.",
    hint: "The initial secondary carbocation is next to a quaternary carbon. What shift makes it tertiary?",
    key: "Protonation gives a secondary carbocation at C2, adjacent to the quaternary C3. A 1,2-methyl shift gives the tertiary carbocation at C3; chloride attacks to give 2-chloro-2,3-dimethylbutane as the major product.",
    rubric: "Correct major product: 2-chloro-2,3-dimethylbutane (Cl on a tertiary carbon that bears one CH3 and is bonded to an isopropyl group). Must show or imply the 1,2-methyl (not hydride) shift from the secondary cation to the tertiary cation. Partial credit if the unrearranged product 2-chloro-3,3-dimethylbutane is drawn with correct Markovnikov regiochemistry but no rearrangement. Deduct for hydride shift (impossible here — the adjacent carbon has no H), or anti-Markovnikov product."
  },
  {
    id: "L23-04", lecture: 23, topic: "Alkene addition I", type: "product",
    answer: [["CC1(O)CCCCC1", "1-methylcyclohexanol"]],
    scheme: {"left": ["CC1=CCCCC1"], "over": "1) Hg(OAc)2, H2O", "under": "2) NaBH4", "right": "?"},
    prompt: "Draw the major product of 1-methylcyclohexene treated with (1) Hg(OAc)2, H2O, then (2) NaBH4.",
    hint: "Oxymercuration gives Markovnikov hydration WITHOUT carbocation rearrangement.",
    key: "1-methylcyclohexanol (OH on the tertiary carbon bearing the methyl group). Oxymercuration–demercuration gives the Markovnikov alcohol.",
    rubric: "Correct: 1-methylcyclohexanol — six-membered ring with CH3 and OH on the same carbon. Full credit for that structure. Deduct for OH on the secondary carbon (that would be hydroboration), for leaving Hg in the product, or for a C=C still present."
  },
  {
    id: "L23-05", lecture: 23, topic: "Alkene addition I", type: "product",
    answer: [["C[C@H]1CCCC[C@@H]1O", "trans-2-methylcyclohexanol (racemic)"]],
    scheme: {"left": ["CC1=CCCCC1"], "over": "1) BH3·THF", "under": "2) H2O2, NaOH", "right": "?"},
    prompt: "Draw the major product (with stereochemistry) of 1-methylcyclohexene treated with (1) BH3·THF, then (2) H2O2, NaOH.",
    hint: "Anti-Markovnikov, syn addition of H and OH. Where does that put OH relative to the methyl?",
    key: "trans-2-methylcyclohexan-1-ol (racemic). OH goes on the less substituted carbon; H and OH add syn, so the new H and OH are cis to each other, which makes OH trans to the methyl group.",
    rubric: "Correct product: 2-methylcyclohexanol with OH on the CH carbon adjacent to the methyl-bearing carbon, and the OH drawn TRANS to the CH3 (one wedge, one dash) — racemic. Full credit for correct regiochemistry AND trans relationship. Half credit for correct regiochemistry but cis or no stereochemistry shown. Deduct heavily for OH on the methyl-bearing carbon (Markovnikov) or for a boron-containing product."
  },
  {
    id: "L23-06", lecture: 23, topic: "Alkene addition I", type: "concept",
    answer: [["CCC(C)CO", "2-methylbutan-1-ol"]],
    scheme: {"left": ["C=C(C)CC"], "over": "1) BH3·THF", "under": "2) H2O2, NaOH", "right": "?"},
    prompt: "Draw the transition state / explain with a drawing why hydroboration of 2-methyl-1-butene puts boron on the terminal CH2 carbon. Then draw the final alcohol after H2O2/NaOH.",
    hint: "Boron is the electrophile; think about both sterics and the partial positive charge in the concerted 4-center TS.",
    key: "Concerted syn addition through a four-membered transition state: B–H adds across the C=C with B going to the less hindered terminal carbon; partial positive charge builds on the more substituted carbon, which is stabilized. Final product: 2-methylbutan-1-ol.",
    rubric: "Look for: a 4-center transition state (C, C, B, H with partial bonds/dashed lines), boron bonding to the terminal CH2, hydride delivered to the internal more-substituted carbon, mention/drawing of δ+ on the internal carbon or steric argument. Final product must be 2-methylbutan-1-ol (primary alcohol). Full credit for a correct TS and product; partial for product only."
  },

  // ───────────── L24: Addition to alkenes II / epoxidation ─────────────
  {
    id: "L24-01", lecture: 24, topic: "Halogenation & halohydrins", type: "mechanism",
    answer: [["C1CCC2[Br+]C2C1", "bromonium ion"], ["Br[C@H]1CCCC[C@@H]1Br", "trans-1,2-dibromocyclohexane (racemic)"]],
    scheme: {"left": ["C1=CCCCC1"], "over": "Br2", "under": "CH2Cl2", "right": "?", "ask": "mechanism + product"},
    prompt: "Draw the mechanism for the reaction of cyclohexene with Br2 (in CH2Cl2) and the product with correct relative stereochemistry.",
    hint: "The intermediate is a bridged bromonium ion; the second bromide attacks from the opposite face.",
    key: "The alkene π bond attacks Br2 (arrow to Br, Br–Br bond breaks to expel Br–), forming a cyclic bromonium ion. Bromide attacks one carbon of the bromonium from the face opposite the bridge (SN2-like backside attack), opening the ring. Product: trans-1,2-dibromocyclohexane (racemic) — anti addition.",
    rubric: "Must show: (1) arrows from C=C to one Br and from the Br–Br bond to the departing Br; (2) a bridged three-membered bromonium ion with + on Br (NOT an open carbocation); (3) backside attack of Br– on a ring carbon of the bromonium; (4) product trans-1,2-dibromocyclohexane with one wedge and one dash. Deduct for an open carbocation intermediate, cis product, or missing charges."
  },
  {
    id: "L24-02", lecture: 24, topic: "Halogenation & halohydrins", type: "product",
    answer: [["C[C@]1(O)CCCC[C@@H]1Br", "trans halohydrin (racemic)"]],
    scheme: {"left": ["CC1=CCCCC1"], "over": "Br2", "under": "H2O", "right": "?"},
    prompt: "Draw the major product (regio- and stereochemistry) of 1-methylcyclohexene with Br2 in H2O.",
    hint: "Water opens the bromonium ion at the carbon that can best support positive charge.",
    key: "trans-2-bromo-1-methylcyclohexan-1-ol: OH on the tertiary (methyl-bearing) carbon, Br on the adjacent secondary carbon, OH and Br anti (trans) to each other. Racemic.",
    rubric: "Correct answer: halohydrin with OH on the carbon bearing the CH3 (more substituted) and Br on the adjacent CH, with Br and OH trans. Full credit for correct regiochemistry and anti stereochemistry. Half credit for correct regiochemistry without stereochemistry or with cis. Zero for the dibromide, or OH/Br regiochemistry swapped."
  },
  {
    id: "L24-03", lecture: 24, topic: "Halogenation & halohydrins", type: "product",
    answer: [["C[C@@H](Br)[C@@H](C)Br", "(2R,3R)"], ["C[C@H](Br)[C@H](C)Br", "(2S,3S) — racemic pair"], ["C[C@@H](Br)[C@H](C)Br", "meso (from trans-2-butene)"]],
    scheme: {"left": ["C/C=C\\C"], "over": "Br2", "under": "CH2Cl2", "right": "?", "extra": [["C/C=C/C", "trans-2-butene (compare)"]]},
    prompt: "Draw the product(s) of cis-2-butene + Br2, with stereochemistry. State whether the product is meso or a racemic mixture. (Optional: compare to trans-2-butene.)",
    hint: "Anti addition. Try drawing the product in a zigzag and check for an internal mirror plane.",
    key: "cis-2-butene + Br2 gives (2R,3R)- and (2S,3S)-2,3-dibromobutane as a racemic pair (chiral, not meso). trans-2-butene + Br2 gives the meso (2R,3S) diastereomer.",
    rubric: "Correct: anti addition of Br2 to cis-2-butene gives the racemic pair of enantiomers (2R,3R)/(2S,3S)-2,3-dibromobutane — NOT meso. Accept Fischer projections, wedge/dash zigzag, or Newman projections if stereochemistry is correct. Full credit requires correct stereo drawing AND calling it racemic/chiral. If the student also notes trans-2-butene gives meso, that's a bonus but not required. Deduct if cis-2-butene is said to give meso, or if syn addition is drawn."
  },
  {
    id: "L24-04", lecture: 24, topic: "Epoxidation", type: "mechanism",
    answer: [["C1CCC2OC2C1", "cyclohexene oxide"], ["OC(=O)c1cccc(Cl)c1", "m-chlorobenzoic acid"]],
    scheme: {"left": ["C1=CCCCC1"], "over": "mCPBA", "under": "CH2Cl2", "right": "?", "extra": [["O=C(OO)c1cccc(Cl)c1", "mCPBA"]], "ask": "mechanism + products"},
    prompt: "Draw the mechanism of epoxidation of cyclohexene by mCPBA (meta-chloroperoxybenzoic acid). Show the key transition state and both products.",
    hint: "It's concerted — the 'butterfly' TS. Three or four arrows all at once.",
    key: "Concerted: the alkene π bond attacks the terminal (distal) oxygen of the peroxy acid; the O–O bond breaks with electrons going to form the C=O; the carbonyl oxygen's lone pair picks up the O–H proton; the O–H bond electrons form the second C–O bond of the epoxide. Products: cyclohexene oxide + meta-chlorobenzoic acid. Syn addition (both C–O bonds form on the same face).",
    rubric: "Look for a single concerted step with arrows: π bond → distal O of peroxyacid; O–O bond → forms C=O; C=O lone pair or carbonyl O → H; O–H bond → forms second C–O bond to the alkene carbon. Products: epoxide (3-membered ring with O) and m-chlorobenzoic acid. Full credit for concerted mechanism with 4 arrows and correct products. Partial for correct products with a stepwise or incomplete mechanism. Deduct for showing a carbocation intermediate or for attacking the carbonyl carbon."
  },
  {
    id: "L24-05", lecture: 24, topic: "Epoxide opening", type: "mechanism",
    answer: [["C[C@]1(O)CCCC[C@@H]1O", "trans-1,2-diol (racemic)"]],
    scheme: {"left": ["CC12CCCCC1O2"], "over": "H3O+", "right": "?", "ask": "mechanism + product"},
    prompt: "1-methylcyclohexene oxide (1-methyl-7-oxabicyclo[4.1.0]heptane) is treated with aqueous acid (H3O+). Draw the mechanism and the product with stereochemistry.",
    hint: "Protonate the epoxide first. Which C–O bond is weaker / which carbon is more carbocation-like?",
    key: "Protonation of the epoxide oxygen; water attacks the more substituted (tertiary, methyl-bearing) carbon from the face opposite the epoxide (anti), because that carbon has more carbocation character in the SN1-like transition state. After deprotonation: trans-1-methylcyclohexane-1,2-diol (OH groups anti). Racemic.",
    rubric: "Check: (1) protonation of epoxide O to give oxonium; (2) water attacks the TERTIARY carbon (bearing the methyl), with backside attack opening the C–O bond; (3) deprotonation of the resulting oxonium; (4) product trans-1,2-diol with one OH on the methyl carbon, drawn anti (one wedge, one dash). Full credit for correct regiochemistry (tertiary) and anti stereochemistry. Half credit if the nucleophile attacks the less substituted carbon (that's the basic-conditions regiochemistry). Deduct for cis diol or for hydroxide as nucleophile under acid."
  },
  {
    id: "L24-06", lecture: 24, topic: "Epoxide opening", type: "product",
    answer: [["C[C@]1(O)CCCC[C@@H]1OC", "trans product (racemic)"]],
    scheme: {"left": ["CC12CCCCC1O2"], "over": "NaOCH3", "under": "CH3OH", "right": "?"},
    prompt: "Draw the major product (with stereochemistry) when 1-methylcyclohexene oxide is treated with NaOCH3 in CH3OH.",
    hint: "Basic conditions: strong nucleophile does SN2 at the less hindered carbon.",
    key: "Methoxide attacks the less substituted secondary carbon via SN2 (backside), giving trans-2-methoxy-1-methylcyclohexan-1-ol: OCH3 on the CH carbon, OH on the methyl-bearing carbon, OCH3 and OH anti. Racemic.",
    rubric: "Correct: OCH3 on the LESS substituted ring carbon (the CH), OH on the tertiary methyl-bearing carbon, trans relationship between OCH3 and OH. Full credit for correct regiochemistry and anti stereochemistry. Half credit for regiochemistry only. Zero/low credit if OCH3 is on the tertiary carbon (that would be acid-catalyzed regiochemistry) or if the epoxide is not opened."
  },
  {
    id: "L24-07", lecture: 24, topic: "Dihydroxylation", type: "synthesis",
    answer: [["C1CCC2OC2C1", "epoxide (route b intermediate)"]],
    scheme: {"left": ["C1=CCCCC1"], "over": "?", "right": [["O[C@H]1CCCC[C@H]1O", "(a) cis"], ["O[C@H]1CCCC[C@@H]1O", "(b) trans"]], "ask": "give reagents for each"},
    prompt: "Starting from cyclohexene, give reagents to make (a) cis-1,2-cyclohexanediol and (b) trans-1,2-cyclohexanediol. Draw both products with stereochemistry.",
    hint: "One route is a syn dihydroxylation; the other goes through an epoxide.",
    key: "(a) cis diol: OsO4 (catalytic) with NMO (or cold dilute KMnO4, NaOH) — syn dihydroxylation. (b) trans diol: mCPBA to make the epoxide, then H3O+ (or NaOH/H2O) to open it anti.",
    rubric: "Full credit: (a) OsO4/NMO or cold KMnO4 giving cis-1,2-diol (both OH wedges or both dashes); (b) mCPBA then H3O+ or aqueous hydroxide giving trans-1,2-diol (one wedge one dash). Both structures must have correct relative stereochemistry. Partial credit if reagents are right but stereo drawn wrong or omitted. Deduct for hot/concentrated KMnO4 (cleaves the ring), or for swapping which route gives which diol."
  },
  {
    id: "L24-08", lecture: 24, topic: "Dihydroxylation", type: "product",
    answer: [["C[C@@H](O)[C@H](C)O", "meso-2,3-butanediol"]],
    scheme: {"left": ["C/C=C/C"], "over": "1) mCPBA", "under": "2) H3O+", "right": "?"},
    prompt: "Draw the product(s) of trans-2-butene treated with (1) mCPBA, then (2) H3O+. Is the product meso or racemic?",
    hint: "Syn epoxidation followed by anti opening = overall anti dihydroxylation.",
    key: "Overall anti dihydroxylation of trans-2-butene gives meso-2,3-butanediol (2R,3S). (For comparison, cis-2-butene would give the racemic (2R,3R)/(2S,3S) pair by this route.)",
    rubric: "Correct answer: meso-2,3-butanediol. Student must draw a 2,3-butanediol with stereochemistry consistent with anti addition to the trans alkene and identify it as meso. Full credit for correct stereo + 'meso'. Partial credit if structure is right but labeled racemic or unlabeled. Deduct for syn dihydroxylation product (racemic pair) or wrong carbon skeleton."
  },

  // ───────────── L25: EAS I ─────────────
  {
    id: "L25-01", lecture: 25, topic: "EAS mechanism", type: "mechanism",
    answer: [["O=[N+]=O", "nitronium ion"], ["c1ccccc1[N+](=O)[O-]", "nitrobenzene"]],
    scheme: {"left": ["c1ccccc1"], "over": "HNO3", "under": "H2SO4", "right": "?", "ask": "full mechanism"},
    prompt: "Draw the full mechanism for the nitration of benzene (HNO3, H2SO4), including (a) generation of the electrophile, (b) the sigma complex with ALL of its resonance forms, and (c) rearomatization.",
    hint: "The electrophile is NO2+. The sigma complex (arenium ion) has three resonance structures with the + charge ortho and para to the new C–N bond.",
    key: "(a) H2SO4 protonates HNO3 on an OH; loss of water gives the nitronium ion NO2+. (b) The benzene π bond attacks N of NO2+ (arrow to N, N=O π bond breaks onto O), giving the arenium ion; three resonance forms place + at the two ortho and the para positions. (c) HSO4– (or water) removes the proton from the sp3 carbon, restoring aromaticity. Product: nitrobenzene.",
    rubric: "Scoring: (a) nitronium formation — protonation of HNO3 and loss of H2O to give linear O=N+=O (2 pts); (b) arrow from benzene π bond to N, arrow from N=O to O, arenium ion drawn with sp3 carbon bearing both H and NO2 and the cation delocalized in three resonance structures at ortho/ortho/para (4 pts); (c) base removes H from the sp3 carbon, arrow from C–H bond into the ring to reform aromaticity (2 pts); product nitrobenzene (2 pts). Deduct for a + charge at the meta position or at the ipso carbon, for omitting resonance forms, or for a hydride loss step."
  },
  {
    id: "L25-02", lecture: 25, topic: "EAS mechanism", type: "mechanism",
    answer: [["Brc1ccccc1", "bromobenzene"]],
    scheme: {"left": ["c1ccccc1"], "over": "Br2", "under": "FeBr3", "right": "?", "ask": "full mechanism"},
    prompt: "Draw the mechanism for bromination of benzene with Br2 and FeBr3, showing how the Lewis acid activates Br2.",
    hint: "FeBr3 polarizes Br–Br, making a much better electrophile (Br–Br–FeBr3 complex / Br+).",
    key: "Br2 lone pair coordinates to FeBr3 giving Br–Br+–FeBr3– (polarized). Benzene π bond attacks the terminal Br, expelling FeBr4–, to give the arenium ion (three resonance forms). FeBr4– removes the ring proton, regenerating FeBr3 and HBr. Product: bromobenzene.",
    rubric: "Look for: Br2 coordinating to FeBr3 (arrow from Br lone pair to Fe) giving a polarized complex; π bond attacks the distal Br with the Br–Br bond breaking toward the FeBr3 side (forming FeBr4–); arenium ion with sp3 C–H and C–Br and delocalized + (ortho/para); deprotonation by FeBr4– (or Br–) to give bromobenzene + HBr + FeBr3. Full credit with correct arrows and charges. Partial for correct steps without Lewis-acid activation shown. Deduct for a free Br+ with no explanation, meta charge, or hydride loss."
  },
  {
    id: "L25-03", lecture: 25, topic: "Friedel–Crafts", type: "mechanism",
    answer: [["CC#[O+]", "acylium ion"], ["CC(=O)c1ccccc1", "acetophenone"]],
    scheme: {"left": ["c1ccccc1", "CC(=O)Cl"], "over": "AlCl3", "right": "?", "ask": "mechanism + product"},
    prompt: "Draw the mechanism for Friedel–Crafts acylation of benzene with acetyl chloride (CH3COCl) and AlCl3. Draw the electrophile and its resonance form.",
    hint: "The electrophile is the acylium ion, which is resonance-stabilized and does not rearrange.",
    key: "AlCl3 abstracts Cl– from CH3COCl to give the acylium ion CH3–C≡O+ ↔ CH3–C+=O (resonance). Benzene attacks the carbonyl carbon of the acylium ion to give the arenium ion (three resonance forms). AlCl4– removes the ring proton. Product: acetophenone (phenyl methyl ketone). (In practice a full equivalent of AlCl3 is needed because the ketone product complexes it.)",
    rubric: "Check: (1) Cl of the acid chloride coordinates to AlCl3 and departs as AlCl4–, generating the acylium ion; (2) acylium drawn with both resonance forms (C≡O+ and C+=O); (3) π bond attacks the acylium carbon; arenium ion with delocalized charge; (4) deprotonation restores aromaticity; product acetophenone. Full credit for all steps with correct arrows. Deduct for missing acylium resonance, for attacking oxygen, or for a product that is not a ketone."
  },
  {
    id: "L25-04", lecture: 25, topic: "Friedel–Crafts", type: "product",
    answer: [["CC(C)c1ccccc1", "isopropylbenzene (major)"], ["CCCc1ccccc1", "n-propylbenzene (minor)"]],
    scheme: {"left": ["c1ccccc1", "CCCCl"], "over": "AlCl3", "right": "?"},
    prompt: "Benzene is treated with 1-chloropropane and AlCl3. Draw the MAJOR product and the intermediate that explains it.",
    hint: "Friedel–Crafts ALKYLATION goes through carbocation-like intermediates that can rearrange.",
    key: "Major product: isopropylbenzene (cumene). The primary carbocation/complex undergoes a 1,2-hydride shift to the secondary propyl cation before attacking the ring. n-Propylbenzene is the minor product.",
    rubric: "Correct major product: isopropylbenzene (cumene) — benzene with a CH(CH3)2 group. Must show or state the hydride shift from primary to secondary cation. Half credit for n-propylbenzene drawn as major with no rearrangement. Deduct for a product with Cl still attached or for wrong carbon count."
  },
  {
    id: "L25-05", lecture: 25, topic: "Friedel–Crafts", type: "synthesis",
    answer: [["CCC(=O)c1ccccc1", "propiophenone (after acylation)"], ["CCCc1ccccc1", "propylbenzene (after Clemmensen / Wolff–Kishner)"]],
    scheme: {"left": ["c1ccccc1"], "over": "?", "right": [["CCCc1ccccc1", ""]], "ask": "propose a synthesis"},
    prompt: "Propose a synthesis of n-propylbenzene (1-phenylpropane) from benzene. Explain (with drawings) why direct Friedel–Crafts alkylation with 1-chloropropane is a poor choice.",
    hint: "Acylation doesn't rearrange and stops after one addition. Then reduce the ketone.",
    key: "Friedel–Crafts acylation with propanoyl chloride (CH3CH2COCl) + AlCl3 gives propiophenone (phenyl ethyl ketone). Then reduce the ketone to CH2 with Clemmensen (Zn(Hg), HCl) or Wolff–Kishner (H2NNH2, KOH, heat). Direct alkylation gives mostly isopropylbenzene via hydride shift and also polyalkylation.",
    rubric: "Full credit: (1) acylation with propanoyl (propionyl) chloride/AlCl3 to propiophenone; (2) Clemmensen or Wolff–Kishner reduction to propylbenzene; (3) explanation that alkylation rearranges (hydride shift → cumene) and/or over-alkylates. Partial credit for correct two-step route without explanation, or for recognizing the rearrangement problem but proposing a flawed route. Deduct for using H2/Pd alone to reduce the aryl ketone (not standard here), or for using a 3-carbon alkyl halide directly."
  },
  {
    id: "L25-06", lecture: 25, topic: "EAS reactions", type: "product",
    answer: [["OS(=O)(=O)c1ccccc1", "benzenesulfonic acid"]],
    scheme: {"left": ["c1ccccc1"], "over": "SO3", "under": "H2SO4", "right": "?"},
    prompt: "Draw the product of benzene + fuming H2SO4 (SO3/H2SO4). Then draw the electrophile and note what makes this EAS reaction unusual.",
    hint: "The electrophile is SO3 itself (sulfur is very electrophilic). Think about what happens if you heat the product in dilute aqueous acid.",
    key: "Product: benzenesulfonic acid (Ph–SO3H). Electrophile: SO3 (or protonated SO3, HSO3+). Unusual: sulfonation is reversible — heating the sulfonic acid in dilute aqueous acid removes SO3 (desulfonation), so the SO3H group can be used as a removable blocking group.",
    rubric: "Correct product: benzenesulfonic acid, Ph–SO3H (S with two =O and one OH). Electrophile SO3 drawn with S bearing δ+/three oxygens, or HSO3+. Key point: reversibility / use as a blocking group. Full credit for product + electrophile + reversibility. Partial for product only."
  },

  // ───────────── L26: EAS II — directing effects ─────────────
  {
    id: "L26-01", lecture: 26, topic: "Directing effects", type: "mechanism",
    answer: [["Cc1ccc([N+](=O)[O-])cc1", "p-nitrotoluene (major)"], ["Cc1ccccc1[N+](=O)[O-]", "o-nitrotoluene"]],
    scheme: {"left": ["Cc1ccccc1"], "over": "HNO3", "under": "H2SO4", "right": "?", "ask": "sigma complex (para) + products"},
    prompt: "Toluene is nitrated (HNO3/H2SO4). Draw the sigma complex for PARA attack with all resonance forms, and circle the one that explains why methyl is an ortho/para director. Draw the major products.",
    hint: "One resonance form puts the + charge on the carbon bearing the CH3 — a tertiary carbocation.",
    key: "For para attack, the three resonance forms place the + at the two positions ortho to the attack site and at the ipso carbon bearing CH3. The latter is a tertiary carbocation stabilized by the alkyl group (hyperconjugation/induction). Meta attack never puts the + on the CH3 carbon, so ortho/para are favored. Products: o-nitrotoluene and p-nitrotoluene (para major), little meta.",
    rubric: "Check: arenium ion for para attack with NO2 and H on the same sp3 carbon; three resonance structures with + at positions ortho and para to the attack site — one of which is the carbon bearing CH3 (tertiary cation) — circled/identified; products o- and p-nitrotoluene. Full credit for correct resonance forms AND identifying the tertiary-cation form. Deduct for + at the wrong positions, for showing the CH3 participating via lone pair (it has none), or for meta product as major."
  },
  {
    id: "L26-02", lecture: 26, topic: "Directing effects", type: "mechanism",
    answer: [["C[O+]=C1C=CC(Br)C=C1", "oxocarbenium form"], ["COc1ccc(Br)cc1", "p-bromoanisole"]],
    scheme: {"left": ["COc1ccccc1"], "over": "Br2", "under": "(no Lewis acid)", "right": "?"},
    prompt: "Anisole (methoxybenzene) reacts with Br2 without any Lewis acid. Draw the major product and the resonance structure of the sigma complex that shows why oxygen makes the ring so reactive.",
    hint: "The OCH3 lone pair can push into the ring to give a fourth resonance form with no carbocation at all.",
    key: "Major product: p-bromoanisole (ortho minor). For para (or ortho) attack, in addition to the three carbocation resonance forms, the oxygen lone pair donates to give an oxocarbenium (C=O+CH3) form where every carbon has an octet — strongly stabilizing. This extra form is only possible for ortho/para attack. Anisole is activated enough that no FeBr3 is needed.",
    rubric: "Look for: p-bromoanisole as major product; sigma complex with the fourth resonance form showing O lone pair forming C=O+(CH3) double bond to the ring; statement that this form is unavailable for meta attack and that OCH3 is a strong activator. Full credit for product + oxocarbenium resonance form. Partial for product only or resonance form without the O-donation structure. Deduct for meta product or for showing O as electron withdrawing."
  },
  {
    id: "L26-03", lecture: 26, topic: "Directing effects", type: "mechanism",
    answer: [["[O-][N+](=O)c1cccc(Br)c1", "m-bromonitrobenzene"]],
    scheme: {"left": ["[O-][N+](=O)c1ccccc1"], "over": "Br2", "under": "FeBr3", "right": "?"},
    prompt: "Nitrobenzene is brominated (Br2, FeBr3). Draw the major product and use the sigma complexes for meta vs. para attack to explain the regiochemistry.",
    hint: "Para attack puts a + next to the electron-poor nitro-bearing carbon. Meta attack avoids that.",
    key: "Major product: m-bromonitrobenzene. For ortho/para attack, one resonance form places the + on the carbon bearing NO2, directly adjacent to the partially positive nitrogen — very destabilized. For meta attack, the + is never on the NO2-bearing carbon, so the meta sigma complex is less destabilized (all positions are deactivated relative to benzene, but meta least so).",
    rubric: "Check: m-bromonitrobenzene product; resonance forms for para (or ortho) attack showing + on the ipso carbon adjacent to N+ of nitro — identified as destabilized; resonance forms for meta attack showing + never adjacent to NO2; statement that nitro is deactivating and meta directing. Full credit for product + comparison of both sigma complexes. Partial for product and one correct argument. Deduct for ortho/para product or for claiming nitro donates electrons."
  },
  {
    id: "L26-04", lecture: 26, topic: "Directing effects", type: "product",
    answer: [["[Cl+]=C1C=CC([N+](=O)[O-])C=C1", "halonium form (para attack)"], ["Clc1ccc([N+](=O)[O-])cc1", "para (major)"], ["Clc1ccccc1[N+](=O)[O-]", "ortho"]],
    scheme: {"left": ["Clc1ccccc1"], "over": "HNO3", "under": "H2SO4", "right": "?"},
    prompt: "Draw the major mononitration product(s) of chlorobenzene (HNO3/H2SO4). Is chlorine activating or deactivating, and where does it direct? Draw the resonance form that explains the directing effect.",
    hint: "Halogens are the odd case: inductively withdrawing but able to donate a lone pair by resonance.",
    key: "Products: o- and p-chloronitrobenzene (para major). Cl is deactivating (inductive withdrawal) but ortho/para directing because its lone pair can donate into the sigma complex for ortho/para attack, giving a halonium-type resonance form (C=Cl+).",
    rubric: "Correct: o- and p-nitrochlorobenzene (para major), Cl identified as deactivating AND ortho/para directing, resonance structure with Cl lone pair forming C=Cl+ in the sigma complex. Full credit for all three. Partial for products only. Deduct for meta product or calling Cl activating."
  },
  {
    id: "L26-05", lecture: 26, topic: "EAS synthesis", type: "synthesis",
    answer: [["CC(=O)c1ccccc1", "(a) acylate first"], ["Brc1ccccc1", "(b) brominate first"]],
    scheme: {"left": ["c1ccccc1"], "over": "?", "right": [["CC(=O)c1cccc([N+](=O)[O-])c1", "(a)"], ["CC(=O)c1ccc(Br)cc1", "(b)"]], "ask": "propose syntheses"},
    prompt: "Propose syntheses from benzene of (a) 3-nitroacetophenone and (b) 4-bromoacetophenone. Order matters — explain.",
    hint: "Which group do you install first so that it directs the second one to the right spot?",
    key: "(a) Acylate first: CH3COCl/AlCl3 → acetophenone; then HNO3/H2SO4 — the acyl group is meta directing → 3-nitroacetophenone. (b) Brominate first: Br2/FeBr3 → bromobenzene; then CH3COCl/AlCl3 — Br is o/p directing, para major → 4-bromoacetophenone. Note: Friedel–Crafts does NOT work on nitrobenzene (too deactivated), so for (a) you cannot nitrate first.",
    rubric: "Full credit: (a) acylation then nitration with meta directing argument; (b) bromination then acylation with o/p (para) directing argument, plus noting FC fails on strongly deactivated rings (nitrobenzene). Partial credit for correct orders without explanation. Deduct heavily for nitrating first in (a) and then attempting Friedel–Crafts, or for acylating first in (b) (would give meta)."
  },
  {
    id: "L26-06", lecture: 26, topic: "Directing effects", type: "product",
    answer: [["COc1ccc(C)cc1[N+](=O)[O-]", "4-methyl-2-nitroanisole"]],
    scheme: {"left": ["COc1ccc(C)cc1"], "over": "HNO3 (1 equiv)", "under": "H2SO4", "right": "?"},
    prompt: "Draw the major mononitration product of 4-methylanisole (p-methoxytoluene). Explain which substituent controls the regiochemistry.",
    hint: "When two directors disagree, the stronger activator wins. Both are o/p directors here, so it's about which one is stronger.",
    key: "Nitration occurs ortho to the OCH3 group (which is meta to CH3): 2-nitro-4-methylanisole (4-methyl-2-nitroanisole). OCH3 is a much stronger activator than CH3 (resonance donation), so it controls the position.",
    rubric: "Correct product: nitro group on the carbon adjacent (ortho) to OCH3 and meta to CH3. Explanation: OCH3 is a stronger activating group than CH3. Full credit for correct structure + reasoning. Half credit for correct structure only. Deduct for nitro ortho to CH3 (meta to OMe) or for adding more than one nitro group."
  },
  {
    id: "L26-07", lecture: 26, topic: "Directing effects", type: "synthesis",
    answer: [["[NH3+]c1ccccc1", "anilinium (meta director)"], ["CC(=O)Nc1ccccc1", "acetanilide"], ["CC(=O)Nc1ccc([N+](=O)[O-])cc1", "p-nitroacetanilide"], ["Nc1ccc([N+](=O)[O-])cc1", "4-nitroaniline"]],
    scheme: {"left": ["Nc1ccccc1"], "over": "?", "right": [["Nc1ccc([N+](=O)[O-])cc1", ""]], "extra": [["CC(=O)Nc1ccccc1", "acetanilide"]], "ask": "propose a synthesis"},
    prompt: "Direct nitration of aniline (HNO3/H2SO4) gives poor yields of the para product and lots of meta product. Explain why with a drawing, and show how acetanilide (N-phenylacetamide) solves the problem to make 4-nitroaniline.",
    hint: "What happens to the NH2 group in strong acid? And what does the acetyl group do to the nitrogen lone pair?",
    key: "In H2SO4, aniline's NH2 is protonated to NH3+, which has no lone pair, is strongly withdrawing, and is meta directing (also the ring is deactivated and aniline can be oxidized). Acetylating first (acetic anhydride) gives acetanilide: the amide N is still an o/p director (lone pair delocalized but still available), it's less basic so it doesn't get protonated, and the bulky acetyl group favors para. Nitration gives p-nitroacetanilide; hydrolysis (H3O+ or NaOH/H2O, heat) removes the acetyl group to give 4-nitroaniline.",
    rubric: "Look for: anilinium ion (NH3+) drawn and identified as meta directing/deactivating; acetanilide structure; nitration para; hydrolysis of the amide to free the amine. Full credit for the three-step route (protect, nitrate, deprotect) plus the protonation explanation. Partial for the route without explanation. Deduct for nitrating aniline directly, or for claiming NH3+ is o/p directing."
  },

  // ───────────── L27: Enols, enolates, LDA ─────────────
  {
    id: "L27-01", lecture: 27, topic: "Enols & tautomerism", type: "mechanism",
    answer: [["[OH+]=C1CCCCC1", "protonated carbonyl"], ["OC1=CCCCC1", "enol"]],
    scheme: {"left": ["O=C1CCCCC1"], "over": "cat. H3O+", "right": "?", "ask": "enol + mechanism"},
    prompt: "Draw the enol tautomer of cyclohexanone and the complete mechanism for ACID-catalyzed keto–enol tautomerization.",
    hint: "Under acid: protonate the carbonyl oxygen first, then remove an alpha proton.",
    key: "Acid catalysis: (1) carbonyl O lone pair takes a proton from H3O+ giving the protonated carbonyl (oxocarbenium); (2) water removes an α-hydrogen, electrons move to form the C=C and the C=O+ becomes C–OH. Enol: cyclohexen-1-ol (OH on an sp2 carbon of the ring double bond). Keto form is far more stable.",
    rubric: "Check: step 1 protonation on O (arrow from O lone pair to H of H3O+); step 2 base (H2O) removes α-H with arrows from C–H bond to form C=C and from the C=O π bond onto O; enol drawn as cyclohexenol with OH on the alkene carbon. Deduct for removing the α-H first under acid (that's the base mechanism), for a carbanion intermediate, or for the enol OH on an sp3 carbon."
  },
  {
    id: "L27-02", lecture: 27, topic: "Enolates", type: "mechanism",
    answer: [["C=C(C)[O-]", "enolate (O⁻ form)"], ["CC(C)NC(C)C", "diisopropylamine"]],
    scheme: {"left": ["CC(C)=O"], "over": "LDA", "under": "THF, −78 °C", "right": "?", "extra": [["[Li+].CC(C)[N-]C(C)C", "LDA"]]},
    prompt: "Draw the formation of the enolate of acetone using LDA (lithium diisopropylamide) in THF at −78 °C. Show both resonance forms of the enolate and the amine byproduct.",
    hint: "LDA is a strong, bulky base. Which proton does it remove? pKa of acetone ≈ 19–20, diisopropylamine ≈ 36.",
    key: "The nitrogen of LDA removes an α-hydrogen of acetone; arrows: N lone pair → H, C–H bond → C–C to form C=C, C=O π → O. Enolate resonance forms: carbanion (charge on C) ↔ oxyanion (charge on O, C=C). Byproduct: diisopropylamine. The reaction is essentially irreversible because diisopropylamine's pKa is much higher than acetone's.",
    rubric: "Look for: correct arrows from N lone pair to α-H, C–H electrons into C=C, carbonyl π onto O; enolate drawn in both resonance forms with the negative charge on C and on O; diisopropylamine as byproduct; LDA structure recognizable (N bonded to two isopropyl groups, Li). Deduct for removing a C–H that's not alpha, for an enol instead of enolate, or for omitting the resonance forms."
  },
  {
    id: "L27-03", lecture: 27, topic: "Kinetic vs thermodynamic enolates", type: "product",
    answer: [["[O-]C1=CCCCC1C", "(a) kinetic enolate"], ["[O-]C1=C(C)CCCC1", "(b) thermodynamic enolate"]],
    scheme: {"left": ["CC1CCCCC1=O"], "over": "(a) LDA, THF, −78 °C", "under": "(b) NaOEt, EtOH, 25 °C", "right": "?"},
    prompt: "2-Methylcyclohexanone can form two different enolates. Draw the enolate formed with (a) LDA, THF, −78 °C and (b) NaOEt, EtOH, 25 °C (equilibrium). Label each as kinetic or thermodynamic and explain in one line each.",
    hint: "Fast and irreversible with a bulky base → least hindered proton. Reversible → most substituted (most stable) alkene.",
    key: "(a) LDA, −78 °C: kinetic enolate — deprotonation at the less hindered CH2 (C6), giving the less substituted C=C (double bond between C1 and C6). Bulky base, fast, irreversible. (b) NaOEt/EtOH, reversible: thermodynamic enolate — double bond between C1 and C2 (the carbon bearing CH3), the more substituted and more stable alkene.",
    rubric: "Full credit: (a) enolate with C=C toward the CH2 side (away from CH3), labeled kinetic, with sterics/irreversibility reasoning; (b) enolate with C=C toward the methyl-bearing carbon, labeled thermodynamic, with 'more substituted alkene / equilibrium' reasoning. Both must show O– on the former carbonyl carbon. Half credit if structures are swapped but reasoning is internally consistent, or if correct structures but no labels. Deduct for enols instead of enolates."
  },
  {
    id: "L27-04", lecture: 27, topic: "α-Halogenation", type: "mechanism",
    answer: [["OC(=C)c1ccccc1", "enol"], ["O=C(CBr)c1ccccc1", "α-bromoacetophenone"]],
    scheme: {"left": ["CC(=O)c1ccccc1"], "over": "Br2", "under": "CH3CO2H", "right": "?", "ask": "mechanism + product"},
    prompt: "Draw the mechanism for acid-catalyzed α-bromination of acetophenone (Br2, CH3CO2H). Draw the product.",
    hint: "The nucleophile is the enol, not the enolate. Which step is rate-determining?",
    key: "(1) Acid protonates carbonyl O; (2) acetic acid/water removes α-H to form the enol (rate-determining — enol formation); (3) enol C=C attacks Br2, expelling Br–, giving the protonated carbonyl; (4) deprotonation of O gives 2-bromo-1-phenylethanone (α-bromoacetophenone, PhCOCH2Br). Only one Br adds under acidic conditions because the product's enol forms more slowly (Br is electron withdrawing).",
    rubric: "Check: enol formation via acid (protonate O, remove α-H), enol attacking Br2 with arrow from C=C to Br and Br–Br bond to Br–, reforming C=O+H, final deprotonation; product PhC(=O)CH2Br. Full credit for 4 steps with correct arrows. Deduct for using an enolate under acid, for brominating the ring, or for di/tribromination as the product."
  },
  {
    id: "L27-05", lecture: 27, topic: "Enolates", type: "mechanism",
    answer: [["CC([O-])=C(C)c1ccccc1", "planar enolate"], ["C[C@@H](C(C)=O)c1ccccc1", "(R)"], ["C[C@H](C(C)=O)c1ccccc1", "(S)"]],
    scheme: {"left": ["C[C@@H](C(C)=O)c1ccccc1"], "over": "NaOH", "under": "H2O", "right": "racemic", "ask": "explain with a mechanism"},
    prompt: "(R)-3-phenylbutan-2-one slowly loses its optical activity in NaOH/H2O. Draw the mechanism that explains this racemization.",
    hint: "The stereocenter is an α-carbon. What intermediate is planar?",
    key: "Hydroxide removes the α-hydrogen on the stereocenter (C3), forming a planar, achiral enolate (resonance: carbanion ↔ oxyanion/enol-like). Reprotonation by water at C3 occurs with equal probability from either face, giving a 1:1 mixture of (R) and (S) — racemic. Also reversible under these conditions.",
    rubric: "Check: identification that C3 (bearing Ph, CH3, H, and the acetyl group) is the α-carbon; HO– removes that H to make the enolate (arrows correct, both resonance forms or at least O– form with C=C); planar sp2 enolate reprotonated from either face by H2O giving both enantiomers. Full credit for mechanism + 'planar intermediate, protonation from either face' explanation. Deduct for removing the H from the CH3 of the acetyl (wrong carbon — that doesn't racemize the stereocenter), or for an SN1/carbocation explanation."
  },
  {
    id: "L27-06", lecture: 27, topic: "Enolates", type: "concept",
    answer: [["[2H]C1(C)CCC([2H])([2H])C1=O", "three D's at the α positions"]],
    scheme: {"left": ["CC1CCCC1=O"], "over": "D2O (excess)", "under": "cat. NaOD", "right": "?"},
    prompt: "2-Methylcyclopentanone is stirred with excess D2O and catalytic NaOD. Draw the product and show how many hydrogens are replaced by deuterium. Mark the exchangeable positions.",
    hint: "Only α-hydrogens exchange. Count them on both sides of the carbonyl.",
    key: "Three H's exchange: the single H on C2 (the carbon bearing CH3) and the two H's on C5. Product: 2-methylcyclopentanone with D at C2 and two D's at C5 (2,5,5-trideuterio-2-methylcyclopentanone). The methyl hydrogens and C3/C4 hydrogens are not α and do not exchange.",
    rubric: "Correct: exactly 3 deuteriums — one on the carbon bearing the methyl group and two on the other alpha carbon. Full credit for the structure with D's correctly placed. Deduct for deuterating the methyl group, for deuterating β carbons, or for the wrong count. Showing the enolate mechanism is good but not required."
  },

  // ───────────── L28: Alkylation ─────────────
  {
    id: "L28-01", lecture: 28, topic: "Enolate alkylation", type: "mechanism",
    answer: [["[O-]C1=CCCCC1", "enolate"], ["CC1CCCCC1=O", "2-methylcyclohexanone"]],
    scheme: {"left": ["O=C1CCCCC1"], "over": "1) LDA, THF, −78 °C", "under": "2) CH3I", "right": "?", "ask": "mechanism + product"},
    prompt: "Draw the mechanism for the conversion of cyclohexanone to 2-methylcyclohexanone using (1) LDA, THF, −78 °C, then (2) CH3I.",
    hint: "Enolate formation, then an SN2 on the methyl iodide by the enolate carbon.",
    key: "(1) LDA removes an α-H to form the lithium enolate (both resonance forms). (2) The enolate's α-carbon (carbanion resonance form) attacks the carbon of CH3I in an SN2 reaction, expelling iodide; the C=O reforms. Product: 2-methylcyclohexanone.",
    rubric: "Check: enolate formation arrows (as in LDA deprotonation), then C-alkylation: arrow from C=C of the enolate (or from the carbanion) to CH3 of CH3I, arrow from C–I bond to I–. Product 2-methylcyclohexanone. Full credit for both steps correctly drawn. Deduct for O-alkylation (enol ether) as the product, for using CH3I as an electrophile without SN2 arrows, or for alkylating a non-alpha carbon."
  },
  {
    id: "L28-02", lecture: 28, topic: "Enolate alkylation", type: "product",
    answer: [["CC1CCCC(Cc2ccccc2)C1=O", "(a) kinetic"], ["CC1(Cc2ccccc2)CCCCC1=O", "(b) thermodynamic"]],
    scheme: {"left": ["CC1CCCCC1=O"], "over": "(a) LDA (1 eq), THF, −78 °C; then BnBr", "under": "(b) NaH, DME, 25 °C; then BnBr", "right": "?", "extra": [["BrCc1ccccc1", "BnBr"]]},
    prompt: "Draw the major product of 2-methylcyclohexanone treated with (a) LDA (1 equiv), THF, −78 °C then benzyl bromide; and (b) NaH, DME, 25 °C (equilibrating) then benzyl bromide.",
    hint: "Kinetic vs thermodynamic enolate decides which α-carbon gets the benzyl group.",
    key: "(a) Kinetic enolate at the less hindered C6 → 2-benzyl-6-methylcyclohexanone (benzyl on the CH2 carbon, methyl on the other side). (b) Thermodynamic enolate at C2 (methyl-bearing carbon) → 2-benzyl-2-methylcyclohexanone (a quaternary α-carbon).",
    rubric: "Full credit: (a) benzyl on the α-carbon opposite the methyl (2-benzyl-6-methylcyclohexanone); (b) benzyl on the same carbon as the methyl giving a quaternary center (2-benzyl-2-methylcyclohexanone). Half credit if swapped. Deduct for O-benzylation or for benzyl on a non-alpha carbon."
  },
  {
    id: "L28-03", lecture: 28, topic: "Acetoacetic ester synthesis", type: "synthesis",
    answer: [["CCOC(=O)C(CCCC)C(C)=O", "alkylated"], ["OC(=O)C(CCCC)C(C)=O", "β-keto acid"], ["CCCCCC(C)=O", "2-heptanone"]],
    scheme: {"left": ["CCOC(=O)CC(C)=O"], "over": "?", "right": [["CCCCCC(C)=O", ""]], "ask": "give reagents + all intermediates"},
    prompt: "Show how to make 2-heptanone from ethyl acetoacetate (ethyl 3-oxobutanoate) using an acetoacetic ester synthesis. Draw every intermediate and give reagents for each step.",
    hint: "Deprotonate between the carbonyls, alkylate, hydrolyze the ester, decarboxylate.",
    key: "(1) NaOEt, EtOH: deprotonation at the doubly α CH2 (pKa ≈ 11) gives the stabilized enolate. (2) 1-bromobutane (n-BuBr): SN2 alkylation gives ethyl 2-butyl-3-oxobutanoate. (3) H3O+, heat (or NaOH/H2O then H3O+, heat): ester hydrolysis to the β-keto acid, then decarboxylation (loss of CO2 via a 6-membered cyclic TS giving the enol) → 2-heptanone (CH3COCH2CH2CH2CH2CH3).",
    rubric: "Check: correct enolate between the two carbonyls; alkylation with a 4-carbon primary halide (butyl bromide/iodide); hydrolysis + decarboxylation to 2-heptanone (7 carbons, ketone at C2). Full credit for correct reagents and all intermediates (enolate, alkylated β-keto ester, β-keto acid). Deduct for a wrong-length alkyl halide (e.g. propyl or pentyl), for alkylating the terminal CH3, or for forgetting decarboxylation (leaving a β-keto acid or ester as the final product)."
  },
  {
    id: "L28-04", lecture: 28, topic: "Malonic ester synthesis", type: "mechanism",
    answer: [["CCOC(=O)C(Cc1ccccc1)C(=O)OCC", "diethyl benzylmalonate"], ["OC(=O)C(Cc1ccccc1)C(=O)O", "benzylmalonic acid"], ["OC(O)=CCc1ccccc1", "enol after −CO2"], ["OC(=O)CCc1ccccc1", "3-phenylpropanoic acid"]],
    scheme: {"left": ["CCOC(=O)CC(=O)OCC"], "over": "?", "right": [["OC(=O)CCc1ccccc1", ""]], "ask": "route + decarboxylation mechanism"},
    prompt: "Using diethyl malonate, show a synthesis of 3-phenylpropanoic acid. Then draw the MECHANISM of the final decarboxylation step.",
    hint: "Decarboxylation of a β-keto/β-diacid goes through a six-membered cyclic transition state and gives an enol first.",
    key: "(1) NaOEt/EtOH deprotonates diethyl malonate; (2) benzyl bromide alkylates (SN2) to give diethyl benzylmalonate; (3) H3O+, heat hydrolyzes both esters to benzylmalonic acid and decarboxylates. Decarboxylation mechanism: the carboxylic acid O–H hydrogen is transferred to the carbonyl O of the other acid through a six-membered cyclic TS while the C–C bond breaks and CO2 leaves, giving an enol; the enol tautomerizes to 3-phenylpropanoic acid (PhCH2CH2CO2H).",
    rubric: "Check: deprotonation/alkylation with benzyl bromide; hydrolysis; decarboxylation mechanism drawn with a 6-membered cyclic arrangement (three arrows: O–H → O of C=O, C=O π → C–O, C–C bond → form C=C), loss of CO2, enol intermediate, tautomerization to the acid. Final product PhCH2CH2COOH. Full credit for correct route + cyclic TS mechanism + enol intermediate. Partial for route only. Deduct for decarboxylating an ester directly (must be the acid), or for the wrong final carbon count."
  },
  {
    id: "L28-05", lecture: 28, topic: "Enamines", type: "mechanism",
    answer: [["C1CCN(C1)C1=CCCCC1", "enamine"], ["C=CCC1CCCCC1=[N+]1CCCC1", "iminium"], ["C=CCC1CCCCC1=O", "2-allylcyclohexanone"]],
    scheme: {"left": ["O=C1CCCCC1"], "over": "1) pyrrolidine, cat. H+, −H2O", "under": "2) allyl bromide  3) H3O+", "right": "?", "extra": [["C1CCNC1", "pyrrolidine"], ["C=CCBr", "allyl bromide"]], "ask": "show enamine, alkylation, iminium"},
    prompt: "Draw the Stork enamine synthesis of 2-allylcyclohexanone from cyclohexanone: (1) pyrrolidine, cat. H+, −H2O; (2) allyl bromide; (3) H3O+. Draw the enamine, show the alkylation step with arrows, and the iminium intermediate.",
    hint: "The enamine's β-carbon is nucleophilic (like an enolate but neutral). Hydrolysis of the iminium regenerates the ketone.",
    key: "Cyclohexanone + pyrrolidine → carbinolamine → enamine (N on C1, C=C between C1 and C2). Enamine β-carbon (C2) attacks the CH2 of allyl bromide (SN2), the N lone pair pushes in to form the iminium ion (C=N+). Aqueous acid hydrolyzes the iminium back to the ketone, releasing pyrrolidinium. Product: 2-allylcyclohexanone.",
    rubric: "Check: enamine structure with pyrrolidine N attached to a ring sp2 carbon and C=C into the ring; alkylation arrows: N lone pair → C=N, C=C → CH2 of allyl bromide, C–Br → Br–; iminium ion with + on N; hydrolysis to 2-allylcyclohexanone. Full credit for all three stages drawn. Partial for correct product and enamine but missing iminium or arrows. Deduct for N-alkylation as the final product, or for alkylating with the wrong carbon of allyl bromide."
  },
  {
    id: "L28-06", lecture: 28, topic: "Enolate alkylation", type: "concept",
    answer: [["C=C(C)C", "isobutylene (E2)"], ["O=C1CCCCC1", "cyclohexanone (regenerated)"]],
    scheme: {"left": ["[O-]C1=CCCCC1", "CC(C)(C)Br"], "over": "THF", "right": "?", "ask": "what actually forms?"},
    prompt: "The enolate of cyclohexanone is treated with tert-butyl bromide. Draw what actually happens (major pathway) and explain why the expected 2-tert-butylcyclohexanone is NOT formed.",
    hint: "Enolates are strong bases as well as nucleophiles. Tertiary halides can't do SN2.",
    key: "SN2 at a tertiary carbon is impossible (sterically blocked), so the enolate acts as a base: it removes a β-hydrogen from tert-butyl bromide in an E2 elimination, giving isobutylene (2-methylpropene), bromide, and regenerated cyclohexanone. No C–C bond forms.",
    rubric: "Correct: E2 elimination drawn with arrows (enolate C (or O) takes a β-H, C–H electrons form C=C, C–Br bond breaks to Br–), products isobutylene + cyclohexanone + Br–. Explanation: tertiary halide cannot undergo SN2; enolate is basic. Full credit for mechanism + explanation. Deduct for drawing 2-tert-butylcyclohexanone as the product or an SN1 pathway."
  },

  // ───────────── L29: Aldol ─────────────
  {
    id: "L29-01", lecture: 29, topic: "Aldol addition", type: "mechanism",
    answer: [["C=C[O-]", "enolate"], ["CC(O)CC=O", "3-hydroxybutanal"]],
    scheme: {"left": ["CC=O"], "over": "NaOH", "under": "H2O, 0 °C", "right": "?", "ask": "mechanism + product"},
    prompt: "Draw the complete mechanism for the base-catalyzed aldol addition of acetaldehyde (NaOH, H2O, cold) and the product.",
    hint: "Three steps: make the enolate, enolate attacks another aldehyde's carbonyl, protonate the alkoxide.",
    key: "(1) HO– removes an α-H from acetaldehyde to give the enolate. (2) The enolate carbon attacks the carbonyl carbon of a second acetaldehyde; the C=O π electrons go to O giving an alkoxide. (3) Water protonates the alkoxide, regenerating HO–. Product: 3-hydroxybutanal (a β-hydroxy aldehyde).",
    rubric: "Check: enolate formation arrows; nucleophilic addition of enolate α-carbon to carbonyl carbon of the second molecule with C=O π → O; protonation of alkoxide by water (not by H3O+ — basic conditions); product 3-hydroxybutanal with OH on C3 and CHO at C1. Full credit for all steps with charges. Deduct for the enolate attacking its own carbonyl, for an enol under base, for dehydrated product (that needs heat), or for missing the alkoxide → alcohol step."
  },
  {
    id: "L29-02", lecture: 29, topic: "Aldol condensation", type: "mechanism",
    answer: [["CCC(O)C(C)C=O", "aldol adduct"], ["CC/C=C(\\C)C=O", "(E)-2-methylpent-2-enal"]],
    scheme: {"left": ["CCC=O"], "over": "NaOH", "under": "H2O, heat", "right": "?", "ask": "product + dehydration mechanism"},
    prompt: "Propanal is treated with NaOH in water and heated. Draw the final product and the mechanism of the dehydration step (from the β-hydroxy aldehyde to the enal).",
    hint: "Dehydration under base is E1cB: deprotonate α first, then kick out hydroxide.",
    key: "Aldol addition gives 3-hydroxy-2-methylpentanal. On heating, E1cB dehydration: HO– removes the α-H (on C2, between CHO and the CHOH carbon) to give the enolate; the enolate collapses, expelling HO– from C3 to form the C=C. Product: (E)-2-methylpent-2-enal (α,β-unsaturated aldehyde), conjugated.",
    rubric: "Check: correct aldol product skeleton (5 carbons, CHO, methyl at C2, OH at C3); E1cB: deprotonation at the α-carbon (C2) first forming an enolate, then loss of hydroxide to make the conjugated C=C; final product 2-methyl-2-pentenal (E preferred). Full credit for correct product + E1cB mechanism. Deduct for E2 or E1 (carbocation) dehydration under base, for the non-conjugated alkene, or for a 6-carbon product (wrong aldehyde)."
  },
  {
    id: "L29-03", lecture: 29, topic: "Crossed aldol", type: "product",
    answer: [["CC(=O)/C=C/c1ccccc1", "benzalacetone"]],
    scheme: {"left": ["O=Cc1ccccc1", "CC(C)=O"], "over": "NaOH", "under": "H2O, heat", "right": "?"},
    prompt: "Benzaldehyde and acetone (1 equiv each) are mixed with NaOH. Draw the major product after dehydration and explain why this crossed aldol gives mostly one product.",
    hint: "Which partner has α-hydrogens? Which carbonyl is the better electrophile?",
    key: "Product: (E)-4-phenylbut-3-en-2-one (benzalacetone), PhCH=CH–C(=O)CH3. Benzaldehyde has no α-hydrogens so it can't form an enolate (can't self-condense), and aldehydes are more electrophilic than ketones, so the acetone enolate attacks benzaldehyde. Dehydration is favorable because the product is conjugated with the ring.",
    rubric: "Correct product: PhCH=CH–CO–CH3 (benzalacetone), E alkene. Explanation must include: benzaldehyde has no α-H (no self-aldol) and/or aldehyde is the more reactive electrophile. Full credit for structure + reasoning. Half credit for structure only. Deduct for acetone self-aldol product as major, for the addition product (β-hydroxy ketone) without noting dehydration, or for dibenzalacetone unless 2 equiv benzaldehyde is specified."
  },
  {
    id: "L29-04", lecture: 29, topic: "Intramolecular aldol", type: "mechanism",
    answer: [["CC1(O)CCCC(=O)C1", "β-hydroxy ketone (6-ring)"], ["CC1=CC(=O)CCC1", "3-methylcyclohex-2-enone"]],
    scheme: {"left": ["CC(=O)CCCC(C)=O"], "over": "NaOH", "under": "H2O, heat", "right": "?", "ask": "product + mechanism"},
    prompt: "Heptane-2,6-dione is treated with NaOH and heated. Draw the product and the mechanism. Explain why the alternative ring size does not form.",
    hint: "Two possible enolates; one closes a six-membered ring, the other a four-membered ring.",
    key: "Enolate at C1 (terminal CH3, or equivalently C7) attacks the C6 carbonyl → six-membered ring (β-hydroxy ketone), which dehydrates to 3-methylcyclohex-2-en-1-one. The alternative enolate at C3 attacking C6 would close a strained four-membered ring, which is disfavored. (Enolate at C3 attacking C2 would be a 3-ring — also not formed.)",
    rubric: "Check: product 3-methylcyclohex-2-enone (six-membered ring, conjugated enone, methyl on the β-carbon of the enone); mechanism with enolate from a terminal methyl attacking the distal ketone, alkoxide protonation, then E1cB dehydration; statement that the 4-membered ring is strained/unfavorable. Full credit for product + mechanism + ring-size explanation. Deduct for the 4-membered ring product, for a non-conjugated alkene, or for the wrong methyl position."
  },
  {
    id: "L29-05", lecture: 29, topic: "Aldol retrosynthesis", type: "synthesis",
    answer: [["CCCC=O", "butanal (×2)"]],
    scheme: {"left": "?", "over": "NaOH, heat", "right": [["CCC/C=C(/CC)C=O", ""]], "ask": "retrosynthesis — what is the starting aldehyde?"},
    prompt: "2-Ethylhex-2-enal is an aldol condensation product. Draw the retrosynthetic disconnection and identify the single starting aldehyde needed.",
    hint: "Break the C=C between α and β carbons; the β-carbon was a carbonyl, the α-carbon was the enolate carbon.",
    key: "Disconnect the C2=C3 double bond: the β carbon (C3) came from a carbonyl, the α carbon (C2, bearing the ethyl) came from the enolate. Both pieces are butanal (CH3CH2CH2CHO). So: 2 × butanal with NaOH, heat.",
    rubric: "Correct: identifies butanal as the sole starting material (self-aldol condensation of butanal). The disconnection must be at the C=C between the α and β carbons, with the β carbon shown as a former C=O and the α carbon as the former enolate. Full credit for correct disconnection + butanal. Deduct for choosing two different aldehydes (e.g. propanal + pentanal), for the wrong carbon count, or for disconnecting the wrong bond."
  },
  {
    id: "L29-06", lecture: 29, topic: "Directed aldol", type: "product",
    answer: [["O=C1CCCCC1C(O)c1ccccc1", "β-hydroxy ketone"]],
    scheme: {"left": ["O=C1CCCCC1"], "over": "1) LDA, THF, −78 °C  2) PhCHO", "under": "3) aq. NH4Cl", "right": "?", "extra": [["O=Cc1ccccc1", "PhCHO"]]},
    prompt: "Cyclohexanone is treated with LDA in THF at −78 °C, then benzaldehyde is added, then aqueous NH4Cl workup. Draw the product.",
    hint: "Directed (crossed) aldol: preform the ketone enolate so only one nucleophile exists.",
    key: "2-(hydroxy(phenyl)methyl)cyclohexanone: the cyclohexanone enolate adds to benzaldehyde's carbonyl; the mild workup protonates the alkoxide without dehydration. (Formed as a mixture of diastereomers.)",
    rubric: "Correct: cyclohexanone ring with a –CH(OH)Ph substituent at the α-carbon (C2). Full credit for that β-hydroxy ketone (stereochemistry not required; mixture acceptable). Deduct for the dehydrated enone (not under these cold/mild conditions), for addition at a non-alpha carbon, or for benzaldehyde acting as the nucleophile."
  },

  // ───────────── L30: Michael / conjugate addition ─────────────
  {
    id: "L30-01", lecture: 30, topic: "Michael addition", type: "mechanism",
    answer: [["CCOC(=O)C(C(=O)OCC)C1CCCC(=O)C1", "Michael adduct"]],
    scheme: {"left": ["CCOC(=O)CC(=O)OCC", "O=C1C=CCCC1"], "over": "cat. NaOEt", "under": "EtOH", "right": "?", "ask": "mechanism + product"},
    prompt: "Draw the mechanism of the Michael addition of diethyl malonate to cyclohex-2-en-1-one with catalytic NaOEt in EtOH, and the final product.",
    hint: "The stabilized enolate attacks the β-carbon (1,4-addition), giving an enolate that is protonated and tautomerizes.",
    key: "(1) EtO– deprotonates diethyl malonate (pKa 13) to the stabilized enolate. (2) The malonate carbanion attacks the β-carbon of the enone; the C=C electrons push into C=O giving the cyclohexanone enolate. (3) EtOH protonates the enolate (on carbon, or on O to give the enol which tautomerizes). Product: diethyl 2-(3-oxocyclohexyl)malonate — malonate attached at C3 of cyclohexanone.",
    rubric: "Check: malonate enolate formation; conjugate (1,4) addition arrows — nucleophile → β-carbon, C=C → C=O π, C=O π → O; resulting enolate protonated by EtOH; product with CH(CO2Et)2 on the ring carbon β to the ketone (C3 of cyclohexanone), carbonyl intact. Full credit for correct arrows and product. Deduct for 1,2-addition to the carbonyl, for attaching the malonate at the α-carbon, or for using a full equivalent of base as if stoichiometric."
  },
  {
    id: "L30-02", lecture: 30, topic: "1,2 vs 1,4 addition", type: "product",
    answer: [["CC1(O)C=CCCC1","(a) 1,2-addition"],["CCOC(=O)C(C(=O)OCC)C1CCCC(=O)C1","(b) 1,4-addition"]],
    scheme: {"left": ["O=C1C=CCCC1"], "over": "(a) CH3MgBr, ether; then H3O+", "under": "(b) CH2(CO2Et)2, cat. NaOEt, EtOH", "right": "?"},
    prompt: "Draw the major product when cyclohex-2-en-1-one is treated with (a) CH3MgBr then H3O+, and (b) diethyl malonate with catalytic NaOEt in EtOH.",
    hint: "Strongly basic, charge-localized nucleophiles add to the carbonyl (1,2); stabilized enolates add conjugate (1,4).",
    key: "(a) CH3MgBr: 1,2-addition → 1-methylcyclohex-2-en-1-ol (tertiary allylic alcohol, alkene retained). (b) Malonate enolate: 1,4-conjugate (Michael) addition → diethyl 2-(3-oxocyclohexyl)malonate (ketone retained, malonate at the β-carbon).",
    rubric: "Full credit: (a) 1-methylcyclohex-2-en-1-ol with OH and CH3 on the same carbon and the C=C intact; (b) cyclohexanone with CH(CO2Et)2 on C3 (β to the ketone), ketone intact, no C=C. Half credit if the two are swapped. Deduct for adding to the α-carbon or for products missing atoms."
  },
  {
    id: "L30-03", lecture: 30, topic: "Michael addition", type: "product",
    answer: [["CCOC(=O)C(CCC(C)=O)C(C)=O", "Michael adduct"], ["CC(=O)CCCC(C)=O", "heptane-2,6-dione"]],
    scheme: {"left": ["CCOC(=O)CC(C)=O", "C=CC(C)=O"], "over": "1) cat. NaOEt, EtOH", "under": "2) H3O+, heat", "right": "?", "ask": "Michael adduct, then final product"},
    prompt: "Ethyl acetoacetate is treated with NaOEt (cat.) and methyl vinyl ketone (but-3-en-2-one). Draw the Michael adduct. Then draw the product after hydrolysis/decarboxylation (H3O+, heat).",
    hint: "Michael acceptor = MVK; donor = acetoacetate enolate. Then the usual acetoacetic-ester endgame.",
    key: "Michael adduct: ethyl 2-acetyl-5-oxohexanoate (the acetoacetate α-carbon bonded to the CH2 that was the terminal alkene carbon of MVK). After hydrolysis and decarboxylation: heptane-2,6-dione (a 1,5-diketone).",
    rubric: "Check: adduct with CH(COCH3)(CO2Et) connected to CH2CH2COCH3 (new C–C bond to the β-carbon of MVK); then decarboxylated product 2,6-heptanedione. Full credit for both structures. Half credit for the adduct only. Deduct for 1,2-addition to MVK's carbonyl, or for losing the wrong carbonyl on decarboxylation."
  },
  {
    id: "L30-04", lecture: 30, topic: "Robinson annulation", type: "mechanism",
    answer: [["CC1(CCC(C)=O)C(=O)CCCC1=O", "Michael adduct"], ["CC12CCC(=O)C=C1CCCC2=O", "Wieland–Miescher ketone"]],
    scheme: {"left": ["CC1C(=O)CCCC1=O", "C=CC(C)=O"], "over": "NaOEt, EtOH", "under": "then heat", "right": "?", "ask": "both stages + intermediates"},
    prompt: "Draw the Robinson annulation of 2-methylcyclohexane-1,3-dione with methyl vinyl ketone (base, then heat). Show the Michael adduct, the intramolecular aldol product, and the final bicyclic enone (the Wieland–Miescher ketone). Label the two stages.",
    hint: "Stage 1: Michael addition. Stage 2: intramolecular aldol condensation forming a new six-membered ring.",
    key: "Stage 1 (Michael): the dione's enolate at C2 (between the carbonyls, bearing the methyl) adds to the β-carbon of MVK → 2-methyl-2-(3-oxobutyl)cyclohexane-1,3-dione (1,5-diketone). Stage 2 (aldol): enolate of the side-chain methyl ketone (terminal CH3) attacks one ring carbonyl → β-hydroxy ketone with a new 6-ring; dehydration gives the bicyclic enone — the Wieland–Miescher ketone (angular methyl at the ring fusion, enone in the new ring, ketone remaining in the original ring).",
    rubric: "Check: (1) Michael adduct with the 3-oxobutyl chain attached to the carbon bearing the methyl (quaternary center); (2) intramolecular aldol: enolate from the side-chain methyl ketone's CH3 attacking a ring C=O to form a six-membered ring; (3) dehydration to conjugated enone; final product is a bicyclic (decalin-type) enone with the angular methyl at the ring fusion and one remaining ketone. Full credit for all three structures with mechanism arrows. Partial for correct final product without intermediates. Deduct for the aldol closing a 4- or 5-membered ring, or for alkylating/attacking the wrong carbonyl."
  },
  {
    id: "L30-05", lecture: 30, topic: "Michael addition", type: "concept",
    answer: [["C=CC(C)=O", "enone — + builds at C=O carbon and β-carbon (see key)"]],
    scheme: {"left": ["C=CC(C)=O"], "over": "Nu⁻", "right": "?", "ask": "resonance structures"},
    prompt: "Explain with resonance structures why the β-carbon of an α,β-unsaturated ketone (e.g. methyl vinyl ketone) is electrophilic. Then draw the resonance-stabilized enolate formed after a nucleophile adds there.",
    hint: "Push the C=O π electrons onto oxygen, then push the C=C toward the carbonyl carbon.",
    key: "Resonance: C=C–C=O ↔ C=C–C+–O– ↔ +C–C=C–O–. The last form puts positive charge on the β-carbon, so both the carbonyl carbon (1,2) and the β-carbon (1,4) are electrophilic. After nucleophile addition to the β-carbon, the enolate Nu–C–C(–)–C=O ↔ Nu–C–C=C–O– is formed and then protonated.",
    rubric: "Check: three resonance structures of the enone with δ+/+ at the carbonyl carbon and the β-carbon; enolate after conjugate addition drawn in both resonance forms (charge on α-carbon and on O). Full credit for correct arrows and charges. Deduct for placing the + on the α-carbon, or for arrows moving in the wrong direction."
  },

  // ───────────── L31: Claisen ─────────────
  {
    id: "L31-01", lecture: 31, topic: "Claisen condensation", type: "mechanism",
    answer: [["CCOC(C)([O-])CC(=O)OCC", "tetrahedral intermediate"], ["CCOC(=O)CC(C)=O", "ethyl acetoacetate"]],
    scheme: {"left": ["CCOC(C)=O"], "over": "1) NaOEt (1 equiv), EtOH", "under": "2) H3O+", "right": "?", "ask": "full mechanism"},
    prompt: "Draw the full mechanism of the Claisen condensation of ethyl acetate with NaOEt (1 equiv) in EtOH, followed by H3O+ workup. Explain why a FULL equivalent of base is required.",
    hint: "The final deprotonation of the β-keto ester (pKa ~11) is what drives the otherwise unfavorable equilibrium.",
    key: "(1) EtO– removes an α-H from ethyl acetate → ester enolate. (2) The enolate attacks the carbonyl carbon of a second ethyl acetate → tetrahedral alkoxide intermediate. (3) The tetrahedral intermediate collapses, expelling EtO– → ethyl acetoacetate (β-keto ester). (4) EtO– deprotonates the doubly-α CH2 (pKa ≈ 11) to give the stabilized enolate — this step is highly favorable and drives the equilibrium; it consumes the base, so a full equivalent is needed. (5) H3O+ workup reprotonates to give ethyl acetoacetate.",
    rubric: "Check: enolate formation; nucleophilic acyl substitution — addition to C=O then elimination of ethoxide (tetrahedral intermediate must be shown); β-keto ester; deprotonation between the two carbonyls to the resonance-stabilized enolate; acid workup. Explanation: steps 1–3 are uphill; step 4 is a strongly favorable deprotonation that pulls the equilibrium and uses up the base stoichiometrically. Full credit for all 5 steps + explanation. Deduct for an aldol-type addition without ethoxide loss (leaving a tetrahedral/alcohol product), for skipping the tetrahedral intermediate, or for claiming catalytic base suffices."
  },
  {
    id: "L31-02", lecture: 31, topic: "Dieckmann condensation", type: "product",
    answer: [["CCOC(=O)C1CCCC1=O", "ethyl 2-oxocyclopentanecarboxylate"]],
    scheme: {"left": ["CCOC(=O)CCCCC(=O)OCC"], "over": "1) NaOEt, EtOH", "under": "2) H3O+", "right": "?"},
    prompt: "Draw the product of diethyl hexanedioate (diethyl adipate) treated with NaOEt in EtOH, then H3O+. Show the key ring-forming step with arrows.",
    hint: "Intramolecular Claisen = Dieckmann. Count ring atoms.",
    key: "Ethyl 2-oxocyclopentane-1-carboxylate: the enolate at C2 (α to one ester) attacks the other ester's carbonyl (C6) forming a five-membered ring; the tetrahedral intermediate expels EtO–. Product is a cyclic β-keto ester.",
    rubric: "Correct: five-membered ring with a ketone and an adjacent CO2Et (ethyl 2-oxocyclopentanecarboxylate). Ring-forming arrows: enolate carbon → ester C=O, C=O π → O, then O– collapses expelling EtO–. Full credit for correct product and arrows. Deduct for a six- or four-membered ring, for retaining both esters, or for an aldol-type product."
  },
  {
    id: "L31-03", lecture: 31, topic: "Crossed Claisen", type: "product",
    answer: [["CCOC(=O)CC(=O)c1ccccc1", "ethyl benzoylacetate"]],
    scheme: {"left": ["CCOC(=O)c1ccccc1", "CCOC(C)=O"], "over": "1) NaOEt, EtOH", "under": "2) H3O+", "right": "?"},
    prompt: "Ethyl benzoate and ethyl acetate are treated with NaOEt, then H3O+. Draw the major product and explain why this crossed Claisen works well.",
    hint: "One ester has no α-hydrogens.",
    key: "Product: ethyl benzoylacetate (ethyl 3-oxo-3-phenylpropanoate), PhC(=O)CH2CO2Et. Ethyl benzoate has no α-H, so it can only be the electrophile; the ethyl acetate enolate is the only nucleophile, so only one cross-product forms (plus some ethyl acetate self-Claisen if benzoate is not in excess).",
    rubric: "Correct product: PhCOCH2COOEt. Explanation: ethyl benzoate cannot enolize (no α-H) and serves only as the electrophilic partner. Full credit for structure + reason. Half credit for structure only. Deduct for the product with the phenyl on the α-carbon, or for an ester–ester self-condensation product given as major."
  },
  {
    id: "L31-04", lecture: 31, topic: "Claisen condensation", type: "concept",
    answer: [["CCOC(=O)C(C)(C)C(=O)C(C)C", "would-be product (no α-H between C=O's)"]],
    scheme: {"left": ["CCOC(=O)C(C)C"], "over": "NaOEt, EtOH", "right": "no reaction", "ask": "draw the would-be product; why does it fail?"},
    prompt: "Ethyl 2-methylpropanoate (ethyl isobutyrate) does NOT undergo Claisen condensation with NaOEt/EtOH. Draw the would-be product and explain why the reaction fails. What change would make it work?",
    hint: "Look at the α-carbon of the would-be β-keto ester. Can the base do its job?",
    key: "The would-be product, ethyl 2,2,4-trimethyl-3-oxopentanoate, has NO hydrogen on the carbon between the two carbonyls (it's quaternary), so the final driving deprotonation can't occur and the unfavorable equilibrium sits on the side of starting material. Fix: use a much stronger base (e.g. LDA at −78 °C, or NaH) so the enolate of the starting ester forms completely and irreversibly, then add the acylating partner.",
    rubric: "Check: correct would-be product with a quaternary α-carbon between the ketone and ester; explanation that there's no acidic α-H to drive the equilibrium; proposed fix using a strong base (LDA/NaH) to form the enolate quantitatively. Full credit for all three. Deduct for claiming the ester has no α-H at all (it has one), or for suggesting more NaOEt as the fix."
  },
  {
    id: "L31-05", lecture: 31, topic: "Claisen synthesis", type: "synthesis",
    answer: [["CCOC(=O)CC(C)=O", "ethyl acetoacetate"], ["CCOC(=O)C(CCC)C(C)=O", "alkylated"], ["CCCCC(C)=O", "2-hexanone"]],
    scheme: {"left": ["CCOC(C)=O"], "over": "?", "right": [["CCCCC(C)=O", ""]], "ask": "give reagents + intermediates"},
    prompt: "Starting from ethyl acetate and any alkyl halide, show a synthesis of 2-hexanone. Give reagents for every step and draw each intermediate.",
    hint: "Claisen → alkylation → hydrolysis/decarboxylation.",
    key: "(1) Ethyl acetate + NaOEt (1 equiv), then H3O+ → ethyl acetoacetate (Claisen). (2) NaOEt, then 1-bromopropane → ethyl 2-propyl-3-oxobutanoate (SN2 alkylation of the stabilized enolate). (3) H3O+, heat (hydrolysis + decarboxylation) → 2-hexanone, CH3COCH2CH2CH2CH3.",
    rubric: "Check: Claisen to ethyl acetoacetate; alkylation with a 3-carbon primary halide (propyl bromide/iodide); hydrolysis and decarboxylation to 2-hexanone (6 carbons). Full credit for correct reagents and intermediates. Deduct for the wrong halide length (butyl gives 2-heptanone; ethyl gives 2-pentanone), for forgetting decarboxylation, or for alkylating before the Claisen."
  },
  {
    id: "L31-06", lecture: 31, topic: "Mixed review", type: "synthesis",
    answer: [["CCOC(=O)C(CCC(C)=O)C(C)=O", "Michael adduct"], ["CC(=O)CCCC(C)=O", "1,5-diketone"], ["CC1=CC(=O)CCC1", "3-methylcyclohexenone"]],
    scheme: {"left": ["CCOC(=O)CC(C)=O", "C=CC(C)=O"], "over": "?", "right": [["CC1=CC(=O)CCC1", ""]], "ask": "propose a synthesis, name each step"},
    prompt: "Propose a synthesis of 3-methylcyclohex-2-en-1-one from ethyl acetoacetate and methyl vinyl ketone. Name each reaction type.",
    hint: "Michael, then hydrolysis/decarboxylation, then intramolecular aldol condensation.",
    key: "(1) NaOEt (cat.), MVK: Michael addition → ethyl 2-acetyl-5-oxohexanoate. (2) H3O+, heat: ester hydrolysis + decarboxylation → heptane-2,6-dione. (3) NaOH, heat: intramolecular aldol condensation → 3-methylcyclohex-2-en-1-one. (Alternatively steps 2 and 3 can be merged under basic hydrolysis conditions.)",
    rubric: "Check: Michael addition of the acetoacetate enolate to MVK; decarboxylation to 2,6-heptanedione; intramolecular aldol condensation closing the six-membered ring to 3-methylcyclohexenone. Full credit for correct sequence with reaction names and intermediates. Partial for correct intermediates without names. Deduct for skipping decarboxylation (would give a different ring substitution), or for an aldol closing a wrong-size ring."
  }
];
