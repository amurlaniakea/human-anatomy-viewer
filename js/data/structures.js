// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later

/**
 * 36 estructuras clínicas (#000001 a #000024) en las 7 capas.
 * Cada entrada incluye TA en latín, región, relaciones/origen-inserción,
 * inervación/irrigación, acción/función y perlas clínicas/enfermería.
 */
export const ANATOMY_STRUCTURES = [
  // --- 7. SISTEMA ÓSEO (1..6) ---
  {
    id: "b_cranium_facial",
    colorId: "#000001",
    layer: "bone",
    pinCode: "O1",
    focus: { x: 0, y: -188, scale: 2.3 },
    latin: "Cranium (Neurocranium et Viscerocranium)",
    name: {
      es: "Cráneo (Calvaria, Órbitas, Maxilar y Mandíbula)",
      en: "Cranium (Calvaria, Orbits, Maxilla & Mandible)",
      fr: "Crâne (Calvaria, Orbites, Maxillaire et Mandibule)"
    },
    region: { es: "Cabeza · Esqueleto Axial", en: "Head · Axial Skeleton", fr: "Tête · Squelette Axial" },
    overview: {
      es: "Caja ósea protectora del encéfalo y soporte estructural de cavidades orbitarias, nasales y bucal.",
      en: "Bony vault protecting the brain and supporting orbital, nasal, and oral cavities.",
      fr: "Boîte osseuse protégeant l'encéphale et soutenant les cavités orbitaires, nasales et buccale."
    },
    relations: {
      es: "Articula con el atlas (C1) en los cóndilos occipitales y con el hueso hioides mediante musculatura suprahioidea.",
      en: "Articulates with C1 at occipital condyles and connects to hyoid bone via suprahyoid muscles.",
      fr: "S'articule avec C1 aux condyles occipitaux et se relie à l'os hyoïde."
    },
    neurovascular: {
      es: "Irrigado por arterias carótidas externa e interna; drenado por plexos venosos y vena yugular interna.",
      en: "Supplied by external/internal carotid arteries; drained via venous plexuses and internal jugular vein.",
      fr: "Irrigué par les carotides externe/interne ; drainé par la veine jugulaire interne."
    },
    action: {
      es: "Protección encefálica de alta rigidez, inserción masticatoria y orientación de órganos sensoriales.",
      en: "High-rigidity encephalic protection, masticatory insertion, and sensory organ orientation.",
      fr: "Protection encéphalique, insertion masticatrice et soutien sensoriel."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El pterion es zona frágil sobre la arteria meníngea media; traumatismos laterales exigen vigilancia neurológica por hematoma epidural.",
      en: "Clinical/Nursing: The pterion overlies the middle meningeal artery; lateral head trauma requires neuro checks for epidural hematoma.",
      fr: "Clinique/Soins : Le ptérion couvre l'artère méningée moyenne ; surveiller l'hématome extradural après traumatisme temporal."
    }
  },
  {
    id: "b_spine_ribs",
    colorId: "#000002",
    layer: "bone",
    pinCode: "O2",
    focus: { x: 0, y: -62, scale: 1.95 },
    latin: "Columna vertebralis et Cavea thoracis",
    name: {
      es: "Columna Vertebral (C–T–L) y Parrilla Costal",
      en: "Vertebral Column (C–T–L) & Thoracic Rib Cage",
      fr: "Colonne Vertébrale (C–T–L) et Cage Thoracique"
    },
    region: { es: "Cuello, Tórax y Dorso · Esqueleto Axial", en: "Neck, Thorax & Back · Axial Skeleton", fr: "Cou, Thorax et Dos · Squelette Axial" },
    overview: {
      es: "Eje osteoligamentario segmentado (7 cervicales, 12 torácicas, 5 lumbares) y 12 pares costales articulados al esternón.",
      en: "Segmented osteoligamentous axis (7 cervical, 12 thoracic, 5 lumbar) and 12 rib pairs articulating with sternum.",
      fr: "Axe vertébral segmenté (7C, 12T, 5L) et 12 paires de côtes unies au sternum."
    },
    relations: {
      es: "Alberga la médula espinal en el conducto vertebral; las costillas protegen corazón, pulmones e hígado superior.",
      en: "Encloses spinal cord in vertebral canal; ribs shield heart, lungs, and superior liver.",
      fr: "Protège la moelle épinière ; les côtes abritent cœur, poumons et dôme hépatique."
    },
    neurovascular: {
      es: "Arterias vertebrales, intercostales posteriores/anteriores y lumbares; plexos venosos vertebrales.",
      en: "Vertebral, posterior/anterior intercostal, and lumbar arteries; vertebral venous plexuses.",
      fr: "Artères vertébrales, intercostales et lombaires ; plexus veineux vertébraux."
    },
    action: {
      es: "Transmisión de cargas axiales, movilidad raquídea y expansión torácica inspiratoria.",
      en: "Axial load transfer, spinal mobility, and inspiratory thoracic expansion.",
      fr: "Transmission des charges axiales, mobilité rachidienne et ampliation thoracique."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El paquete vasculonervioso intercostal discurre bajo el borde inferior de cada costilla; toracocentesis o drenaje pleural se realizan por el borde superior costal.",
      en: "Clinical/Nursing: Intercostal neurovascular bundle runs along inferior rib border; thoracentesis/chest tubes enter above the superior rib margin.",
      fr: "Clinique/Soins : Le pédicule intercostal longe le bord inférieur de la côte ; ponction/drainage au bord supérieur de la côte sous-jacente."
    }
  },
  {
    id: "b_clavicle_scapula",
    colorId: "#000003",
    layer: "bone",
    pinCode: "O3",
    focus: { x: -45, y: -112, scale: 2.1 },
    latin: "Cingulum pectorale (Clavicula et Scapula)",
    name: {
      es: "Cintura Escapular (Clavícula y Escápula)",
      en: "Pectoral Girdle (Clavicle & Scapula)",
      fr: "Ceinture Pectorale (Clavicule et Scapula)"
    },
    region: { es: "Hombro · Esqueleto Apendicular Superior", en: "Shoulder · Upper Appendicular Skeleton", fr: "Épaule · Squelette Appendiculaire Supérieur" },
    overview: {
      es: "Conecta el esqueleto axial con el miembro superior mediante la articulación esternoclavicular y la cavidad glenoidea.",
      en: "Links axial skeleton to upper limb via sternoclavicular joint and glenoid cavity.",
      fr: "Relie le squelette axial au membre supérieur via la clavicule et la cavité glénoïdale."
    },
    relations: {
      es: "La clavícula es subcutánea en todo su trayecto; la escápula se desliza sobre las costillas 2.ª a 7.ª.",
      en: "Clavicle is subcutaneous along its length; scapula glides over ribs 2–7.",
      fr: "Clavicule sous-cutanée ; scapula glissant sur les côtes 2 à 7."
    },
    neurovascular: {
      es: "Arteria supraescapular, transversa del cuello y ramas toracoacromiales; plexo braquial infraclavicular.",
      en: "Suprascapular, transverse cervical, and thoracoacromial arteries; infraclavicular brachial plexus.",
      fr: "Artères suprascapulaire, transverse du cou et thoraco-acromiale ; plexus brachial."
    },
    action: {
      es: "Amplía el rango funcional de la articulación glenohumeral y estabiliza el hombro.",
      en: "Expands glenohumeral range of motion and stabilizes shoulder girdle.",
      fr: "Élargit l'amplitude gléno-humérale et stabilise l'épaule."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La fractura clavicular suele ocurrir en el tercio medio; vigilar pulso radial y sensibilidad distal ante desplazamiento.",
      en: "Clinical/Nursing: Clavicle fractures commonly occur at the middle third; assess radial pulse and distal sensation if displaced.",
      fr: "Clinique/Soins : Fractures fréquentes au tiers moyen de la clavicule ; vérifier le pouls radial et la sensibilité distale."
    }
  },
  {
    id: "b_humerus_forearm",
    colorId: "#000004",
    layer: "bone",
    pinCode: "O4",
    focus: { x: -82, y: -15, scale: 1.9 },
    latin: "Humerus, Radius et Ulna",
    name: {
      es: "Húmero, Radio y Ulna (Miembro Superior)",
      en: "Humerus, Radius & Ulna (Upper Limb)",
      fr: "Humérus, Radius et Ulna (Membre Supérieur)"
    },
    region: { es: "Brazo y Antebrazo", en: "Arm & Forearm", fr: "Bras et Avant-bras" },
    overview: {
      es: "Hueso largo del brazo (húmero) articulado en el codo con radio (lateral en posición anatómica) y ulna (medial).",
      en: "Long bone of arm (humerus) articulating at elbow with lateral radius and medial ulna.",
      fr: "Humérus articulé au coude avec le radius (latéral) et l'ulna (médial)."
    },
    relations: {
      es: "El cuello quirúrgico humeral contacta con el nervio axilar; el surco radial aloja al nervio radial.",
      en: "Surgical neck of humerus contacts axillary nerve; radial groove houses radial nerve.",
      fr: "Col chirurgical en rapport avec le nerf axillaire ; sillon radial avec le nerf radial."
    },
    neurovascular: {
      es: "Arterias braquial, braquial profunda, radial y ulnar; venas braquiales y superficiales del brazo.",
      en: "Brachial, deep brachial, radial, and ulnar arteries; brachial and superficial arm veins.",
      fr: "Artères brachiale, brachiale profonde, radiale et ulnaire ; veines du membre supérieur."
    },
    action: {
      es: "Palanca principal para flexión/extensión del codo y pronosupinación radioulnar.",
      en: "Primary lever for elbow flexion/extension and radioulnar pronation/supination.",
      fr: "Levier de flexion/extension du coude et de pronosupination."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Tras fractura supracondílea o del cuello humeral, valorar extensión de muñeca/dedos (nervio radial) y abducción deltoidea (nervio axilar).",
      en: "Clinical/Nursing: After supracondylar or humeral neck fracture, test wrist/finger extension (radial nerve) and deltoid abduction (axillary nerve).",
      fr: "Clinique/Soins : Après fracture humérale, tester l'extension du poignet (nerf radial) et l'abduction de l'épaule (nerf axillaire)."
    }
  },
  {
    id: "b_pelvis_sacrum",
    colorId: "#000005",
    layer: "bone",
    pinCode: "O5",
    focus: { x: 0, y: 86, scale: 2.0 },
    latin: "Cingulum pelvicum (Os coxae et Os sacrum)",
    name: {
      es: "Cintura Pélvica (Coxales, Sacro y Sínfisis Púbica)",
      en: "Pelvic Girdle (Hip Bones, Sacrum & Pubic Symphysis)",
      fr: "Ceinture Pelvienne (Os Coxaux, Sacrum et Symphyse)"
    },
    region: { es: "Pelvis · Transición Axial-Apendicular", en: "Pelvis · Axial-Appendicular Junction", fr: "Bassin · Jonction Axiale-Appendiculaire" },
    overview: {
      es: "Anillo osteoarticular formado por ambos huesos coxales (ilion, isquion, pubis) y el sacro posterior.",
      en: "Osteoarticular ring formed by paired hip bones (ilium, ischium, pubis) and posterior sacrum.",
      fr: "Anneau ostéo-articulaire formé des os coxaux et du sacrum."
    },
    relations: {
      es: "Contiene vísceras pélvicas, vejiga urinaria, recto y estructuras reproductoras; recibe cabezas femorales en el acetábulo.",
      en: "Houses pelvic viscera, urinary bladder, rectum, and reproductive structures; receives femoral heads in acetabulum.",
      fr: "Contient les viscères pelviens, vessie et rectum ; reçoit les têtes fémorales à l'acétabulum."
    },
    neurovascular: {
      es: "Arterias y venas ilíacas internas y externas; plexos sacro y lumbosacro.",
      en: "Internal and external iliac arteries/veins; sacral and lumbosacral plexuses.",
      fr: "Artères et veines iliaques internes/externes ; plexus sacré."
    },
    action: {
      es: "Transferencia de peso desde el tronco a los miembros inferiores y protección visceral pélvica.",
      en: "Weight transfer from trunk to lower limbs and pelvic visceral protection.",
      fr: "Transfert du poids du tronc vers les membres inférieurs et protection viscérale."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La cresta ilíaca (nivel L4) y las espinas ilíacas anterosuperiores son referencias clave para punción lumbar, palpación obstétrica y drenajes.",
      en: "Clinical/Nursing: Iliac crest (L4 landmark) and ASIS guide lumbar puncture, obstetric palpation, and surgical landmarks.",
      fr: "Clinique/Soins : La crête iliaque (repère L4) et l'EIAS guident la ponction lombaire et la palpation clinique."
    }
  },
  {
    id: "b_femur_tibia_fibula",
    colorId: "#000006",
    layer: "bone",
    pinCode: "O6",
    focus: { x: 42, y: 156, scale: 1.85 },
    latin: "Femur, Patella, Tibia et Fibula",
    name: {
      es: "Fémur, Rótula, Tibia y Fíbula (Miembro Inferior)",
      en: "Femur, Patella, Tibia & Fibula (Lower Limb)",
      fr: "Fémur, Patella, Tibia et Fibula (Membre Inférieur)"
    },
    region: { es: "Muslo y Pierna", en: "Thigh & Leg", fr: "Cuisse et Jambe" },
    overview: {
      es: "Fémur como hueso más largo y resistente, rótula sesamoidea, tibia de carga principal y fíbula lateral de estabilización.",
      en: "Femur as longest/strongest bone, sesamoid patella, weight-bearing tibia, and stabilizing lateral fibula.",
      fr: "Fémur (os le plus long), patella, tibia (portant) et fibula latérale."
    },
    relations: {
      es: "El cuello de la fíbula rodea al nervio fibular común; el borde anterior de la tibia es subcutáneo.",
      en: "Fibular neck wraps around common fibular nerve; anterior tibial border is subcutaneous.",
      fr: "Col de la fibula en rapport avec le nerf fibulaire commun ; bord tibial antérieur sous-cutané."
    },
    neurovascular: {
      es: "Arterias femoral, poplítea, tibial anterior/posterior y fibular; venas safenas y profundas.",
      en: "Femoral, popliteal, anterior/posterior tibial, and fibular arteries; saphenous and deep veins.",
      fr: "Artères fémorale, poplitée, tibiales et fibulaire ; veines saphènes et profondes."
    },
    action: {
      es: "Soporte de carga en bipedestación, marcha, carrera y transmisión de fuerza muscular a tobillo/pie.",
      en: "Stance load support, walking/running mechanics, and muscular force transfer to ankle/foot.",
      fr: "Soutien en station debout, locomotion et transmission des forces au pied."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Compresión o trauma en el cuello de la fíbula puede lesionar el nervio fibular común y producir pie caído ('steppage').",
      en: "Clinical/Nursing: Trauma or compression at the fibular neck can injure the common fibular nerve, causing foot drop ('steppage' gait).",
      fr: "Clinique/Soins : L'atteinte du nerf fibulaire commun au col de la fibula entraîne un pied tombant (steppage)."
    }
  },

  // --- 6. ENDOCRINO Y ÓRGANOS VISCERALES (7..12) ---
  {
    id: "e_pituitary_thyroid",
    colorId: "#000007",
    layer: "endocrine",
    pinCode: "E1",
    focus: { x: 0, y: -132, scale: 2.3 },
    latin: "Glandula thyroidea et Hypophysis",
    name: {
      es: "Glándula Tiroides y Eje Hipotálamo-Hipofisario",
      en: "Thyroid Gland & Hypothalamic-Pituitary Axis",
      fr: "Glande Thyroïde et Axe Hypothalamo-Hypophysaire"
    },
    region: { es: "Silla Turca y Región Cervical Anterior", en: "Sella Turcica & Anterior Neck", fr: "Selle Turcique et Région Cervicale Antérieure" },
    overview: {
      es: "Glándula endocrina bilobulada anterior a la tráquea (C5–T1) integrada con la regulación neuroendocrina central.",
      en: "Bilobed endocrine gland anterior to trachea (C5–T1) integrated with central neuroendocrine control.",
      fr: "Glande thyroïde bilobée pré-trachéale (C5–T1) couplée à l'axe hypothalamo-hypophysaire."
    },
    relations: {
      es: "Rodea lateralmente cartílagos tiroides/cricoideo y tráquea; glándulas paratiroides en cara posterior.",
      en: "Flanks thyroid/cricoid cartilages and trachea; parathyroid glands lie on posterior aspect.",
      fr: "Encadre le larynx et la trachée ; parathyroïdes sur la face postérieure."
    },
    neurovascular: {
      es: "Arterias tiroideas superior e inferior; venas tiroideas superior, media e inferior; nervio laríngeo recurrente.",
      en: "Superior and inferior thyroid arteries; superior, middle, and inferior thyroid veins; recurrent laryngeal nerve.",
      fr: "Artères thyroïdiennes supérieure/inférieure ; veines thyroïdiennes ; nerf laryngé récurrent."
    },
    action: {
      es: "Síntesis de T3/T4 y calcitonina; control del metabolismo basal, termogénesis y calcemia.",
      en: "T3/T4 and calcitonin synthesis; control of basal metabolic rate, thermogenesis, and calcium balance.",
      fr: "Sécrétion de T3/T4 et calcitonine ; métabolisme basal, thermogénèse et calcémie."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: En cirugía tiroidea o bocio voluminoso, vigilar ronquera/disfonía por proximidad del nervio laríngeo recurrente y tetania por hipocalcemia.",
      en: "Clinical/Nursing: Post-thyroidectomy, monitor hoarseness/stridor (recurrent laryngeal nerve proximity) and hypocalcemic tetany.",
      fr: "Clinique/Soins : Surveiller la voix (nerf laryngé récurrent) et l'hypocalcémie après chirurgie thyroïdienne."
    }
  },
  {
    id: "e_lungs_trachea",
    colorId: "#000008",
    layer: "endocrine",
    pinCode: "E2",
    focus: { x: 0, y: -74, scale: 1.9 },
    latin: "Trachea et Pulmones (Dexter et Sinister)",
    name: {
      es: "Tráquea y Pulmones (Intercambio Gaseoso)",
      en: "Trachea & Lungs (Gas Exchange)",
      fr: "Trachée et Poumons (Échanges Gazeux)"
    },
    region: { es: "Cavidad Torácica · Aparato Respiratorio", en: "Thoracic Cavity · Respiratory System", fr: "Cavité Thoracique · Appareil Respiratoire" },
    overview: {
      es: "Vía aérea cartilaginosa bifurcada en carina hacia pulmón derecho (3 lóbulos) e izquierdo (2 lóbulos + língula).",
      en: "Cartilaginous airway bifurcating at carina into right lung (3 lobes) and left lung (2 lobes + lingula).",
      fr: "Trachée bifurquant à la carène vers poumon droit (3 lobes) et gauche (2 lobes)."
    },
    relations: {
      es: "Separados por el mediastino; cubiertos por pleura visceral y parietal con espacio pleural virtual.",
      en: "Separated by mediastinum; invested by visceral and parietal pleura with potential pleural cavity.",
      fr: "Séparés par le médiastin ; entourés des feuillets pleuraux."
    },
    neurovascular: {
      es: "Circulación pulmonar (arterias/venas pulmonares) para hematosis y arterias bronquiales para nutrición parenquimatosa.",
      en: "Pulmonary circulation (pulmonary arteries/veins) for gas exchange and bronchial arteries for parenchymal nutrition.",
      fr: "Circulation pulmonaire (hématose) et artères bronchiques (nutrition tissulaire)."
    },
    action: {
      es: "Ventilación alveolar, difusión de O2 y eliminación de CO2, además de regulación ácido-base.",
      en: "Alveolar ventilation, O2 diffusion and CO2 elimination, plus acid-base homeostasis.",
      fr: "Ventilation alvéolaire, échanges O2/CO2 et régulation acido-basique."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Auscultar bases y vértices comparativamente; el bronquio principal derecho es más ancho y vertical, favoreciendo aspiraciones.",
      en: "Clinical/Nursing: Auscultate bases and apices bilaterally; right main bronchus is wider and more vertical, making aspiration more common on the right.",
      fr: "Clinique/Soins : La bronche souche droite est plus verticale et large, favorisant l'inhalation de corps étrangers."
    }
  },
  {
    id: "e_liver_gallbladder",
    colorId: "#000009",
    layer: "endocrine",
    pinCode: "E3",
    focus: { x: -24, y: -14, scale: 2.1 },
    latin: "Hepar et Vesica biliaris",
    name: {
      es: "Hígado y Vesícula Biliar",
      en: "Liver & Gallbladder",
      fr: "Foie et Vésicule Biliaire"
    },
    region: { es: "Hipocondrio Derecho y Epigastrio", en: "Right Hypochondrium & Epigastrium", fr: "Hypocondre Droit et Épigastre" },
    overview: {
      es: "Mayor glándula del organismo bajo la cúpula diafragmática derecha; almacena y concentra bilis en la vesícula biliar.",
      en: "Largest gland in body beneath right hemidiaphragm; gallbladder stores and concentrates bile.",
      fr: "Plus grande glande sous la coupole diaphragmatique droite ; vésicule biliaire réservoir de bile."
    },
    relations: {
      es: "Contacta con diafragma, estómago, duodeno, flexura cólica derecha y riñón derecho.",
      en: "Related to diaphragm, stomach, duodenum, right colic flexure, and right kidney.",
      fr: "En rapport avec diaphragme, estomac, duodénum, côlon droit et rein droit."
    },
    neurovascular: {
      es: "Doble irrigación: vena porta hepática (~75% flujo) y arteria hepática propia (~25%); drenaje por venas hepáticas a VCI.",
      en: "Dual supply: hepatic portal vein (~75% flow) and proper hepatic artery (~25%); hepatic veins drain to IVC.",
      fr: "Double apport : veine porte (~75 %) et artère hépatique propre (~25 %) ; veines hépatiques vers VCI."
    },
    action: {
      es: "Metabolismo de carbohidratos/lípidos/proteínas, síntesis de albúmina y factores de coagulación, detoxificación y secreción biliar.",
      en: "Carbohydrate/lipid/protein metabolism, albumin and clotting factor synthesis, detoxification, and bile secretion.",
      fr: "Métabolisme énergétique, synthèse protéique/coagulation, détoxication et sécrétion biliaire."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Dolor cólico biliar en hipocondrio derecho puede irradiar al hombro/escápula derecha por irritación diafragmática (nervio frénico C3–C5).",
      en: "Clinical/Nursing: Biliary colic in RUQ may refer to right shoulder/scapula via diaphragmatic irritation (phrenic nerve C3–C5).",
      fr: "Clinique/Soins : Douleur biliaire irradiant vers l'épaule droite par irritation diaphragmatique (nerf phrénique C3–C5)."
    }
  },
  {
    id: "e_stomach_pancreas",
    colorId: "#00000a",
    layer: "endocrine",
    pinCode: "E4",
    focus: { x: 18, y: 2, scale: 2.1 },
    latin: "Gaster et Pancreas",
    name: {
      es: "Estómago y Páncreas (Exocrino y Endocrino)",
      en: "Stomach & Pancreas (Exocrine & Endocrine)",
      fr: "Estomac et Pancréas (Exocrine et Endocrine)"
    },
    region: { es: "Epigastrio y Cuadrante Superior Izquierdo", en: "Epigastrium & Left Upper Quadrant", fr: "Épigastre et Quadrant Supérieur Gauche" },
    overview: {
      es: "Reservorio gástrico muscular con secreción ácida/pepsina y glándula pancreática (jugo pancreático e islotes de Langerhans).",
      en: "Muscular gastric reservoir secreting acid/pepsin paired with pancreas (digestive enzymes and Langerhans islets).",
      fr: "Estomac digestif et pancréas (enzymes digestives exocrines et îlots endocrines)."
    },
    relations: {
      es: "Páncreas retroperitoneal/secundario en marco duodenal hasta el hilio esplénico; estómago anterior a bolsa omental.",
      en: "Pancreas lies across posterior abdominal wall from duodenal C-loop to spleen; stomach anterior to omental bursa.",
      fr: "Pancréas dans le cadre duodénal jusqu'à la rate ; estomac en avant de la bourse omentale."
    },
    neurovascular: {
      es: "Tronco celíaco (arterias gástricas, gastroduodenal, esplénica) y arcadas pancreatoduodenales; nervios vagos.",
      en: "Celiac trunk (gastric, gastroduodenal, splenic arteries) and pancreaticoduodenal arcades; vagus nerves.",
      fr: "Tronc cœliaque (artères gastriques, gastroduodénale, splénique) ; nerfs vagues."
    },
    action: {
      es: "Digestión química/mecánica gástrica y regulación glucémica mediante insulina, glucagón y somatostatina.",
      en: "Gastric mechanical/chemical digestion and glycemic control via insulin, glucagon, and somatostatin.",
      fr: "Digestion gastrique et régulation glycémique (insuline, glucagon)."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: En pancreatitis aguda o úlcera péptica posterior, el dolor epigástrico puede irradiar en cinturón hacia el dorso; monitorizar glucemia y amilasa/lipasa.",
      en: "Clinical/Nursing: Pancreatitis or posterior ulcer pain may radiate to the back; monitor blood glucose, fluid balance, and lipase.",
      fr: "Clinique/Soins : Douleur épigastrique irradiant vers le dos en cas de pancréatite ; surveiller glycémie et hydratation."
    }
  },
  {
    id: "e_kidneys_adrenals",
    colorId: "#00000b",
    layer: "endocrine",
    pinCode: "E5",
    focus: { x: 26, y: 26, scale: 2.0 },
    latin: "Renes et Glandulae suprarenales",
    name: {
      es: "Riñones y Glándulas Suprarrenales",
      en: "Kidneys & Suprarenal (Adrenal) Glands",
      fr: "Reins et Glandes Surrénales"
    },
    region: { es: "Retroperitoneo (T12–L3)", en: "Retroperitoneum (T12–L3)", fr: "Rétropéritoine (T12–L3)" },
    overview: {
      es: "Órganos urinarios retroperitoneales coronados por glándulas suprarrenales (corteza esteroidea y médula catecolaminérgica).",
      en: "Retroperitoneal urinary organs capped by adrenal glands (steroid cortex and catecholamine-secreting medulla).",
      fr: "Reins rétropéritonéaux surmontés des glandes surrénales (corticosurrénale et médullosurrénale)."
    },
    relations: {
      es: "El riñón derecho desciende ligeramente más por el hígado; cara posterior en relación con diafragma y psoas.",
      en: "Right kidney sits slightly lower due to liver; posterior surface abuts diaphragm and psoas major.",
      fr: "Rein droit légèrement plus bas sous le foie ; face postérieure au contact du psoas."
    },
    neurovascular: {
      es: "Arterias renales directas desde aorta abdominal y venas renales hacia VCI; arterias suprarrenales superior/media/inferior.",
      en: "Renal arteries directly from abdominal aorta and renal veins to IVC; superior/middle/inferior suprarenal arteries.",
      fr: "Artères rénales issues de l'aorte abdominale et veines rénales vers la VCI."
    },
    action: {
      es: "Filtración glomerular, balance hidroelectrolítico/ácido-base, eritropoyetina y respuesta al estrés (cortisol/adrenalina).",
      en: "Glomerular filtration, fluid/electrolyte/acid-base balance, erythropoietin, and stress hormone release.",
      fr: "Filtration glomérulaire, équilibre hydro-électrolytique, érythropoïétine et sécrétion surrénalienne."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La percusión costovertebral (puño-percusión) evalúa sensibilidad renal; registrar diuresis horaria (≥0.5 mL/kg/h en adulto) en pacientes críticos.",
      en: "Clinical/Nursing: Costovertebral angle percussion assesses renal tenderness; track hourly urine output (≥0.5 mL/kg/h in adults) in acute care.",
      fr: "Clinique/Soins : La fosse lombaire guide l'examen rénal ; surveiller la diurèse horaire (≥0,5 mL/kg/h chez l'adulte)."
    }
  },
  {
    id: "e_intestines_pelvic",
    colorId: "#00000c",
    layer: "endocrine",
    pinCode: "E6",
    focus: { x: 0, y: 48, scale: 1.95 },
    latin: "Intestinum tenue et Intestinum crassum",
    name: {
      es: "Intestino Delgado, Colon y Vejiga Urinaria",
      en: "Small Intestine, Colon & Urinary Bladder",
      fr: "Intestin Grêle, Côlon et Vessie"
    },
    region: { es: "Cavidad Abdominopélvica", en: "Abdominopelvic Cavity", fr: "Cavité Abdominopelvienne" },
    overview: {
      es: "Asas yeyunoileales de absorción, marco cólico (ciego/apéndice, colon ascendente, transverso, descendente, sigmoide) y reservorio vesical.",
      en: "Jejunoileal absorptive loops, colonic frame (cecum/appendix, ascending, transverse, descending, sigmoid), and urinary bladder.",
      fr: "Intestin grêle absorbant, cadre colique (caeco-appendice, côlons) et vessie."
    },
    relations: {
      es: "Fosa ilíaca derecha alberga ciego/apéndice; fosa ilíaca izquierda el colon sigmoide; vejiga en pelvis menor retropúbica.",
      en: "RLQ contains cecum/appendix; LLQ contains sigmoid colon; bladder lies retropubic in lesser pelvis.",
      fr: "FID : caecum/appendice ; FIG : côlon sigmoïde ; vessie rétropubienne."
    },
    neurovascular: {
      es: "Arterias mesentéricas superior e inferior, plexo entérico y drenaje portal/sistémico.",
      en: "Superior and inferior mesenteric arteries, enteric nervous plexus, and portal/systemic venous drainage.",
      fr: "Artères mésentériques supérieure et inférieure, plexus entérique et drainage veineux."
    },
    action: {
      es: "Absorción de nutrientes y agua, microbiota y propulsión peristáltica hacia defecación y micción.",
      en: "Nutrient and water absorption, microbiota function, and peristaltic propulsion toward defecation and micturition.",
      fr: "Absorption hydro-électrolytique, microbiote, transit intestinal et miction."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El punto de McBurney (tercio lateral de línea EIAS-ombligo) orienta en apendicitis aguda; la auscultación abdominal precede siempre a la palpación.",
      en: "Clinical/Nursing: McBurney's point (one-third from ASIS to umbilicus) guides appendicitis exam; auscultate bowel sounds before palpation.",
      fr: "Clinique/Soins : Le point de McBurney guide l'examen appendiculaire ; ausculter l'abdomen avant de palper."
    }
  },

  // --- 5. SISTEMA NERVIOSO (13..18) ---
  {
    id: "n_brain_stem",
    colorId: "#00000d",
    layer: "nervous",
    pinCode: "N1",
    focus: { x: 0, y: -186, scale: 2.3 },
    latin: "Encephalon (Cerebrum, Cerebellum et Truncus encephali)",
    name: {
      es: "Encéfalo (Hemisferios, Cerebelo y Tronco Encefálico)",
      en: "Brain (Cerebral Hemispheres, Cerebellum & Brainstem)",
      fr: "Encéphale (Hémisphères, Cervelet et Tronc Cérébral)"
    },
    region: { es: "Cavidad Craneal · Sistema Nervioso Central", en: "Cranial Cavity · Central Nervous System", fr: "Cavité Crânienne · Système Nerveux Central" },
    overview: {
      es: "Centro de integración cortical, coordinación cerebelosa y núcleos vitales del tronco encefálico (mesencéfalo, puente, bulbo).",
      en: "Cortical integration hub, cerebellar coordination center, and vital brainstem nuclei (midbrain, pons, medulla).",
      fr: "Centre d'intégration corticale, cervelet et noyaux vitaux du tronc cérébral."
    },
    relations: {
      es: "Envuelto por duramadre, aracnoides y piamadre con LCR en ventrículos y espacio subaracnoideo.",
      en: "Invested by dura, arachnoid, and pia mater with CSF circulating in ventricles and subarachnoid space.",
      fr: "Entouré des méninges avec circulation du liquide cérébro-spinal (LCS)."
    },
    neurovascular: {
      es: "Polígono arterial cerebral (circulación carotídea interna y vertebrobasilar); senos durales y venas cerebrales.",
      en: "Cerebral arterial circle (internal carotid and vertebrobasilar systems); dural venous sinuses.",
      fr: "Cercle artériel du cerveau (carotides internes et système vertébro-basilaire) ; sinus veineux."
    },
    action: {
      es: "Cognición, control motor voluntario, sensibilidad, equilibrio y regulación cardiorrespiratoria basal.",
      en: "Cognition, voluntary motor control, sensation, balance, and baseline cardiorespiratory control.",
      fr: "Fonctions cognitives, motricité, sensibilité, équilibre et régulation végétative."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La escala de Glasgow (GCS) y el diámetro/reactividad pupilar detectan precozmente hipertensión intracraneal o herniación.",
      en: "Clinical/Nursing: Glasgow Coma Scale (GCS) and pupil size/reactivity detect early raised intracranial pressure or herniation.",
      fr: "Clinique/Soins : Le score de Glasgow et la pupillométrie dépistent précocement l'hypertension intracrânienne."
    }
  },
  {
    id: "n_spinal_cord",
    colorId: "#00000e",
    layer: "nervous",
    pinCode: "N2",
    focus: { x: 0, y: -35, scale: 1.9 },
    latin: "Medulla spinalis et Cauda equina",
    name: {
      es: "Médula Espinal y Cola de Caballo",
      en: "Spinal Cord & Cauda Equina",
      fr: "Moelle Épinière et Queue de Cheval"
    },
    region: { es: "Conducto Vertebral · Sistema Nervioso Central", en: "Vertebral Canal · Central Nervous System", fr: "Canal Vertébral · Système Nerveux Central" },
    overview: {
      es: "Cordón nervioso segmentado desde el foramen magno hasta el cono medular (L1–L2 en adulto), prolongado por raíces lumbosacras.",
      en: "Segmented neural cord from foramen magnum to conus medullaris (L1–L2 in adults), continued by lumbosacral roots.",
      fr: "Moelle spinale du foramen magnum au cône médullaire (L1–L2) et racines de la queue de cheval."
    },
    relations: {
      es: "Rodeada por líquido cefalorraquídeo y meninges espinales; emite 31 pares de nervios espinales.",
      en: "Bathed in CSF within spinal meninges; gives rise to 31 pairs of spinal nerves.",
      fr: "Entourée de LCS et des méninges ; origine de 31 paires de nerfs spinaux."
    },
    neurovascular: {
      es: "Arteria espinal anterior, arterias espinales posteriores y arteria radicular magna de Adamkiewicz.",
      en: "Anterior spinal artery, posterior spinal arteries, and radicular artery of Adamkiewicz.",
      fr: "Artère spinale antérieure, artères spinales postérieures et artère d'Adamkiewicz."
    },
    action: {
      es: "Conducción ascendente sensitiva y descendente motora, además de arcos reflejos segmentarios.",
      en: "Ascending sensory and descending motor conduction, plus segmental spinal reflexes.",
      fr: "Voies sensitives/motrices et réflexes médullaires segmentaires."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La punción lumbar en adultos se realiza por debajo de L2 (habitualmente L3–L4 o L4–L5) para evitar lesionar el cono medular.",
      en: "Clinical/Nursing: Adult lumbar puncture is performed below L2 (typically L3–L4 or L4–L5) to avoid injuring the conus medullaris.",
      fr: "Clinique/Soins : Ponction lombaire chez l'adulte en L3–L4 ou L4–L5, sous le cône médullaire."
    }
  },
  {
    id: "n_brachial_plexus",
    colorId: "#00000f",
    layer: "nervous",
    pinCode: "N3",
    focus: { x: -58, y: -98, scale: 2.15 },
    latin: "Plexus brachialis (C5–T1)",
    name: {
      es: "Plexo Braquial (Raíces C5–T1 y Troncos)",
      en: "Brachial Plexus (C5–T1 Roots & Trunks)",
      fr: "Plexus Brachial (Racines C5–T1 et Troncs)"
    },
    region: { es: "Triángulo Cervical Posterior y Axila", en: "Posterior Cervical Triangle & Axilla", fr: "Région Supraclaviculaire et Axillaire" },
    overview: {
      es: "Red nerviosa formada por ramos anteriores de C5–C8 y T1 que origina la inervación motora y sensitiva del miembro superior.",
      en: "Nerve network from C5–C8 and T1 anterior rami giving motor and sensory supply to the upper extremity.",
      fr: "Réseau nerveux issu des rameaux ventraux C5–T1 destinés au membre supérieur."
    },
    relations: {
      es: "Emergen entre músculos escalenos anterior y medio junto a la arteria subclavia; atraviesa la axila.",
      en: "Emerges between anterior and middle scalenes alongside subclavian artery; courses through axilla.",
      fr: "Passe entre scalènes antérieur et moyen avec l'artère subclavière puis dans l'aisselle."
    },
    neurovascular: {
      es: "Relación estrecha con arterias subclavia y axilar; irrigación vasa nervorum segmentaria.",
      en: "Closely related to subclavian and axillary arteries; segmental vasa nervorum supply.",
      fr: "Rapport étroit avec les artères subclavière et axillaire."
    },
    action: {
      es: "Coordina musculatura escapulohumeral, del brazo, antebrazo y mano, y recoge sensibilidad cutánea.",
      en: "Coordinates shoulder, arm, forearm, and hand musculature and conveys cutaneous sensation.",
      fr: "Commande motrice et sensitive du membre supérieur et de la main."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La tracción excesiva del ángulo hombro-cuello (C5–C6) puede producir parálisis de Erb-Duchenne ('propina de camarero'); evitar tracción forzada en partos o movilizaciones.",
      en: "Clinical/Nursing: Excessive neck-shoulder traction (C5–C6) can cause Erb-Duchenne palsy ('waiter's tip'); avoid forced traction during transfers/deliveries.",
      fr: "Clinique/Soins : L'étirement C5–C6 peut causer une paralysie d'Erb ; éviter toute traction excessive de l'épaule."
    }
  },
  {
    id: "n_median_radial",
    colorId: "#000010",
    layer: "nervous",
    pinCode: "N4",
    focus: { x: -84, y: -22, scale: 2.0 },
    latin: "Nervus medianus et Nervus radialis",
    name: {
      es: "Nervios Mediano y Radial",
      en: "Median & Radial Nerves",
      fr: "Nerfs Médian et Radial"
    },
    region: { es: "Brazo, Antebrazo y Mano", en: "Arm, Forearm & Hand", fr: "Bras, Avant-bras et Main" },
    overview: {
      es: "El nervio radial inerva extensores posteriores de brazo/antebrazo; el mediano inerva flexores/pronadores anteriores y musculatura tenar.",
      en: "Radial nerve supplies posterior arm/forearm extensors; median nerve supplies anterior flexors/pronators and thenar muscles.",
      fr: "Nerf radial (extenseurs) et nerf médian (fléchisseurs/pronateurs et loge thénar)."
    },
    relations: {
      es: "Mediano acompaña a la arteria braquial y cruza el túnel carpiano; radial rodea el húmero y pasa por el codo.",
      en: "Median travels with brachial artery and passes through carpal tunnel; radial spirals humerus and crosses elbow.",
      fr: "Médian dans le canal carpien ; radial contournant l'humérus."
    },
    neurovascular: {
      es: "Acompañado por arterias braquial, radial, interósea y arco palmar superficial.",
      en: "Accompanied by brachial, radial, interosseous arteries, and superficial palmar arch.",
      fr: "En rapport avec les vaisseaux brachiaux, radiaux et palmaires."
    },
    action: {
      es: "Extensión de codo/muñeca/dedos (radial) y pronación, oposición del pulgar y pinza fina (mediano).",
      en: "Elbow/wrist/digit extension (radial) and pronation, thumb opposition, and fine pinch (median).",
      fr: "Extension (radial) et pronation/opposition du pouce (médian)."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El síndrome del túnel carpiano comprime el nervio mediano (parestesias en 1.º–3.º dedos); evitar venopunciones o compresiones prolongadas sobre zonas neuropáticas.",
      en: "Clinical/Nursing: Carpal tunnel syndrome compresses the median nerve (digits 1–3 paresthesia); avoid prolonged pressure/constriction over symptomatic wrists.",
      fr: "Clinique/Soins : Compression du nerf médian au canal carpien (paresthésies des 3 premiers doigts)."
    }
  },
  {
    id: "n_sciatic_nerve",
    colorId: "#000011",
    layer: "nervous",
    pinCode: "N5",
    focus: { x: 24, y: 122, scale: 1.95 },
    latin: "Nervus ischiadicus (L4–S3)",
    name: {
      es: "Nervio Ciático (Nervio Isquiádico)",
      en: "Sciatic Nerve (L4–S3)",
      fr: "Nerf Sciatique (L4–S3)"
    },
    region: { es: "Región Glútea y Compartimento Posterior del Muslo", en: "Gluteal Region & Posterior Thigh", fr: "Région Glutéale et Loge Postérieure de la Cuisse" },
    overview: {
      es: "Nervio más voluminoso del cuerpo humano (L4–S3), formado por componentes tibial y fibular común que divergen en la fosa poplítea.",
      en: "Largest nerve in the human body (L4–S3), composed of tibial and common fibular divisions diverging in popliteal fossa.",
      fr: "Nerf le plus volumineux (L4–S3), se divisant en nerfs tibial et fibulaire commun."
    },
    relations: {
      es: "Sale por el foramen infrapiriforme (habitualmente inferior al músculo piriforme) hacia la cara posterior del muslo.",
      en: "Exits via infrapiriform foramen (usually inferior to piriformis) into posterior thigh.",
      fr: "Émerge par le foramen infra-piriforme vers la face postérieure de la cuisse."
    },
    neurovascular: {
      es: "Irrigado por arteria glútea inferior y ramas perforantes femorales profundas.",
      en: "Supplied by inferior gluteal artery and perforating branches of deep femoral artery.",
      fr: "Irrigué par l'artère glutéale inférieure et branches perforantes fémorales."
    },
    action: {
      es: "Inerva isquiotibiales y, mediante sus ramos terminales, toda la musculatura y sensibilidad de pierna y pie.",
      en: "Supplies hamstrings and, via terminal branches, all motor and sensory territories of leg and foot.",
      fr: "Innerve les ischio-jambiers et, via ses branches, la jambe et le pied."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Para inyección intramuscular glútea segura, aplicar en el cuadrante superoexterno (o sitio ventroglúteo) lejos del trayecto del nervio ciático.",
      en: "Clinical/Nursing: For safe IM gluteal injections, use the upper outer quadrant (or ventrogluteal site) well clear of the sciatic nerve.",
      fr: "Clinique/Soins : Injection IM fessière dans le quadrant supéro-externe ou site ventro-glutéal pour épargner le nerf sciatique."
    }
  },
  {
    id: "n_femoral_nerve",
    colorId: "#000012",
    layer: "nervous",
    pinCode: "N6",
    focus: { x: -36, y: 124, scale: 2.0 },
    latin: "Nervus femoralis (L2–L4)",
    name: {
      es: "Nervio Femoral y Ramo Safeno",
      en: "Femoral Nerve & Saphenous Branch",
      fr: "Nerf Fémoral et Rameau Saphène"
    },
    region: { es: "Triángulo Femoral y Muslo Anterior", en: "Femoral Triangle & Anterior Thigh", fr: "Triangle Fémoral et Cuisse Antérieure" },
    overview: {
      es: "Principal ramo del plexo lumbar (L2–L4) que desciende entre psoas e ilíaco y pasa profundo al ligamento inguinal.",
      en: "Major branch of lumbar plexus (L2–L4) descending between psoas and iliacus deep to inguinal ligament.",
      fr: "Branche principale du plexus lombaire (L2–L4) passant sous le ligament inguinal."
    },
    relations: {
      es: "Lateral a la arteria y vena femorales (fuera de la vaina femoral); su ramo safeno acompaña a la vena safena magna.",
      en: "Lateral to femoral artery and vein (outside femoral sheath); saphenous nerve accompanies great saphenous vein.",
      fr: "Latéral à l'artère fémorale ; le nerf saphène accompagne la grande veine saphène."
    },
    neurovascular: {
      es: "Relación estrecha con vasos femorales y arteria circunfleja femoral lateral.",
      en: "Closely associated with femoral vessels and lateral circumflex femoral artery.",
      fr: "Proche des vaisseaux fémoraux et de l'artère circonflexe fémorale latérale."
    },
    action: {
      es: "Flexión de cadera (iliopsoas/pectíneo), extensión de rodilla (cuádriceps) y sensibilidad anteromedial de muslo/pierna.",
      en: "Hip flexion, knee extension (quadriceps), and anteromedial thigh/leg cutaneous sensation.",
      fr: "Extension du genou (quadriceps), flexion de hanche et sensibilité antéro-médiale."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El reflejo rotuliano (patelar) evalúa integridad segmentaria L2–L4/nervio femoral; en accesos femorales recordar mnemotecnia VAN (Vena–Arteria–Nervio de medial a lateral).",
      en: "Clinical/Nursing: Patellar reflex tests L2–L4/femoral nerve; remember NAVL/VAN (Vein–Artery–Nerve medial to lateral) in groin access.",
      fr: "Clinique/Soins : Le réflexe patellaire explore L2–L4/nerf fémoral ; repère vasculaire VAN (Veine–Artère–Nerf)."
    }
  },

  // --- 4. CARDIOVASCULAR (19..24) ---
  {
    id: "c_heart_coronaries",
    colorId: "#000013",
    layer: "cardiovascular",
    pinCode: "C1",
    focus: { x: 10, y: -56, scale: 2.3 },
    latin: "Cor et Arteriae coronariae",
    name: {
      es: "Corazón (4 Cavidades) y Arterias Coronarias",
      en: "Heart (4 Chambers) & Coronary Arteries",
      fr: "Cœur (4 Cavités) et Artères Coronaires"
    },
    region: { es: "Mediastino Medio", en: "Middle Mediastinum", fr: "Médiastin Moyen" },
    overview: {
      es: "Bomba muscular tetracameral con aurículas y ventrículos separados por tabiques y válvulas, irrigada por coronarias izquierda y derecha.",
      en: "Four-chambered muscular pump with valved atria and ventricles supplied by left and right coronary arteries.",
      fr: "Pompe à quatre cavités avec valves et vascularisation coronarienne gauche et droite."
    },
    relations: {
      es: "Rodeado por pericardio fibroso y seroso; posterior al esternón y cartílagos costales 3.ª–6.ª.",
      en: "Enclosed by fibrous and serous pericardium; posterior to sternum and costal cartilages 3–6.",
      fr: "Entouré du péricarde, en arrière du sternum et des cartilages costaux."
    },
    neurovascular: {
      es: "Arterias coronarias (descendente anterior/IVA, circunfleja y coronaria derecha); seno coronario; plexo cardiaco.",
      en: "Coronary arteries (LAD, circumflex, right coronary); coronary sinus; cardiac plexus.",
      fr: "Artères coronaires (IVA, circonflexe, coronaire droite) et sinus coronaire."
    },
    action: {
      es: "Impulsa sangre desoxigenada al circuito pulmonar (VD) y sangre oxigenada sistémica (VI) mediante ciclo sistólico/diastólico.",
      en: "Pumps deoxygenated blood to pulmonary circuit (RV) and oxygenated systemic blood (LV) across cardiac cycle.",
      fr: "Assure le débit pulmonaire (VD) et systémique (VG) selon le cycle cardiaque."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Focos auscultatorios: aórtico (2.º EID paraesternal), pulmonar (2.º EII), tricúspide (4.º–5.º EII) y mitral/apex (5.º EII línea medioclavicular).",
      en: "Clinical/Nursing: Auscultation sites: aortic (2nd RICS), pulmonic (2nd LICS), tricuspid (4th–5th LICS), mitral/apex (5th LICS MCL).",
      fr: "Clinique/Soins : Foyers d'auscultation : aortique (2e EID), pulmonaire (2e EIG), tricuspide (4e–5e EIG) et mitral (5e EIG LMC)."
    }
  },
  {
    id: "c_aorta_branches",
    colorId: "#000014",
    layer: "cardiovascular",
    pinCode: "C2",
    focus: { x: -4, y: -36, scale: 1.95 },
    latin: "Aorta (Arcus, Thoracica et Abdominalis)",
    name: {
      es: "Cayado Aórtico y Aorta Torácica / Abdominal",
      en: "Aortic Arch & Thoracic / Abdominal Aorta",
      fr: "Crosse Aortique et Aorte Thoracique / Abdominale"
    },
    region: { es: "Mediastino y Retroperitoneo", en: "Mediastinum & Retroperitoneum", fr: "Médiastin et Rétropéritoine" },
    overview: {
      es: "Tronco arterial elástico principal desde el ventrículo izquierdo; da tronco braquiocefálico, carótida común izq. y subclavia izq., y desciende a ilíacas.",
      en: "Main elastic arterial trunk from LV; gives brachiocephalic, left common carotid, and left subclavian arteries, descending to iliac bifurcation.",
      fr: "Tronc artériel principal issu du VG, donnant les troncs supra-aortiques et descendant jusqu'à la bifurcation iliaque."
    },
    relations: {
      es: "Cayado cruza sobre bronquio principal izquierdo y arteria pulmonar; aorta abdominal desciende anterior a cuerpos vertebrales L1–L4.",
      en: "Arch arches over left main bronchus and pulmonary artery; abdominal aorta descends anterior to L1–L4 vertebral bodies.",
      fr: "Crosse au-dessus de la bronche gauche ; aorte abdominale en avant de L1–L4."
    },
    neurovascular: {
      es: "Ramas viscerales (tronco celíaco, AMS, renales, AMI) y parietales/terminales (ilíacas comunes).",
      en: "Visceral branches (celiac, SMA, renal, IMA) and parietal/terminal branches (common iliacs).",
      fr: "Branches viscérales (tronc cœliaque, AMS, rénales, AMI) et iliaques communes."
    },
    action: {
      es: "Amortigua la presión pulsátil ('efecto Windkessel') y distribuye gasto cardiaco a todos los territorios sistémicos.",
      en: "Dampens pulsatile pressure (Windkessel effect) and distributes cardiac output across systemic beds.",
      fr: "Lisse la pression artérielle (effet Windkessel) et distribue le débit systémique."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La bifurcación aórtica ocurre en torno a L4 (cerca del nivel umbilical); en pacientes con factores de riesgo, palpar con suavidad pulso aórtico abdominal.",
      en: "Clinical/Nursing: Aortic bifurcation sits near L4 (around umbilical level); gently palpate abdominal aorta in at-risk patients.",
      fr: "Clinique/Soins : Bifurcation aortique vers L4 (niveau ombilical) ; palpation abdominale prudente."
    }
  },
  {
    id: "c_carotid_subclavian",
    colorId: "#000015",
    layer: "cardiovascular",
    pinCode: "C3",
    focus: { x: -24, y: -135, scale: 2.15 },
    latin: "Arteriae carotides communes et subclaviae",
    name: {
      es: "Arterias Carótidas y Subclavias",
      en: "Carotid & Subclavian Arteries",
      fr: "Artères Carotides et Subclavières"
    },
    region: { es: "Cuello y Región Supraclavicular", en: "Neck & Supraclavicular Region", fr: "Cou et Région Supraclaviculaire" },
    overview: {
      es: "Arterias carótidas comunes (interna para encéfalo y externa para cara/cuello) y subclavias (continuadas como axilares hacia miembros superiores).",
      en: "Common carotid arteries (internal for brain, external for face/neck) and subclavians (continuing as axillary into upper limbs).",
      fr: "Artères carotides communes (interne/externe) et subclavières (puis axillaires)."
    },
    relations: {
      es: "Carótida común discurre en la vaina carotídea junto a vena yugular interna y nervio vago (CN X).",
      en: "Common carotid runs in carotid sheath alongside internal jugular vein and vagus nerve (CN X).",
      fr: "Carotide commune dans la gaine carotidienne avec veine jugulaire interne et nerf vague (X)."
    },
    neurovascular: {
      es: "Seno carotídeo (barorreceptor) y cuerpo carotídeo (quimiorreceptor) en bifurcación carotídea.",
      en: "Carotid sinus (baroreceptor) and carotid body (chemoreceptor) at carotid bifurcation.",
      fr: "Sinus carotidien (barorécepteur) et glomus carotidien à la bifurcation."
    },
    action: {
      es: "Perfusión encefálica, facial y del miembro superior, además de regulación refleja de presión arterial y gases.",
      en: "Cerebral, facial, and upper-limb perfusion plus baroreceptor/chemoreceptor homeostasis.",
      fr: "Perfusions cérébrale, cervico-faciale et du membre supérieur ; baroréflexe."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Palpar pulso carotídeo de un solo lado cada vez (nunca bilateral simultáneo) para evitar isquemia cerebral o respuesta vagal excesiva.",
      en: "Clinical/Nursing: Palpate one carotid artery at a time (never both simultaneously) to avoid cerebral hypoperfusion or excessive vagal response.",
      fr: "Clinique/Soins : Palper une seule carotide à la fois pour éviter l'ischémie cérébrale ou l'hyperréflexie vagale."
    }
  },
  {
    id: "c_brachial_radial",
    colorId: "#000016",
    layer: "cardiovascular",
    pinCode: "C4",
    focus: { x: -78, y: -32, scale: 2.0 },
    latin: "Arteria brachialis et Arteria radialis",
    name: {
      es: "Arterias Braquial y Radial",
      en: "Brachial & Radial Arteries",
      fr: "Artères Brachiale et Radiale"
    },
    region: { es: "Brazo, Fosa Cubital y Muñeca", en: "Arm, Cubital Fossa & Wrist", fr: "Bras, Pli du Coude et Poignet" },
    overview: {
      es: "Arteria braquial en compartimento anterior del brazo, bifurcándose en fosa cubital en arterias radial (lateral) y ulnar (medial).",
      en: "Brachial artery in anterior arm compartment, bifurcating in cubital fossa into lateral radial and medial ulnar arteries.",
      fr: "Artère brachiale se divisant au pli du coude en artères radiale et ulnaire."
    },
    relations: {
      es: "Pulso radial palpable en cara anterolateral de muñeca (canal del pulso); arteria braquial medial al tendón del bíceps.",
      en: "Radial pulse palpable at anterolateral wrist; brachial artery lies medial to biceps tendon in cubital fossa.",
      fr: "Pouls radial palpable au poignet antéro-latéral ; brachiale médiale au tendon du biceps."
    },
    neurovascular: {
      es: "Acompañada por venas braquiales/radiales y nervios mediano/radial.",
      en: "Accompanied by brachial/radial veins and median/radial nerves.",
      fr: "Accompagnée des veines satellites et des nerfs médian/radial."
    },
    action: {
      es: "Irrigación de brazo, antebrazo y arcos palmares de la mano; punto estándar de toma de PA y pulso arterial.",
      en: "Supplies arm, forearm, and palmar arches of hand; standard site for BP auscultation and arterial pulse/cannulation.",
      fr: "Irrigue le bras, l'avant-bras et la main ; repère de mesure de PA et de pouls radial."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La arteria braquial es el punto de referencia para auscultar presión arterial con manguito; la radial se usa para pulso y gasometría/cateterismo radial (test de Allen).",
      en: "Clinical/Nursing: Brachial artery is standard for cuff BP auscultation; radial artery is used for pulse and ABG/radial line (check collateral flow).",
      fr: "Clinique/Soins : Artère brachiale pour la mesure de PA ; artère radiale pour le pouls et les prélèvements artériels."
    }
  },
  {
    id: "c_vena_cava_jugular",
    colorId: "#000017",
    layer: "cardiovascular",
    pinCode: "C5",
    focus: { x: -12, y: -92, scale: 2.0 },
    latin: "Vena cava superior et Vena jugularis interna",
    name: {
      es: "Vena Cava Superior, Yugulares y Subclavias",
      en: "Superior Vena Cava, Jugular & Subclavian Veins",
      fr: "Veine Cave Supérieure, Jugulaires et Subclavières"
    },
    region: { es: "Cuello, Tórax Superior y Mediastino", en: "Neck, Upper Thorax & Mediastinum", fr: "Cou, Thorax Supérieur et Médiastin" },
    overview: {
      es: "Tronco venoso que drena cabeza, cuello y miembros superiores hacia la aurícula derecha; incluye yugulares interna/externa y subclavias.",
      en: "Venous trunk returning blood from head, neck, and upper limbs to right atrium; includes internal/external jugular and subclavian veins.",
      fr: "Drainage veineux de la tête, du cou et des membres supérieurs vers l'atrium droit."
    },
    relations: {
      es: "Yugular externa cruza superficial sobre el esternocleidomastoideo; yugular interna dentro de la vaina carotídea.",
      en: "External jugular crosses superficially over SCM; internal jugular travels inside carotid sheath.",
      fr: "Jugulaire externe superficielle sur le SCM ; jugulaire interne dans la gaine carotidienne."
    },
    neurovascular: {
      es: "Drenaje hacia aurícula derecha; confluencia yugulosubclavia (ángulo venoso) donde desemboca el conducto torácico a la izquierda.",
      en: "Drains to right atrium; subclavian-jugular junction receives thoracic duct on the left.",
      fr: "Abouchement à l'atrium droit ; confluent jugulo-subclavier gauche recevant le canal thoracique."
    },
    action: {
      es: "Retorno venoso de baja presión y alta capacitancia desde porción supradiafragmática del cuerpo.",
      en: "Low-pressure, high-compliance venous return from supradiaphragmatic body regions.",
      fr: "Retour veineux de la région sus-diaphragmatique."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La ingurgitación yugular (IUG) con cabecera a 30–45° orienta sobre presión venosa central elevada, insuficiencia cardiaca derecha o taponamiento.",
      en: "Clinical/Nursing: Jugular venous distension (JVD) with head elevated 30–45° suggests elevated central venous pressure, right heart failure, or tamponade.",
      fr: "Clinique/Soins : La turgescence jugulaire (à 30–45°) oriente vers une élévation de la PVC ou une insuffisance cardiaque droite."
    }
  },
  {
    id: "c_femoral_saphenous",
    colorId: "#000018",
    layer: "cardiovascular",
    pinCode: "C6",
    focus: { x: -34, y: 132, scale: 1.95 },
    latin: "Vasa femoralia et Vena saphena magna",
    name: {
      es: "Vasos Femorales y Vena Safena Magna",
      en: "Femoral Vessels & Great Saphenous Vein",
      fr: "Vaisseaux Fémoraux et Grande Veine Saphène"
    },
    region: { es: "Muslo y Miembro Inferior", en: "Thigh & Lower Limb", fr: "Cuisse et Membre Inférieur" },
    overview: {
      es: "Arteria/vena femorales en compartimento anterior del muslo y vena safena magna (vena superficial más larga, medial en tobillo/pierna).",
      en: "Femoral artery/vein in anterior thigh and great saphenous vein (longest superficial vein, coursing medial to ankle/leg).",
      fr: "Vaisseaux fémoraux et grande veine saphène (réseau veineux superficiel médial)."
    },
    relations: {
      es: "La vena safena magna asciende anterior al maléolo medial y medial en rodilla/muslo hasta el cayado safenofemoral.",
      en: "Great saphenous vein ascends anterior to medial malleolus and medial to knee/thigh to saphenofemoral junction.",
      fr: "Passe en avant de la malléole médiale et monte à la face médiale du membre inférieur."
    },
    neurovascular: {
      es: "Acompañada por nervio safeno; sistema venoso profundo (femoropoplíteo) conectado mediante venas perforantes.",
      en: "Accompanied by saphenous nerve; deep venous system communicates via perforating veins.",
      fr: "Accompagnée du nerf saphène ; anastomoses avec le réseau veineux profond."
    },
    action: {
      es: "Irrigación y retorno venoso del miembro inferior asistido por bomba muscular de la pantorrilla y válvulas venosas.",
      en: "Lower limb perfusion and venous return aided by calf muscle pump and venous valves.",
      fr: "Irrigation et retour veineux du membre inférieur (pompe musculaire du mollet)."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Inspeccionar miembros inferiores en busca de edema asimétrico, calor, eritema o cordón venoso (riesgo de trombosis venosa profunda / insuficiencia venosa).",
      en: "Clinical/Nursing: Inspect lower extremities for asymmetric edema, warmth, erythema, or tenderness (evaluate for DVT or chronic venous insufficiency).",
      fr: "Clinique/Soins : Surveiller œdème unilatéral, chaleur ou douleur du mollet (risque de thrombose veineuse profonde)."
    }
  },

  // --- 3. MUSCULAR PROFUNDO (25..28) ---
  {
    id: "dm_infraspinatus_teres",
    colorId: "#000019",
    layer: "deep-muscle",
    pinCode: "MP1",
    focus: { x: 64, y: -92, scale: 2.05 },
    latin: "Musculi rotatorii cuffi (Infraspinatus et Teres minor)",
    name: {
      es: "Manguito Rotador Profundo (Infraespinoso y Redondo Menor)",
      en: "Deep Rotator Cuff (Infraspinatus & Teres Minor)",
      fr: "Coiffe des Rotateurs Profonde (Infra-épineux et Petit Rond)"
    },
    region: { es: "Cara Posterior Escapular y Hombro", en: "Posterior Scapula & Shoulder", fr: "Face Postérieure de la Scapula et Épaule" },
    overview: {
      es: "Estabilizadores profundos de la articulación glenohumeral que centran la cabeza humeral sobre la cavidad glenoidea.",
      en: "Deep glenohumeral stabilizers centering the humeral head within the glenoid fossa.",
      fr: "Stabilisateurs profonds de l'articulation gléno-humérale."
    },
    relations: {
      es: "Fosa infraespinosa y borde lateral escapular hacia tubérculo mayor del húmero; profundos al deltoides y trapecio.",
      en: "Infraspinous fossa and lateral scapular border to greater tubercle of humerus; deep to deltoid and trapezius.",
      fr: "Fosse infra-épineuse et bord latéral de la scapula vers le tubercule majeur."
    },
    neurovascular: {
      es: "Infraespinoso: nervio supraescapular (C5–C6). Redondo menor: nervio axilar (C5–C6).",
      en: "Infraspinatus: suprascapular nerve (C5–C6). Teres minor: axillary nerve (C5–C6).",
      fr: "Infra-épineux : nerf suprascapulaire (C5–C6). Petit rond : nerf axillaire (C5–C6)."
    },
    action: {
      es: "Rotación lateral del húmero y compresión estabilizadora dinámica del hombro.",
      en: "Lateral rotation of humerus and dynamic glenohumeral joint compression/stability.",
      fr: "Rotation latérale de l'humérus et coaptation de l'épaule."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La tendinopatía o rotura del manguito rotador produce dolor al abducir/rotar el hombro y debilidad en rehabilitación post-inmovilización.",
      en: "Clinical/Nursing: Rotator cuff tendinopathy or tear causes pain with abduction/external rotation; guide progressive ROM exercises without pain.",
      fr: "Clinique/Soins : Douleur à l'abduction/rotation latérale en cas d'atteinte de la coiffe ; rééducation progressive."
    }
  },
  {
    id: "dm_iliopsoas",
    colorId: "#00001a",
    layer: "deep-muscle",
    pinCode: "MP2",
    focus: { x: 16, y: 66, scale: 2.0 },
    latin: "Musculus iliopsoas (Psoas major et Iliacus)",
    name: {
      es: "Músculo Iliopsoas (Psoas Mayor e Ilíaco)",
      en: "Iliopsoas Muscle (Psoas Major & Iliacus)",
      fr: "Muscle Ilio-Psoas (Grand Psoas et Iliaque)"
    },
    region: { es: "Pared Abdominal Posterior y Región Coxofemoral", en: "Posterior Abdominal Wall & Hip", fr: "Paroi Abdominale Postérieure et Hanche" },
    overview: {
      es: "Potente flexor profundo de la cadera formado por el psoas mayor (vértebras T12–L5) y el ilíaco (fosa ilíaca).",
      en: "Powerful deep hip flexor formed by psoas major (T12–L5 vertebrae) and iliacus (iliac fossa).",
      fr: "Puissant fléchisseur de hanche formé du grand psoas (T12–L5) et de l'iliaque."
    },
    relations: {
      es: "Desciende por retroperitoneo y fosa ilíaca hasta insertarse en el trocánter menor del fémur.",
      en: "Descends across retroperitoneum and iliac fossa to insert on lesser trochanter of femur.",
      fr: "Descend jusqu'au petit trochanter du fémur."
    },
    neurovascular: {
      es: "Ramos anteriores lumbares L1–L3 y nervio femoral (L2–L4); arterias lumbares e iliolumbar.",
      en: "L1–L3 lumbar anterior rami and femoral nerve (L2–L4); lumbar and iliolumbar arteries.",
      fr: "Rameaux lombaires L1–L3 et nerf fémoral (L2–L4)."
    },
    action: {
      es: "Flexión de la cadera (elevación del muslo) y estabilización lumbopélvica.",
      en: "Hip flexion (thigh elevation) and lumbopelvic stabilization.",
      fr: "Flexion de hanche et stabilisation lombo-pelvienne."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El signo del psoas (dolor al extender la cadera derecha o elevar el muslo contra resistencia) orienta irritación retroperitoneal/apendicular.",
      en: "Clinical/Nursing: Psoas sign (pain with right hip extension or resisted flexion) suggests retroperitoneal or appendiceal irritation.",
      fr: "Clinique/Soins : Le signe du psoas oriente vers une irritation rétropéritonéale ou appendiculaire."
    }
  },
  {
    id: "dm_pronator_forearm",
    colorId: "#00001b",
    layer: "deep-muscle",
    pinCode: "MP3",
    focus: { x: -86, y: 12, scale: 2.0 },
    latin: "Musculus pronator teres et Flexores profundi",
    name: {
      es: "Pronador Redondo y Flexores Profundos del Antebrazo",
      en: "Pronator Teres & Deep Forearm Flexors",
      fr: "Rond Pronateur et Fléchisseurs Profonds de l'Avant-bras"
    },
    region: { es: "Compartimento Anterior del Antebrazo", en: "Anterior Compartment of Forearm", fr: "Loge Antérieure de l'Avant-bras" },
    overview: {
      es: "Plano muscular profundo/intermedio anterior que prona el antebrazo y flexiona falanges medias y distales.",
      en: "Anterior forearm muscles pronating the forearm and flexing middle and distal phalanges.",
      fr: "Muscles de la loge antérieure assurant la pronation et la flexion des doigts."
    },
    relations: {
      es: "Desde epicóndilo medial humeral y caras anteriores de radio/ulna hacia radio y falanges.",
      en: "From medial humeral epicondyle and anterior radius/ulna toward radius and phalanges.",
      fr: "De l'épicondyle médial, radius et ulna vers les phalanges."
    },
    neurovascular: {
      es: "Nervio mediano y ramo interóseo anterior; arterias ulnar, radial e interósea anterior.",
      en: "Median nerve and anterior interosseous branch; ulnar, radial, and anterior interosseous arteries.",
      fr: "Nerf médian (dont rameau interosseux antérieur) ; artères ulnaire et radiale."
    },
    action: {
      es: "Pronación radioulnar y flexión digital necesaria para prensión firme.",
      en: "Radioulnar pronation and finger flexion required for firm grip.",
      fr: "Pronation et flexion des doigts."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Vigilar dolor desproporcionado a la extensión pasiva de dedos y parestesias tras yesos/vendajes compresivos (prevención de síndrome compartimental).",
      en: "Clinical/Nursing: Watch for pain out of proportion or pain with passive finger stretch under casts/dressings (compartment syndrome vigilance).",
      fr: "Clinique/Soins : Surveiller douleur à l'extension passive des doigts sous plâtre (risque de syndrome des loges)."
    }
  },
  {
    id: "dm_tibialis_anterior",
    colorId: "#00001c",
    layer: "deep-muscle",
    pinCode: "MP4",
    focus: { x: -42, y: 184, scale: 2.0 },
    latin: "Musculus tibialis anterior",
    name: {
      es: "Músculo Tibial Anterior (Compartimento Anterior Pierna)",
      en: "Tibialis Anterior Muscle (Anterior Leg)",
      fr: "Muscle Tibial Antérieur (Loge Antérieure de la Jambe)"
    },
    region: { es: "Compartimento Anterior de la Pierna", en: "Anterior Compartment of Leg", fr: "Loge Antérieure de la Jambe" },
    overview: {
      es: "Músculo superficial/profundo lateral a la cresta tibial que realiza dorsiflexión e inversión del pie.",
      en: "Muscle lateral to tibial crest performing ankle dorsiflexion and foot inversion.",
      fr: "Muscle latéral à la crête tibiale assurant la dorsiflexion et l'inversion du pied."
    },
    relations: {
      es: "Cóndilo lateral y mitad superior de cara lateral de tibia hasta cuneiforme medial y 1.er metatarsiano.",
      en: "Lateral condyle and upper lateral tibial shaft to medial cuneiform and first metatarsal.",
      fr: "Condyle latéral et face latérale du tibia vers le cunéiforme médial et le 1er métatarsien."
    },
    neurovascular: {
      es: "Nervio fibular profundo (L4–L5); arteria tibial anterior.",
      en: "Deep fibular nerve (L4–L5); anterior tibial artery.",
      fr: "Nerf fibulaire profond (L4–L5) ; artère tibiale antérieure."
    },
    action: {
      es: "Dorsiflexión del tobillo (evita arrastrar el pie en la fase de balanceo) e inversión podálica.",
      en: "Ankle dorsiflexion (clears foot during swing phase) and foot inversion.",
      fr: "Dorsiflexion de la cheville et inversion du pied."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La debilidad del tibial anterior provoca caída del pie y riesgo de tropiezos; evaluar marcha y dorsiflexión en lesiones L4–L5 o fibulares.",
      en: "Clinical/Nursing: Tibialis anterior weakness causes foot drop and fall risk; assess dorsiflexion strength and gait safety in L4–L5/fibular lesions.",
      fr: "Clinique/Soins : Le déficit du tibial antérieur favorise le steppage et le risque de chute."
    }
  },

  // --- 2. MUSCULAR SUPERFICIAL (29..33) ---
  {
    id: "sm_deltoid",
    colorId: "#00001d",
    layer: "superficial-muscle",
    pinCode: "MS1",
    focus: { x: -74, y: -86, scale: 2.1 },
    latin: "Musculus deltoideus",
    name: {
      es: "Músculo Deltoides (Fibras Claviculares, Acromiales y Espinales)",
      en: "Deltoid Muscle (Clavicular, Acromial & Spinal Parts)",
      fr: "Muscle Deltoïde (Faisceaux Claviculaire, Acromial et Spinal)"
    },
    region: { es: "Región Deltoidea / Hombro", en: "Deltoid Region / Shoulder", fr: "Région Deltoïdienne / Épaule" },
    overview: {
      es: "Músculo multipennado que redondea el contorno del hombro; porción acromial abduce el brazo tras los primeros 15°.",
      en: "Multipennate muscle contouring shoulder; acromial fibers abduct arm beyond initial 15°.",
      fr: "Muscle galbant l'épaule ; le faisceau acromial réalise l'abduction au-delà de 15°."
    },
    relations: {
      es: "Tercio lateral de clavícula, acromion y espina escapular hacia tuberosidad deltoidea humeral.",
      en: "Lateral clavicle, acromion, and scapular spine to deltoid tuberosity of humerus.",
      fr: "Clavicule, acromion et épine scapulaire vers la tubérosité deltoïdienne."
    },
    neurovascular: {
      es: "Nervio axilar (C5–C6); arteria circunfleja humeral posterior.",
      en: "Axillary nerve (C5–C6); posterior circumflex humeral artery.",
      fr: "Nerf axillaire (C5–C6) ; artère circonflexe humérale postérieure."
    },
    action: {
      es: "Abducción del brazo, flexión/rotación medial (fibras anteriores) y extensión/rotación lateral (posteriores).",
      en: "Arm abduction, anterior flexion/medial rotation, and posterior extension/lateral rotation.",
      fr: "Abduction, flexion/rotation médiale (antérieur) et extension/rotation latérale (postérieur)."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Sitio habitual de inyección intramuscular en adultos: centro del deltoides, ~2–3 traveses de dedo bajo el acromion (evitando nervio axilar y bolsa subacromial).",
      en: "Clinical/Nursing: Common adult IM injection site: central deltoid ~2–3 fingerbreadths below acromion, avoiding axillary nerve and subacromial bursa.",
      fr: "Clinique/Soins : Injection IM deltoïdienne à ~2–3 travers de doigt sous l'acromion, en évitant le nerf axillaire."
    }
  },
  {
    id: "sm_pectoralis_biceps",
    colorId: "#00001e",
    layer: "superficial-muscle",
    pinCode: "MS2",
    focus: { x: -34, y: -74, scale: 1.95 },
    latin: "Musculus pectoralis major et Musculus biceps brachii",
    name: {
      es: "Pectoral Mayor y Bíceps Braquial",
      en: "Pectoralis Major & Biceps Brachii",
      fr: "Grand Pectoral et Biceps Brachial"
    },
    region: { es: "Tórax Anterior y Compartimento Anterior del Brazo", en: "Anterior Thorax & Anterior Arm", fr: "Thorax Antérieur et Loge Antérieure du Bras" },
    overview: {
      es: "Pectoral mayor aduce/rota medialmente el húmero; bíceps braquial (cabezas larga y corta) supina el antebrazo y flexiona el codo.",
      en: "Pectoralis major adducts/medially rotates humerus; biceps brachii (long & short heads) supinates forearm and flexes elbow.",
      fr: "Grand pectoral (adduction/rotation médiale) et biceps brachial (supination et flexion du coude)."
    },
    relations: {
      es: "Pectoral mayor forma el pliegue axilar anterior; bíceps se inserta en tuberosidad radial y aponeurosis bicipital.",
      en: "Pectoralis major forms anterior axillary fold; biceps inserts onto radial tuberosity and bicipital aponeurosis.",
      fr: "Grand pectoral formant le pilier antérieur de l'aisselle ; biceps inséré sur le radius."
    },
    neurovascular: {
      es: "Pectoral mayor: nervios pectorales lateral y medial. Bíceps braquial: nervio musculocutáneo (C5–C6).",
      en: "Pectoralis major: lateral and medial pectoral nerves. Biceps brachii: musculocutaneous nerve (C5–C6).",
      fr: "Grand pectoral : nerfs pectoraux. Biceps brachial : nerf musculo-cutané (C5–C6)."
    },
    action: {
      es: "Aducción, flexión y rotación medial del húmero; supinación potente y flexión del antebrazo.",
      en: "Humeral adduction, flexion, and medial rotation; forearm supination and elbow flexion.",
      fr: "Adduction/rotation médiale de l'humérus ; supination et flexion du coude."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El reflejo bicipital evalúa el segmento C5–C6/nervio musculocutáneo; la supinación es más potente cuando el codo está flexionado a 90°.",
      en: "Clinical/Nursing: Biceps reflex tests C5–C6/musculocutaneous nerve; supination power peaks with elbow flexed at 90°.",
      fr: "Clinique/Soins : Le réflexe bicipital explore C5–C6 ; la supination est maximale coude à 90°."
    }
  },
  {
    id: "sm_rectus_abdominis",
    colorId: "#00001f",
    layer: "superficial-muscle",
    pinCode: "MS3",
    focus: { x: 0, y: 24, scale: 2.0 },
    latin: "Musculus rectus abdominis",
    name: {
      es: "Músculo Recto del Abdomen y Vaina de los Rectos",
      en: "Rectus Abdominis Muscle & Rectus Sheath",
      fr: "Muscle Droit de l'Abdomen et Gaine des Droits"
    },
    region: { es: "Pared Abdominal Anterior", en: "Anterior Abdominal Wall", fr: "Paroi Abdominale Antérieure" },
    overview: {
      es: "Músculo par vertical dividido por intersecciones tendinosas y línea alba, envuelto en la vaina aponeurótica de los rectos.",
      en: "Paired vertical muscle segmented by tendinous intersections and linea alba within the aponeurotic rectus sheath.",
      fr: "Muscle pair vertical interrompu par des intersections tendineuses de part et d'autre de la ligne blanche."
    },
    relations: {
      es: "Desde sínfisis y cresta del pubis hasta cartílagos costales 5.ª–7.ª y proceso xifoides.",
      en: "From pubic symphysis/crest to 5th–7th costal cartilages and xiphoid process.",
      fr: "De la symphyse/crête pubienne aux cartilages costaux 5 à 7 et processus xiphoïde."
    },
    neurovascular: {
      es: "Nervios toracoabdominales (T7–T11); arterias epigástricas superior e inferior.",
      en: "Thoracoabdominal nerves (T7–T11); superior and inferior epigastric arteries.",
      fr: "Nerfs thoraco-abdominaux (T7–T11) ; artères épigastriques supérieure et inférieure."
    },
    action: {
      es: "Flexión del tronco, aumento de presión intraabdominal (tos, defecación, parto) y control postural.",
      en: "Trunk flexion, intra-abdominal pressure rise (cough, defecation, childbirth), and posture control.",
      fr: "Flexion du tronc et augmentation de la pression intra-abdominale."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: La pared abdominal anterior (lejos de cicatrices, ombligo y rebordes óseos) es sitio habitual de inyección subcutánea (insulinas, heparinas de bajo peso molecular).",
      en: "Clinical/Nursing: Anterior abdomen (away from umbilicus, scars, and bony margins) is a prime site for subcutaneous injections (insulin, LMWH) with rotation.",
      fr: "Clinique/Soins : Paroi abdominale antérieure (hors zone péri-ombilicale et cicatrices) pour injections sous-cutanées."
    }
  },
  {
    id: "sm_quadriceps_femoris",
    colorId: "#000020",
    layer: "superficial-muscle",
    pinCode: "MS4",
    focus: { x: -42, y: 146, scale: 1.95 },
    latin: "Musculus quadriceps femoris",
    name: {
      es: "Cuádriceps Femoral (Recto Femoral y Vastos)",
      en: "Quadriceps Femoris (Rectus Femoris & Vasti)",
      fr: "Quadriceps Fémoral (Droit Fémoral et Vastes)"
    },
    region: { es: "Compartimento Anterior del Muslo", en: "Anterior Compartment of Thigh", fr: "Loge Antérieure de la Cuisse" },
    overview: {
      es: "Mayor masa muscular del cuerpo, integrada por recto femoral (biarticular) y vastos lateral, medial e intermedio.",
      en: "Largest muscle group in body, comprising biarticular rectus femoris plus vastus lateralis, medialis, and intermedius.",
      fr: "Groupe musculaire volumineux composé du droit fémoral et des vastes latéral, médial et intermédiaire."
    },
    relations: {
      es: "Converge en el tendón del cuádriceps sobre la rótula y continúa como ligamento rotuliano hacia la tibia.",
      en: "Converges into quadriceps tendon over patella and continues as patellar ligament to tibial tuberosity.",
      fr: "S'insère via le tendon quadricipital, la patella et le ligament patellaire sur le tibia."
    },
    neurovascular: {
      es: "Nervio femoral (L2–L4); arterias femoral y femoral profunda.",
      en: "Femoral nerve (L2–L4); femoral and deep femoral arteries.",
      fr: "Nerf fémoral (L2–L4) ; artères fémorale et fémorale profonde."
    },
    action: {
      es: "Extensión potente de la rodilla (bipedestación, subida de escaleras, salto) y flexión de cadera (recto femoral).",
      en: "Powerful knee extension (standing, stair climbing, jumping) and hip flexion (rectus femoris).",
      fr: "Extension puissante du genou et flexion de hanche (droit fémoral)."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El vasto lateral es un sitio clásico de inyección intramuscular (tercio medio anterolateral del muslo) por su amplia masa y distancia a grandes vasos/nervio ciático.",
      en: "Clinical/Nursing: Vastus lateralis is a classic IM site (middle third anterolateral thigh) due to generous muscle mass and distance from major vessels/sciatic nerve.",
      fr: "Clinique/Soins : Le vaste latéral est un site IM fiable (tiers moyen antéro-latéral de la cuisse)."
    }
  },
  {
    id: "sm_gastrocnemius",
    colorId: "#000021",
    layer: "superficial-muscle",
    pinCode: "MS5",
    focus: { x: 42, y: 186, scale: 2.0 },
    latin: "Musculus gastrocnemius",
    name: {
      es: "Músculo Gastrocnemio (Cabezas Medial y Lateral)",
      en: "Gastrocnemius Muscle (Medial & Lateral Heads)",
      fr: "Muscle Gastrocnémien (Chefs Médial et Latéral)"
    },
    region: { es: "Compartimento Posterior de la Pierna", en: "Posterior Compartment of Leg", fr: "Loge Postérieure de la Jambe" },
    overview: {
      es: "Músculo biarticular superficial de la pantorrilla que se une al sóleo en el tendón calcáneo (de Aquiles).",
      en: "Biarticular superficial calf muscle joining soleus into calcaneal (Achilles) tendon.",
      fr: "Muscle superficiel du mollet rejoignant le soléaire pour former le tendon calcanéen."
    },
    relations: {
      es: "Cabezas medial y lateral desde cóndilos femorales hacia el calcáneo vía tendón calcáneo.",
      en: "Medial and lateral heads from femoral condyles to calcaneus via calcaneal tendon.",
      fr: "Des condyles fémoraux au calcanéus via le tendon calcanéen."
    },
    neurovascular: {
      es: "Nervio tibial (S1–S2); arteria tibial posterior y surales.",
      en: "Tibial nerve (S1–S2); posterior tibial and sural arteries.",
      fr: "Nerf tibial (S1–S2) ; artère tibiale postérieure et surales."
    },
    action: {
      es: "Flexión plantar del tobillo (propulsión en marcha/carrera) y asistencia en flexión de rodilla.",
      en: "Ankle plantarflexion (propulsion in walking/running) and assistance in knee flexion.",
      fr: "Flexion plantaire de la cheville et participation à la flexion du genou."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El reflejo aquíleo evalúa el segmento S1–S2/nervio tibial; la contracción de la pantorrilla actúa como bomba venosa clave en el retorno del miembro inferior.",
      en: "Clinical/Nursing: Achilles reflex tests S1–S2/tibial nerve; calf contraction acts as a key venous pump aiding lower extremity return.",
      fr: "Clinique/Soins : Le réflexe calcanéen explore S1–S2 ; la contraction du mollet favorise le retour veineux."
    }
  },

  // --- 1. EPIDERMIS / DERMIS / DERMATOMAS (34..36) ---
  {
    id: "i_cervical_brachial_dermatome",
    colorId: "#000022",
    layer: "integumentary",
    pinCode: "D1",
    focus: { x: -72, y: -64, scale: 1.9 },
    latin: "Dermatomata cervicalia et thoracica superiora (C5–T2)",
    name: {
      es: "Dermatomas Cervicobraquiales y Torácicos Superiores (C5–T2)",
      en: "Cervicobrachial & Upper Thoracic Dermatomes (C5–T2)",
      fr: "Dermatomes Cervico-Brachiaux et Thoraciques Supérieurs (C5–T2)"
    },
    region: { es: "Superficie Cutánea de Hombro, Brazo y Tórax Superior", en: "Cutaneous Shoulder, Arm & Upper Thorax", fr: "Revêtement Cutané Épaule, Bras et Thorax Supérieur" },
    overview: {
      es: "Territorio cutáneo inervado por raíces sensitivas espinales C5–T2 (C5 hombro lateral, C6 pulgar/antebrazo radial, C8–T1 cara medial).",
      en: "Cutaneous territory supplied by C5–T2 spinal sensory roots (C5 lateral shoulder, C6 thumb/radial forearm, C8–T1 medial limb).",
      fr: "Territoire cutané des racines sensitives C5–T2 (C5 épaule, C6 pouce, C8–T1 bord médial)."
    },
    relations: {
      es: "Epidermis avascular nutrida por difusión desde plexos vasculares dérmicos.",
      en: "Avascular epidermis nourished by diffusion from dermal vascular plexuses.",
      fr: "Épiderme nourri par diffusion depuis les plexus vasculaires du derme."
    },
    neurovascular: {
      es: "Ramos cutáneos de plexo braquial e intercostales superiores (T1–T2); plexos subpapilar y reticular.",
      en: "Cutaneous branches of brachial plexus and upper intercostals (T1–T2); subpapillary/reticular dermal plexuses.",
      fr: "Branches sensitives du plexus brachial et nerfs intercostaux supérieurs."
    },
    action: {
      es: "Barrera física frente a patógenos/deshidratación, termorregulación cutánea y percepción táctil/térmica/nociceptiva.",
      en: "Physical barrier against pathogens/dehydration, thermoregulation, and tactile/thermal/nociceptive perception.",
      fr: "Barrière cutanée, thermorégulation et sensibilité somatique."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: En exploración neurológica o dolor referido cardiaco/radicular, mapear sensibilidad superficial en dermatomas C5–T2 ayuda a localizar el nivel segmentario.",
      en: "Clinical/Nursing: Mapping pinprick/light touch across C5–T2 dermatomes helps localize radicular levels or recognize referred sensory patterns.",
      fr: "Clinique/Soins : L'examen de la sensibilité cutanée sur les dermatomes C5–T2 aide à localiser l'atteinte radiculaire."
    }
  },
  {
    id: "i_thoracoabdominal_dermatome",
    colorId: "#000023",
    layer: "integumentary",
    pinCode: "D2",
    focus: { x: 0, y: 12, scale: 1.95 },
    latin: "Dermatomata thoracoabdominalia (T4–T12)",
    name: {
      es: "Dermatomas Toracoabdominales y Nivel Umbilical (T4–T12)",
      en: "Thoracoabdominal Dermatomes & Umbilical Level (T4–T12)",
      fr: "Dermatomes Thoraco-Abdominaux et Repère Ombilical (T4–T12)"
    },
    region: { es: "Piel de Tórax Inferior y Abdomen", en: "Lower Thoracic & Abdominal Skin", fr: "Peau Thoraco-Abdominale" },
    overview: {
      es: "Franjas cutáneas segmentarias del tronco: T4 cerca de línea mamilar, T7–T9 epigastrio, T10 alrededor del ombligo, T12 suprapúbico.",
      en: "Segmental trunk skin bands: T4 near nipple line, T7–T9 epigastrium, T10 at umbilicus, T12 suprapubic.",
      fr: "Métamères cutanés du tronc : T4 (mamelon), T10 (ombilic), T12 (sus-pubien)."
    },
    relations: {
      es: "Dermis rica en glándulas sudoríparas ecrinas, folículos pilosos y terminaciones nerviosas libres/corpúsculos.",
      en: "Dermis rich in eccrine sweat glands, hair follicles, and sensory mechanoreceptors/nociceptors.",
      fr: "Derme contenant glandes sudoripares et récepteurs sensoriels."
    },
    neurovascular: {
      es: "Ramos cutáneos anteriores y laterales de nervios intercostales y toracoabdominales (T4–T12).",
      en: "Anterior and lateral cutaneous branches of intercostal and thoracoabdominal nerves (T4–T12).",
      fr: "Branches cutanées antérieures et latérales des nerfs intercostaux et thoraco-abdominaux."
    },
    action: {
      es: "Sensibilidad segmentaria del tronco, sudoración termorreguladora y reflejos cutáneos abdominales.",
      en: "Trunk segmental sensation, thermoregulatory sweating, and superficial abdominal reflexes.",
      fr: "Sensibilité segmentaire du tronc, sudation et réflexes cutanés abdominaux."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: El dermatoma T10 corresponde al ombligo; evaluar nivel sensitivo y turgor/integridad cutánea orienta en bloqueos anestésicos y valoración de perfusión.",
      en: "Clinical/Nursing: T10 corresponds to the umbilicus; assessing sensory level and skin turgor/integrity supports block evaluation and hydration checks.",
      fr: "Clinique/Soins : Le dermatome T10 correspond à l'ombilic ; utile pour vérifier le niveau sensitif et l'état cutané."
    }
  },
  {
    id: "i_lumbosacral_dermatome",
    colorId: "#000024",
    layer: "integumentary",
    pinCode: "D3",
    focus: { x: -38, y: 158, scale: 1.9 },
    latin: "Dermatomata lumbosacralia (L1–S2)",
    name: {
      es: "Dermatomas Lumbosacros del Miembro Inferior (L1–S2)",
      en: "Lumbosacral Lower Limb Dermatomes (L1–S2)",
      fr: "Dermatomes Lombo-Sacrés du Membre Inférieur (L1–S2)"
    },
    region: { es: "Superficie Cutánea de Muslo, Pierna y Pie", en: "Cutaneous Thigh, Leg & Foot", fr: "Revêtement Cutané Cuisse, Jambe et Pied" },
    overview: {
      es: "Distribución sensitiva de raíces lumbosacras en miembro inferior (L2–L3 muslo anterior, L4 cara medial de pierna, L5 dorso del pie/hallux, S1 borde lateral/planta).",
      en: "Lower limb dermatomal map (L2–L3 anterior thigh, L4 medial leg, L5 dorsum of foot/great toe, S1 lateral foot/sole).",
      fr: "Territoires sensitifs lombo-sacrés (L4 face médiale jambe, L5 dos du pied/hallux, S1 bord latéral)."
    },
    relations: {
      es: "Incluye piel sobre zonas de apoyo y prominencias óseas expuestas a fricción o presión.",
      en: "Includes skin overlying weight-bearing areas and bony prominences exposed to pressure or shear.",
      fr: "Inclut la peau des zones d'appui et des saillies osseuses."
    },
    neurovascular: {
      es: "Ramos cutáneos de plexos lumbar y sacro (genitofemoral, femorocutáneo lateral, safeno, fibular, sural).",
      en: "Cutaneous branches of lumbar and sacral plexuses (genitofemoral, lateral femoral cutaneous, saphenous, fibular, sural).",
      fr: "Branches sensitives des plexus lombaire et sacré (saphène, fibulaire, sural)."
    },
    action: {
      es: "Sensibilidad protectora de marcha/apoyo, termorregulación y barrera tisular periférica.",
      en: "Protective sensation during weight-bearing, thermoregulation, and peripheral tissue barrier.",
      fr: "Sensibilité protectrice à l'appui, thermorégulation et protection cutanée."
    },
    clinicalPearl: {
      es: "Clínica/Enfermería: Inspeccionar diariamente piel de talones, maléolos y sacro en pacientes encamados o con neuropatía sensitiva para prevenir lesiones por presión y úlceras.",
      en: "Clinical/Nursing: Daily skin inspection of heels, malleoli, and sacrum in immobilized or sensory-impaired patients prevents pressure injuries.",
      fr: "Clinique/Soins : Inspection cutanée quotidienne des talons, malléoles et sacrum pour prévenir les escarres."
    }
  }
];
