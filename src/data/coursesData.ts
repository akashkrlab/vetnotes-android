import { Course, Subject } from '../types';

export const SUBJECTS_DATA: Subject[] = [
  {
    id: 'van',
    name: 'Veterinary Anatomy',
    code: 'VAN',
    year: '1st Year',
    icon: 'Bone',
    color: 'from-blue-600 to-indigo-700',
    courseCount: 4,
    description: 'Osteology, arthrology, myology, splanchnology and histology of domestic animals (Bovine, Equine, Canine).'
  },
  {
    id: 'vpb',
    name: 'Veterinary Physiology',
    code: 'VPB',
    year: '1st Year',
    icon: 'Activity',
    color: 'from-cyan-600 to-blue-700',
    courseCount: 3,
    description: 'Cardiovascular, respiratory, rumen digestive physiology and lactation biochemistry.'
  },
  {
    id: 'vpp',
    name: 'Veterinary Pathology',
    code: 'VPP',
    year: '2nd Year',
    icon: 'Microscope',
    color: 'from-sky-600 to-blue-800',
    courseCount: 4,
    description: 'General pathology, hemodynamic disorders, neoplasia, necropsy techniques and systemic organ pathology.'
  },
  {
    id: 'vpt',
    name: 'Veterinary Pharmacology',
    code: 'VPT',
    year: '2nd Year',
    icon: 'Pill',
    color: 'from-teal-600 to-blue-700',
    courseCount: 3,
    description: 'Pharmacokinetics, autonomic drugs, antimicrobial chemotherapy in food animals, toxic plants and antidotes.'
  },
  {
    id: 'vpa',
    name: 'Veterinary Parasitology',
    code: 'VPA',
    year: '2nd Year',
    icon: 'Bug',
    color: 'from-emerald-600 to-teal-800',
    courseCount: 3,
    description: 'Helminthology, entomology, acarology and protozoology (Babesia, Theileria, Trypanosoma in Indian cattle).'
  },
  {
    id: 'vsr',
    name: 'Veterinary Surgery',
    code: 'VSR',
    year: '4th Year',
    icon: 'Scissors',
    color: 'from-blue-700 to-indigo-900',
    courseCount: 4,
    description: 'General surgical principles, anaesthesiology, rumenotomy, caesarean section and diagnostic radiography.'
  },
  {
    id: 'vgo',
    name: 'Gynaecology & Obstetrics',
    code: 'VGO',
    year: '4th Year',
    icon: 'HeartHandshake',
    color: 'from-indigo-600 to-blue-800',
    courseCount: 3,
    description: 'Bovine reproductive cycle, artificial insemination, dystocia management, pregnancy diagnosis and sonography.'
  },
  {
    id: 'vcm',
    name: 'Veterinary Clinical Medicine',
    code: 'VCM',
    year: '5th & Internship',
    icon: 'Stethoscope',
    color: 'from-blue-800 to-slate-900',
    courseCount: 5,
    description: 'Metabolic diseases (Milk Fever, Ketosis), mastitis management, canine emergency medicine, and infectious disease protocols.'
  }
];

export const COURSES_DATA: Course[] = [
  {
    id: 'course-van-01',
    title: 'Bovine Osteology & Arthrology Masterclass',
    subtitle: 'High-Yield Anatomy of the Indian Zebu Ox (Bos indicus) Skeleton with Clinical Palpation Points',
    subjectId: 'van',
    subjectName: 'Veterinary Anatomy',
    subjectCode: 'VAN-111',
    year: '1st Year',
    instructorName: 'Dr. Ramesh Sundaram, MVSc, Ph.D.',
    instructorTitle: 'Professor & Head, Dept. of Veterinary Anatomy, TANUVAS Chennai',
    instructorAvatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewCount: 382,
    studentsEnrolled: 2450,
    thumbnail: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&auto=format&fit=crop&q=80',
    isPremium: false,
    priceINR: 0,
    isFeatured: true,
    certificateOffered: true,
    description: 'Complete guide to bovine forelimb, hindlimb, axial skeleton, and skull bones per VCI MSVE syllabus. Includes real bone specimen orientation, muscular attachment lines, foramen identification, nerve blocks landmarks, and radiologic correlation for BVSc 1st year professional exams and ICAR-JRF veterinary entrance.',
    whatYouWillLearn: [
      'Accurate identification and side determination of all bovine appendicular bones',
      'Clinical landmarks for cornual, mental, infraorbital, and epidural nerve blocks in cattle',
      'Distinction between Bos indicus (ox), Equus caballus (horse), and Canis familiaris (dog) skeletal features',
      'Articulations, ligaments, and biomechanics of the stifle and hock joints'
    ],
    requirements: [
      'Enrolled in 1st Year BVSc & AH or preparing for ICAR-PG/JRF',
      'Basic terminology of veterinary anatomical directions (cranial, caudal, dorsal, ventral)'
    ],
    chapters: [
      {
        id: 'van-ch-1',
        title: 'Chapter 1: Forelimb (Thoracic Limb) Bones & Joints',
        lessonCount: 3,
        totalDurationMinutes: 48,
        lessons: [
          {
            id: 'van-les-101',
            title: '1.1 Bovine Scapula & Humerus: Features, Tubercles & Palpation',
            durationMinutes: 16,
            durationFormatted: '16:20',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=500&auto=format&fit=crop&q=80',
            description: 'Detailed demonstration of the scapular spine, acromion process, supraspinatus/infraspinatus fossae, and the bicipital groove of the bovine humerus.',
            isFreePreview: true,
            keyTopics: ['Tuber scapulae', 'Acromion process absence in horse vs present in ox', 'Musculospiral groove', 'Shoulder joint capsule'],
            notes: {
              id: 'note-van-101',
              title: 'High-Yield Clinical Anatomy: Bovine Scapula & Humerus',
              pages: 6,
              fileSize: '2.4 MB',
              downloadFilename: 'Bovine_Scapula_Humerus_Notes.pdf',
              highYieldBullets: [
                'In Ox: Scapular spine is positioned such that the supraspinous fossa to infraspinous fossa ratio is 1:3 (unlike horse where it is 1:2).',
                'Tuber spinae is prominent in the ox scapular spine middle border.',
                'Acromion process is present in Ox and Dog, but ABSENT in Horse and Pig.',
                'Bicipital groove (sulcus intertubercularis) is undivided in Ox and Dog, but divided by an intermediate ridge in Horse.',
                'The Musculospiral groove of the humerus accommodates the Radial Nerve. Supracondylar fractures can cause radial nerve paralysis leading to dropped elbow and inability to extend carpus/digits.'
              ],
              clinicalPearls: [
                'Clinical Landmark: The lateral tuberosity of the humerus is palpated as the point of the shoulder (crucial for shoulder joint arthrocentesis).',
                'Nerve Vulnerability: Radial nerve winding around the musculospiral groove is vulnerable to lateral humeral body trauma.'
              ]
            },
            quiz: [
              {
                id: 'q-van-101-1',
                question: 'Which of the following domestic animals characteristically lacks an acromion process on its scapula?',
                options: ['Ox (Bos indicus)', 'Horse (Equus caballus)', 'Dog (Canis familiaris)', 'Goat (Capra hircus)'],
                correctIndex: 1,
                explanation: 'The acromion process is completely absent in the equine (horse) scapula. In ruminants (ox, goat) and carnivores (dog, cat), the acromion process is distinct.',
                referenceBook: "Sisson and Grossman's The Anatomy of the Domestic Animals, 5th Ed."
              },
              {
                id: 'q-van-101-2',
                question: 'In the bovine humerus, the ratio of the supraspinous fossa to the infraspinous fossa of the scapula is approximately:',
                options: ['1:1', '1:2', '1:3', '2:3'],
                correctIndex: 2,
                explanation: 'In the ox, the supraspinous fossa is significantly narrower than the infraspinous fossa, roughly in a 1:3 proportion. In the horse, the proportion is roughly 1:2.',
                referenceBook: 'ICAR Veterinary Anatomy Question Bank'
              },
              {
                id: 'q-van-101-3',
                question: 'A cow with humeral shaft fracture presents with a dropped elbow, knuckling of digits, and loss of skin sensation on the cranial forearm. Which nerve is traumatized?',
                options: ['Suprascapular nerve', 'Radial nerve', 'Median nerve', 'Ulnar nerve'],
                correctIndex: 1,
                explanation: 'The radial nerve courses in the musculospiral groove of the humerus and innervates the triceps brachii (elbow extension) and carpal/digital extensor muscles.',
                referenceBook: 'Veterinary Surgery and Radiology Textbook'
              }
            ]
          },
          {
            id: 'van-les-102',
            title: '1.2 Radius, Ulna & Carpal Joint of Ruminants vs Equine',
            durationMinutes: 18,
            durationFormatted: '18:15',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=500&auto=format&fit=crop&q=80',
            description: 'Comparison of fused radio-ulnar synostosis in cattle with two interosseous spaces versus equine and canine radius-ulna mobility.',
            isFreePreview: true,
            keyTopics: ['Radio-ulnar interosseous spaces (proximal & distal)', 'Olecranon process & tuber olecrani', 'Carpal canal boundaries', 'Accessory carpal bone'],
            notes: {
              id: 'note-van-102',
              title: 'Bovine Antebrachium & Carpus Study Sheet',
              pages: 5,
              fileSize: '1.9 MB',
              downloadFilename: 'Bovine_Radius_Ulna_Carpus.pdf',
              highYieldBullets: [
                'In Ox: Radius and Ulna are completely fused along their shaft, presenting TWO interosseous spaces (proximal and distal).',
                'In Horse: The ulna shaft tapers and fuses in the proximal third, leaving only ONE interosseous space.',
                'The bovine carpus has 6 carpal bones: Proximal row (radial, intermediate, ulnar, accessory) and Distal row (fused 2nd+3rd carpal, 4th carpal; 1st carpal is absent).',
                'Accessory carpal bone in ox is discoid and projects backwards.'
              ],
              clinicalPearls: [
                'Carpal hygroma in cattle typically occurs over the dorsal aspect of the carpus due to repeated contact with hard concrete floors.'
              ]
            },
            quiz: [
              {
                id: 'q-van-102-1',
                question: 'How many interosseous spaces are present between the radius and ulna in the ox?',
                options: ['Zero (completely obliterated)', 'One proximal only', 'Two (proximal and distal)', 'Three'],
                correctIndex: 2,
                explanation: 'In the ox, the ulna extends the entire length of the radius and fuses to form both a proximal and a distal radio-ulnar interosseous space.',
                referenceBook: 'Ruminant Anatomy Atlas'
              }
            ]
          },
          {
            id: 'van-les-103',
            title: '1.3 Bovine Metacarpus (Cannon Bone) & Digit Anatomy',
            durationMinutes: 14,
            durationFormatted: '14:05',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1516715094483-75da7dee9758?w=500&auto=format&fit=crop&q=80',
            description: 'Examination of the large fused 3rd and 4th metacarpal bone, small 5th metacarpal vestige, interdigital cleft, and pedal bone.',
            isFreePreview: false,
            keyTopics: ['Fused 3rd & 4th metacarpus', 'Intertrochlear notch', 'Proximal and distal sesamoids', 'Pedal bone (P3) extensor process'],
            notes: {
              id: 'note-van-103',
              title: 'Bovine Cannon & Foot Anatomy Guide',
              pages: 4,
              fileSize: '1.7 MB',
              downloadFilename: 'Bovine_Metacarpus_Foot_Notes.pdf',
              highYieldBullets: [
                'The large metacarpal bone of the ox is formed by the fusion of the 3rd and 4th metacarpal bones.',
                'A distinct vertical vascular groove marks the line of fusion dorsally and palmarly.',
                'Distally, it presents two articular condyles separated by a deep intertrochlear notch.'
              ],
              clinicalPearls: [
                'In dairy cows, 80% of foot lameness affects the hindlimb, and 85% of that involves the outer (lateral) claw.'
              ]
            }
          }
        ]
      },
      {
        id: 'van-ch-2',
        title: 'Chapter 2: Hindlimb Bones & Clinical Pelvimetry',
        lessonCount: 2,
        totalDurationMinutes: 34,
        lessons: [
          {
            id: 'van-les-104',
            title: '2.1 Bovine Os Coxae (Pelvis) & Maternal Conjugates',
            durationMinutes: 18,
            durationFormatted: '18:30',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1516715094483-75da7dee9758?w=500&auto=format&fit=crop&q=80',
            description: 'Tuber coxae (hook bone), tuber ischii (pin bone), pelvic inlet, conjugata vera, and clinical relevance to dystocia in Indian zebu dairy breeds.',
            isFreePreview: true,
            keyTopics: ['Tuber coxae (Hook bones)', 'Tuber ischii (Pin bones)', 'Conjugata vera diameter', 'Sacrosciatic ligament'],
            notes: {
              id: 'note-van-104',
              title: 'Clinical Pelvimetry & Bovine Pelvis Anatomy',
              pages: 7,
              fileSize: '2.8 MB',
              downloadFilename: 'Clinical_Pelvimetry_Bovine.pdf',
              highYieldBullets: [
                'Tuber coxae forms the "point of hip" or "hook bone".',
                'Tuber ischii is trifid in ox and forms the "pin bone".',
                'The pelvic floor in the cow is concave and dips down before rising caudally, which predisposes to delayed delivery if the fetus catches on the pubic brim.',
                'The conjugata vera is measured from the promontory of the sacrum to the cranial border of the pubic symphysis.'
              ],
              clinicalPearls: [
                'External pelvimetry in crossbred heifers: A narrow inter-tuber coxae distance (<32 cm) is strongly correlated with feto-pelvic disproportion dystocia.'
              ]
            },
            quiz: [
              {
                id: 'q-van-104-1',
                question: 'The "Pin Bone" commonly palpated and evaluated in dairy cattle judging corresponds to which anatomical structure?',
                options: ['Tuber coxae', 'Tuber ischii', 'Tuber sacrale', 'Greater trochanter'],
                correctIndex: 1,
                explanation: 'Tuber ischii forms the pin bone (caudal aspect of pelvic floor), while Tuber coxae forms the hook bone (lateral aspect of flank).',
                referenceBook: 'Veterinary Clinical Obstetrics and Gynaecology'
              }
            ]
          },
          {
            id: 'van-les-105',
            title: '2.2 Bovine Femur, Patella & Stifle Locking Mechanism',
            durationMinutes: 16,
            durationFormatted: '16:10',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=500&auto=format&fit=crop&q=80',
            description: 'Supracondylar fossa, medial trochlear ridge prominence, patellar ligaments, and pathophysiology of upward fixation of patella (Stringhalt / Saran) in bullocks.',
            isFreePreview: false,
            keyTopics: ['Trochlea medial ridge', 'Medial patellar desmotomy landmark', 'Fovea capitis femoris', 'Upward fixation of patella'],
            notes: {
              id: 'note-van-105',
              title: 'Stifle Joint & Medial Patellar Desmotomy Clinical Note',
              pages: 5,
              fileSize: '2.1 MB',
              downloadFilename: 'Stifle_Joint_Desmotomy.pdf',
              highYieldBullets: [
                'Ox has 3 patellar ligaments: Medial, Middle (straight), and Lateral patellar ligaments.',
                'The medial ridge of the femoral trochlea is much larger and rounded, allowing the medial patellar ligament to catch when limb is extended.',
                'Upward fixation of the patella is surgically treated by "Medial Patellar Desmotomy" under local infiltration.'
              ],
              clinicalPearls: [
                'In working bullocks with upward fixation of patella, the affected leg is rigidly extended backwards with knuckles resting on the ground during initial step.'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-vsr-01',
    title: 'Veterinary General Surgery & Ruminant Laparotomy',
    subtitle: 'From Sterile Asepsis and Local Anaesthesia to Flank Rumenotomy in Indian Bovines',
    subjectId: 'vsr',
    subjectName: 'Veterinary Surgery',
    subjectCode: 'VSR-411',
    year: '4th Year',
    instructorName: 'Dr. Anand Kumar, MVSc, Ph.D. (Surgery)',
    instructorTitle: 'Associate Professor, Indian Veterinary Research Institute (IVRI), Bareilly',
    instructorAvatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&auto=format&fit=crop&q=80',
    rating: 4.95,
    reviewCount: 512,
    studentsEnrolled: 3180,
    thumbnail: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=800&auto=format&fit=crop&q=80',
    isPremium: true,
    priceINR: 599,
    originalPriceINR: 1499,
    isFeatured: true,
    certificateOffered: true,
    description: 'Comprehensive practical surgery course designed for BVSc clinical years and field practitioners. Learn how to perform inverted L-block, paravertebral nerve block (Magda and Farquharson technique), left paralumbar flank rumenotomy for hardware disease / plastic foreign body impaction, and multilayer abdominal closure with surgical knot-tying.',
    whatYouWillLearn: [
      'Proximal vs Distal paravertebral nerve blocks: needle insertion sites, spinal nerves T13, L1, L2',
      'Step-by-step Left Flank Rumenotomy: skin incision, external oblique, internal oblique, transversus abdominis, peritoneum',
      'Rumen anchoring techniques (Weingart frame, continuous Cushing suture to skin, towel clamp fixation)',
      'Suture materials selection: Chromic Catgut vs Polyglactin 910 (Vicryl) vs Polyamide (Nylon) in veterinary surgery'
    ],
    requirements: [
      'Completed 1st and 2nd Year BVSc & AH (Anatomy and Pharmacology)',
      'Understanding of basic surgical instruments (Scalpel, Mayo scissors, Allis forceps, Needle holders)'
    ],
    chapters: [
      {
        id: 'vsr-ch-1',
        title: 'Chapter 1: Local Anaesthesia & Field Surgical Blocks',
        lessonCount: 2,
        totalDurationMinutes: 32,
        lessons: [
          {
            id: 'vsr-les-201',
            title: '1.1 Paravertebral Nerve Block: Proximal (Farquharson) vs Distal (Magda)',
            durationMinutes: 17,
            durationFormatted: '17:40',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1583912267670-6575ad362e49?w=500&auto=format&fit=crop&q=80',
            description: 'Master the anatomical landmarks to desensitize the 13th thoracic (T13), 1st lumbar (L1), and 2nd lumbar (L2) spinal nerves for pain-free flank laparotomy.',
            isFreePreview: true,
            keyTopics: ['T13, L1, L2 spinal nerves', 'Farquharson proximal block technique', 'Magda Cakala distal block', '2% Lignocaine HCl dosage'],
            notes: {
              id: 'note-vsr-201',
              title: 'Paravertebral Anaesthesia in Cattle Protocol Sheet',
              pages: 6,
              fileSize: '2.5 MB',
              downloadFilename: 'Paravertebral_Block_Surgery_Notes.pdf',
              highYieldBullets: [
                'Nerves blocked: Ventral and dorsal branches of T13 (last thoracic), L1 (iliohypogastric), and L2 (ilioinguinal).',
                'Proximal (Farquharson) Block: Needle is placed cranial to the transverse processes of L1, L2, and L3 to block spinal nerves near intervertebral foramina.',
                'Distal (Magda) Block: Needle is placed at the tips of the transverse processes of L1, L2, and L4.',
                'Signs of successful block: Flank skin temperature rises (vasodilation), absence of skin pinch response, flank muscles relax, spine scolioses with concavity towards the blocked side.'
              ],
              clinicalPearls: [
                'Crucial Clinical Sign: Look for scoliosis towards the injected side—this is the single most reliable sign of a successful proximal paravertebral nerve block in cattle.'
              ]
            },
            quiz: [
              {
                id: 'q-vsr-201-1',
                question: 'Which spinal nerves must be desensitized to achieve complete anaesthesia of the paralumbar fossa in cattle?',
                options: ['T12, T13, L1', 'T13, L1, L2', 'L1, L2, L3', 'L2, L3, L4'],
                correctIndex: 1,
                explanation: 'The bovine paralumbar fossa receives motor and sensory innervation from the dorsal and ventral branches of the 13th thoracic (T13), 1st lumbar (L1), and 2nd lumbar (L2) spinal nerves.',
                referenceBook: 'Hall & Clarke Veterinary Anaesthesia and Analgesia'
              },
              {
                id: 'q-vsr-201-2',
                question: 'What is the characteristic clinical sign indicating a successful unilateral proximal paravertebral nerve block in an standing cow?',
                options: ['Ataxia of the contralateral hind leg', 'Lateral deviation of the spine (scoliosis) concave to the blocked side', 'Immediate recumbency', 'Profuse salivation'],
                correctIndex: 1,
                explanation: 'Paralysis of the paralumbar muscle tunic on the injected side causes the opposing normal musculature to bow the spine, causing scoliosis with the concavity directed toward the desensitized flank.',
                referenceBook: 'Ruminant Surgery: A Field Guide'
              }
            ]
          },
          {
            id: 'vsr-les-202',
            title: '1.2 Epidural Anaesthesia: Caudal vs Lumbosacral in Ruminants',
            durationMinutes: 15,
            durationFormatted: '15:10',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=500&auto=format&fit=crop&q=80',
            description: 'Technique for caudal epidural at the Co1-Co2 space for dystocia, rectal prolapse, and episiotomy in standing cows without causing recumbency.',
            isFreePreview: false,
            keyTopics: ['First intercoccygeal space (Co1-Co2)', 'Hanging drop technique', 'Dose: 1 ml per 100 kg body weight 2% Lignocaine', 'Prevention of hindlimb paralysis'],
            notes: {
              id: 'note-vsr-202',
              title: 'Caudal Epidural Protocol & Dosage Guide',
              pages: 4,
              fileSize: '1.8 MB',
              downloadFilename: 'Caudal_Epidural_Notes.pdf',
              highYieldBullets: [
                'Site: Sacrococcygeal (S5-Co1) or First Intercoccygeal (Co1-Co2) space.',
                'Identification: Pump the tail up and down; the first movable depression caudal to the sacrum is Co1-Co2.',
                'Low caudal epidural dose in cattle: 0.2 to 0.22 mg/kg or approximately 4-5 mL of 2% lignocaine for a 450 kg cow.',
                'High doses (>10 mL) diffuse cranial to the lumbosacral plexus (L4-S2) and cause undesirable motor paralysis and recumbency.'
              ],
              clinicalPearls: [
                'Hanging drop technique: A drop of local anaesthetic placed in the needle hub is sucked inwards by negative epidural pressure when the spinal needle enters the epidural space.'
              ]
            }
          }
        ]
      },
      {
        id: 'vsr-ch-2',
        title: 'Chapter 2: Left Flank Rumenotomy Surgery',
        lessonCount: 2,
        totalDurationMinutes: 38,
        lessons: [
          {
            id: 'vsr-les-203',
            title: '2.1 Surgical Anatomy of Left Paralumbar Fossa & Incision',
            durationMinutes: 19,
            durationFormatted: '19:20',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=500&auto=format&fit=crop&q=80',
            description: 'Borders of the left paralumbar fossa (last rib, lumbar transverse processes, internal abdominal oblique ridge) and systematic muscle layer division.',
            isFreePreview: false,
            keyTopics: ['Paralumbar fossa boundaries', 'External oblique muscle direction', 'Internal oblique direction', 'Grid incision vs vertical incision'],
            notes: {
              id: 'note-vsr-203',
              title: 'Rumenotomy Surgical Anatomy & Incision Guide',
              pages: 5,
              fileSize: '2.2 MB',
              downloadFilename: 'Rumenotomy_Incision_Guide.pdf',
              highYieldBullets: [
                'Boundaries: Cranial = 13th rib; Dorsal = Transverse processes of lumbar vertebrae; Ventro-caudal = Cranial border of tensor fasciae latae.',
                'Muscle layers divided in order: Skin, Subcutaneous tissue, External abdominal oblique (fibres run caudo-ventral), Internal abdominal oblique (fibres run cranio-ventral), Transversus abdominis (fibres run vertical/dorso-ventral), Transversalis fascia, Parietal peritoneum.'
              ]
            }
          },
          {
            id: 'vsr-les-204',
            title: '2.2 Rumen Exteriorization, Exploration & Two-Layer Inverting Closure',
            durationMinutes: 19,
            durationFormatted: '19:15',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&auto=format&fit=crop&q=80',
            description: 'Prevention of peritoneal contamination during ruminal evacuation. Suture patterns: Lembert, Cushing, and Connell using absorbable suture.',
            isFreePreview: false,
            keyTopics: ['Rumen shroud & Weingart frame', 'Exploration of reticulum for metallic foreign bodies (TRP)', 'Two-layer inverting closure (Cushing followed by Lembert)', 'Abdominal wall closure'],
            notes: {
              id: 'note-vsr-204',
              title: 'Rumen Closure & Suture Patterns Protocol',
              pages: 6,
              fileSize: '2.6 MB',
              downloadFilename: 'Rumen_Suturing_Protocol.pdf',
              highYieldBullets: [
                'Rumen wall incision must be closed in two continuous inverting layers (Cushing followed by Lembert, or Connell followed by Cushing) using #2 Chromic Catgut or Vicryl.',
                'Neither first nor second layer should penetrate into the rumen lumen in the second seal to avoid stitch sinus or peritonitis.',
                'Peritoneum and transversus abdominis are closed together with simple continuous suture.'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-vpp-01',
    title: 'Veterinary Clinical Pathology & Blood Smear Diagnostics',
    subtitle: 'Microscopic Identification of Haemoprotozoan Parasites and Toxic Changes in Blood Films',
    subjectId: 'vpp',
    subjectName: 'Veterinary Pathology',
    subjectCode: 'VPP-211',
    year: '2nd Year',
    instructorName: 'Dr. Priya Varma, MVSc (Pathology)',
    instructorTitle: 'Associate Professor, GADVASU Ludhiana',
    instructorAvatar: 'https://images.unsplash.com/photo-1594824813583-43187a2a013d?w=200&auto=format&fit=crop&q=80',
    rating: 4.88,
    reviewCount: 290,
    studentsEnrolled: 1890,
    thumbnail: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&auto=format&fit=crop&q=80',
    isPremium: false,
    priceINR: 0,
    isFeatured: false,
    certificateOffered: true,
    description: 'Master practical veterinary hematology: Romanowsky and Giemsa staining techniques, differential leukocyte counts, toxic neutrophils, Howell-Jolly bodies, and diagnosis of endemic Indian tick-borne diseases: Babesia bigemina, Theileria annulata (Koch blue bodies in lymph node aspirates), and Anaplasma marginale.',
    whatYouWillLearn: [
      'Accurate peripheral blood smear preparation, feathered edge examination, and Giemsa staining',
      'Distinguishing Babesia bigemina (large paired piriform bodies at acute angle) vs Babesia bovis',
      'Identification of Theileria annulata piroplasms in RBCs and schizonts in prescapular lymph node smears',
      'Differentiating Anaplasma marginale (peripheral inclusion) from Howell-Jolly bodies and stain artifacts'
    ],
    requirements: [
      'Basic knowledge of light microscopy and oil immersion (100x)',
      'Understanding of canine and bovine hematopoiesis'
    ],
    chapters: [
      {
        id: 'vpp-ch-1',
        title: 'Chapter 1: Tick-Borne Haemoparasites of Ruminants',
        lessonCount: 2,
        totalDurationMinutes: 30,
        lessons: [
          {
            id: 'vpp-les-301',
            title: '1.1 Babesiosis (Redwater Fever) vs Anaplasmosis Blood Smear Diagnosis',
            durationMinutes: 15,
            durationFormatted: '15:20',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500&auto=format&fit=crop&q=80',
            description: 'Microscopic identification of Babesia bigemina versus Anaplasma marginale under 1000x oil immersion. Haemoglobinuria differentiation from haematuria.',
            isFreePreview: true,
            keyTopics: ['Babesia bigemina acute angle piriforms', 'Anaplasma marginale marginal dots', 'Rhipicephalus microplus vector', 'Diminazene aceturate & Imidocarb therapy'],
            notes: {
              id: 'note-vpp-301',
              title: 'Haemoparasites Differential Diagnosis Chart',
              pages: 5,
              fileSize: '2.0 MB',
              downloadFilename: 'Haemoparasites_Diagnostics_VetNotes.pdf',
              highYieldBullets: [
                'Babesia bigemina: Large piroplasm, paired pyriform bodies joined at an ACUTE angle inside erythrocytes.',
                'Babesia bovis: Smaller piroplasm, paired at an OBTUSE angle, frequently sequestered in brain capillaries causing cerebral babesiosis.',
                'Anaplasma marginale: True rickettsial organism, situated at the extreme MARGIN of the RBC, strictly non-motile, causes severe anaemia WITHOUT haemoglobinuria (extravascular hemolysis).',
                'Treatment: Diminazene aceturate (Berenil) at 3.5 mg/kg deep IM for Babesia; Oxytetracycline at 20 mg/kg long-acting for Anaplasma.'
              ],
              clinicalPearls: [
                'Field Differential: Red urine that clears on centrifugation is Haematuria (RBCs pellet down, e.g. enzootic bovine haematuria or bracken fern poisoning). Red urine that remains uniformly red is Haemoglobinuria (intravascular hemolysis, e.g. Babesiosis or Bacillary hemoglobinuria).'
              ]
            },
            quiz: [
              {
                id: 'q-vpp-301-1',
                question: 'Which microscopic characteristic distinguishes Babesia bigemina from Babesia bovis on a Romanowsky stained thin blood smear?',
                options: [
                  'Babesia bigemina is smaller and paired at an obtuse angle',
                  'Babesia bigemina is larger (>2.5 µm) and paired at an acute angle in the RBC center',
                  'Babesia bigemina forms ring forms exclusively in leukocytes',
                  'Babesia bigemina produces Koch blue bodies in platelets'
                ],
                correctIndex: 1,
                explanation: 'Babesia bigemina is the classic large babesia, measuring 4-5 µm, typically appearing as paired pear-shaped trophozoites joined at an acute angle.',
                referenceBook: "Soulsby's Helminths, Arthropods and Protozoa of Domesticated Animals"
              },
              {
                id: 'q-vpp-301-2',
                question: 'A Jersey crossbred cow in Punjab exhibits high fever (106°F), severe pale mucous membranes, jaundice, but completely NORMAL yellow-colored urine. Blood film reveals dense, round basophilic inclusions on the erythrocyte periphery. What is the diagnosis?',
                options: ['Babesiosis', 'Anaplasmosis', 'Theileriosis', 'Leptospirosis'],
                correctIndex: 1,
                explanation: 'Anaplasmosis causes pure extravascular erythrophagocytosis in the spleen and liver without intravascular hemolysis, therefore producing profound anaemia and jaundice without haemoglobinuria.',
                referenceBook: 'Blood Diseases of Cattle, ICAR'
              }
            ]
          },
          {
            id: 'vpp-les-302',
            title: '1.2 Bovine Theileriosis & Koch Blue Bodies in Lymph Node Biopsy',
            durationMinutes: 15,
            durationFormatted: '15:10',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=500&auto=format&fit=crop&q=80',
            description: 'Prescapular lymph node needle biopsy technique to demonstrate macroschizonts (Koch blue bodies) inside lymphoblasts for early diagnosis before piroplasms appear in blood.',
            isFreePreview: false,
            keyTopics: ['Theileria annulata', 'Koch blue bodies (macroschizonts)', 'Hyalomma anatolicum vector', 'Buparvaquone therapy (2.5 mg/kg)'],
            notes: {
              id: 'note-vpp-302',
              title: 'Theileriosis Lymph Node Biopsy Diagnostic Guide',
              pages: 4,
              fileSize: '1.7 MB',
              downloadFilename: 'Theileriosis_Biopsy_Guide.pdf',
              highYieldBullets: [
                'Prescapular lymph node enlargement is the first clinical hallmark of Tropical Bovine Theileriosis.',
                'Giemsa stained needle aspirate of lymph node demonstrates circular to irregular multinucleated schizonts in the cytoplasm of lymphoblasts (Koch blue bodies).',
                'Drug of choice is Buparvaquone (2.5 mg/kg single IM dose).'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-vgo-01',
    title: 'Bovine Theriogenology & Reproductive Ultrasonography',
    subtitle: 'Estrous Synchronization, Rectal Palpation Mastery and Pregnancy Diagnosis in Dairy Cattle',
    subjectId: 'vgo',
    subjectName: 'Gynaecology & Obstetrics',
    subjectCode: 'VGO-411',
    year: '4th Year',
    instructorName: 'Dr. Suresh Chandra, MVSc, Ph.D. (Theriogenology)',
    instructorTitle: 'Former Dean & Chief Theriogenologist, KVAFSU Bidar',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    rating: 4.92,
    reviewCount: 420,
    studentsEnrolled: 2780,
    thumbnail: 'https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?w=800&auto=format&fit=crop&q=80',
    isPremium: true,
    priceINR: 699,
    originalPriceINR: 1999,
    isFeatured: true,
    certificateOffered: true,
    description: 'Definitive training for veterinary students and practitioners on bovine female reproductive tract palpation per rectum. Learn to systematically identify the cervix, retract the uterus, locate ovaries, differentiate corpus luteum stages from cysts, execute Ovsynch / CIDR protocols, and master transrectal B-mode ultrasound pregnancy diagnosis from Day 28.',
    whatYouWillLearn: [
      'Systematic 4-step rectal palpation: Cervix anchoring, intercornual ligament retraction, horn symmetry, ovarian mapping',
      'The 4 cardinal signs of pregnancy in cattle (membrane slip, amniotic vesicle, placentomes, middle uterine artery fremitus)',
      'Ovsynch protocol schedule: GnRH (Day 0) -> PGF2alpha (Day 7) -> GnRH (Day 9) -> Timed AI at 16-24 hours',
      'Distinction between follicular cysts (>25 mm, thin-walled, >10 days) and luteal cysts on transrectal ultrasound'
    ],
    requirements: [
      'Completion of Veterinary Anatomy (Female Splanchnology) and Physiology (Endocrinology)',
      'Protective rectal sleeves, obstetrical lubricant, and safety handling'
    ],
    chapters: [
      {
        id: 'vgo-ch-1',
        title: 'Chapter 1: Rectal Palpation & Cardinal Signs of Pregnancy',
        lessonCount: 2,
        totalDurationMinutes: 36,
        lessons: [
          {
            id: 'vgo-les-401',
            title: '1.1 The 4 Cardinal Signs of Bovine Pregnancy & Gestation Calendar',
            durationMinutes: 18,
            durationFormatted: '18:50',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?w=500&auto=format&fit=crop&q=80',
            description: 'Learn how to detect membrane slip (Day 30-35), amniotic vesicle (Day 35-65), placentomes (Day 75 onwards), and middle uterine artery fremitus (Day 110+).',
            isFreePreview: true,
            keyTopics: ['Membrane slip technique', 'Amniotic vesicle palpation', 'Placentome sizing', 'Uterine artery fremitus (whirring pulse)'],
            notes: {
              id: 'note-vgo-401',
              title: 'Bovine Pregnancy Diagnosis by Rectal Palpation',
              pages: 7,
              fileSize: '3.1 MB',
              downloadFilename: 'Bovine_Pregnancy_Diagnosis_Cardinal_Signs.pdf',
              highYieldBullets: [
                'Cardinal Signs (Definitive confirmation of live pregnancy): (1) Chorioallantoic membrane slip, (2) Amniotic vesicle palpation, (3) Placentomes (cotyledons), (4) Palpation of fetus itself.',
                'Membrane slip can be felt as early as Day 30-35 of gestation by gently picking up the pregnant uterine horn between thumb and fingers and letting it slip through.',
                'Placentomes become palpable at roughly 75 to 80 days of gestation, resembling corks or small lemons.',
                'Fremitus in the middle uterine artery: Present ipsilateral to pregnancy by Day 100-120; bilateral fremitus occurs around Day 180+.'
              ],
              clinicalPearls: [
                'Warning on Membrane Slip: Never attempt aggressive or multiple membrane slips on Day 30-40 as rupture of the fragile embryonic vesicle or amnion can induce early embryonic death (EED).'
              ]
            },
            quiz: [
              {
                id: 'q-vgo-401-1',
                question: 'Which of the following is considered one of the definitive "Cardinal Signs" of pregnancy on bovine rectal palpation?',
                options: [
                  'Presence of a large corpus luteum on the right ovary',
                  'Chorioallantoic membrane slip',
                  'Cervical hypertrophy and closure',
                  'Absence of estrus behavior at 21 days'
                ],
                correctIndex: 1,
                explanation: 'The four cardinal signs of pregnancy are: (1) Chorioallantoic membrane slip, (2) Amniotic vesicle, (3) Placentomes, and (4) Palpation of the fetus. An active CL or non-return to estrus are only suggestive/presumptive signs.',
                referenceBook: "Roberts' Veterinary Obstetrics and Genital Diseases"
              },
              {
                id: 'q-vgo-401-2',
                question: 'At approximately what stage of gestation can placentomes (caruncles fused with cotyledons) first be clearly palpated per rectum in cattle?',
                options: ['30 to 35 days', '45 to 50 days', '75 to 80 days', '120 to 140 days'],
                correctIndex: 2,
                explanation: 'Placentomes reach the size of a dime to a quarter and become reliably palpable starting around Day 75 to 80 of gestation.',
                referenceBook: 'ICAR PG Entrance Guide in Veterinary Gynaecology'
              }
            ]
          },
          {
            id: 'vgo-les-402',
            title: '1.2 Estrous Synchronization Protocols: Ovsynch, CIDR & Double-PGF',
            durationMinutes: 18,
            durationFormatted: '18:10',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?w=500&auto=format&fit=crop&q=80',
            description: 'Timing, pharmacology, and practical field administration of Buserelin (GnRH analog), Dinoprost/Cloprostenol (PGF2alpha), and progesterone intravaginal inserts for repeat breeder cows.',
            isFreePreview: false,
            keyTopics: ['Ovsynch day-by-day protocol', 'CIDR insertion and removal', 'Presynch-Ovsynch for dairy herds', 'Handling of repeat breeder cattle'],
            notes: {
              id: 'note-vgo-402',
              title: 'Synchronization Protocols & Hormonal Schedules',
              pages: 5,
              fileSize: '2.3 MB',
              downloadFilename: 'Estrous_Synchronization_Protocols.pdf',
              highYieldBullets: [
                'Standard Ovsynch: Day 0: GnRH (10 µg Buserelin) -> Day 7: PGF2alpha (500 µg Cloprostenol) -> Day 9: GnRH (10 µg) -> Day 10 (16-20 hrs later): Timed Artificial Insemination (TAI).',
                'Progesterone CIDR protocol: Insert CIDR Day 0, inject PGF2alpha on Day 6 or 7, pull CIDR 24 hours later, AI at 48-54 hours.'
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'course-vpt-01',
    title: 'Veterinary Antimicrobial Chemotherapy & Critical Dosages',
    subtitle: 'Rational Antibiotic Selection, Withdrawal Periods and Toxicity in Indian Food Animals',
    subjectId: 'vpt',
    subjectName: 'Veterinary Pharmacology',
    subjectCode: 'VPT-221',
    year: '2nd Year',
    instructorName: 'Dr. Meenakshi Sundaram, MVSc (Pharmacology)',
    instructorTitle: 'Professor, WBUAFS Kolkata',
    instructorAvatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&auto=format&fit=crop&q=80',
    rating: 4.85,
    reviewCount: 310,
    studentsEnrolled: 1940,
    thumbnail: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&auto=format&fit=crop&q=80',
    isPremium: false,
    priceINR: 0,
    isFeatured: false,
    certificateOffered: true,
    description: 'Learn modern rational prescribing for veterinary practitioners in India: Fluoroquinolones (Enrofloxacin), Beta-lactams (Ceftiofur, Amoxicillin-Sulbactam), Macrolides (Tilmicosin toxicity warning), Aminoglycosides, and milk/meat withdrawal time guidelines.',
    whatYouWillLearn: [
      'Concentration-dependent vs Time-dependent antimicrobials and optimal dosing regimens',
      'Cephalosporins in bovine mastitis: 3rd and 4th generation rules and zero-milk withdrawal myths',
      'Fatal cardiac toxicity of Tilmicosin in goats, horses, and swine (and accidental human injection antidote)',
      'Aminoglycoside nephrotoxicity and ototoxicity monitoring in calves and dogs'
    ],
    requirements: ['1st Year Veterinary Physiology and Basic Biochemistry'],
    chapters: [
      {
        id: 'vpt-ch-1',
        title: 'Chapter 1: Major Antibiotic Classes in Large Animal Medicine',
        lessonCount: 2,
        totalDurationMinutes: 28,
        lessons: [
          {
            id: 'vpt-les-501',
            title: '1.1 Beta-Lactams & Cephalosporins: Spectrum, Penicillinase & Dosages',
            durationMinutes: 14,
            durationFormatted: '14:20',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&auto=format&fit=crop&q=80',
            description: 'Time-dependent bactericidal action, Ceftiofur sodium vs Cefoperazone vs Amoxicillin-Clavulanate in bovine respiratory and mammary infections.',
            isFreePreview: true,
            keyTopics: ['Time-dependent killing (%T > MIC)', 'Ceftiofur zero milk discard advantage', 'Beta-lactamase inhibitors', 'Anaphylactic shock management with Adrenaline'],
            notes: {
              id: 'note-vpt-501',
              title: 'Beta-Lactam Antimicrobial Formulations & Dosage Card',
              pages: 5,
              fileSize: '1.9 MB',
              downloadFilename: 'Beta_Lactams_Veterinary_Dosages.pdf',
              highYieldBullets: [
                'Beta-lactams are Time-Dependent bactericidal drugs. Efficacy depends on the percentage of time serum drug levels exceed MIC (%T > MIC). Frequent dosing is more effective than high single doses.',
                'Ceftiofur sodium / hydrochloride is a 3rd gen cephalosporin labeled for bovine respiratory disease (BRD) and acute metritis with zero milk withdrawal in many regulatory schedules.',
                'Procaine Penicillin G should NEVER be administered intravenously; accidental IV injection induces catastrophic CNS excitement, convulsions, and death due to procaine toxicity.'
              ],
              clinicalPearls: [
                'Emergency Counter-measure: Always keep Adrenaline 1:1000 ready when injecting parenteral Penicillin or Iron Dextran in calves.'
              ]
            },
            quiz: [
              {
                id: 'q-vpt-501-1',
                question: 'Accidental intravenous administration of Procaine Penicillin G in a calf results in acute convulsions and collapse primarily because of:',
                options: [
                  'Instant anaphylactic lysis of penicillin',
                  'Acute central nervous system toxicity of the dissociated procaine moiety',
                  'Rapid hyperkalemia from potassium salts',
                  'Acute renal tubular obstruction'
                ],
                correctIndex: 1,
                explanation: 'Procaine Penicillin G is formulated strictly for intramuscular or subcutaneous depot release. If injected IV, free procaine rapidly crosses the blood-brain barrier causing violent convulsions, hyperthermia, and respiratory collapse.',
                referenceBook: "Adams and Adams' Veterinary Pharmacology and Therapeutics"
              }
            ]
          },
          {
            id: 'vpt-les-502',
            title: '1.2 Macrolides & The Fatal Tilmicosin Cardiotoxicity Warning',
            durationMinutes: 14,
            durationFormatted: '14:00',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
            thumbnail: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=500&auto=format&fit=crop&q=80',
            description: 'High accumulation in pulmonary alveolar macrophages vs severe calcium channel blockade cardiotoxicity in goats and humans.',
            isFreePreview: false,
            keyTopics: ['Tilmicosin (Micotil) toxicity in goats & equines', 'Negative inotropism', 'Intravenous Calcium gluconate antidote', 'Tulathromycin comparison'],
            notes: {
              id: 'note-vpt-502',
              title: 'Macrolides & Cardiotoxic Drug Warnings',
              pages: 4,
              fileSize: '1.6 MB',
              downloadFilename: 'Macrolides_Cardiotoxicity_Notes.pdf',
              highYieldBullets: [
                'Tilmicosin causes severe cardiotoxicity (negative inotrope, tachycardia, ventricular arrhythmias) if given IV to cattle or parenterally to goats, horses, and humans.',
                'Never use Tilmicosin in goats or sheep—it is frequently fatal even at therapeutic bovine doses.'
              ]
            }
          }
        ]
      }
    ]
  }
];

export const BVSC_COLLEGES_INDIA = [
  'Indian Veterinary Research Institute (IVRI), Bareilly',
  'Tamil Nadu Veterinary and Animal Sciences University (TANUVAS), Chennai',
  'Guru Angad Dev Veterinary and Animal Sciences University (GADVASU), Ludhiana',
  'Karnataka Veterinary, Animal and Fisheries Sciences University (KVAFSU), Bidar',
  'West Bengal University of Animal and Fishery Sciences (WBUAFS), Kolkata',
  'Rajasthan University of Veterinary and Animal Sciences (RAJUVAS), Bikaner',
  'Maharashtra Animal and Fishery Sciences University (MAFSU), Nagpur',
  'Kerala Veterinary and Animal Sciences University (KVASU), Pookode, Wayanad',
  'Lala Lajpat Rai University of Veterinary and Animal Sciences (LUVAS), Hisar',
  'Nanaji Deshmukh Veterinary Science University (NDVSU), Jabalpur',
  'Sri Venkateswara Veterinary University (SVVU), Tirupati',
  'Bihar Animal Sciences University (BASU), Patna',
  'Assam Agricultural University - College of Veterinary Science, Khanapara',
  'GBPUAT - College of Veterinary and Animal Sciences, Pantnagar',
  'CSK HPKV - Dr. G.C. Negi COVAS, Palampur',
  'Other VCI Recognized Veterinary College in India'
];
