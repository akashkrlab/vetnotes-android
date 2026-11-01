package `in`.vetnotes.app

data class QuizQuestion(
    val id: String,
    val question: String,
    val options: List<String>,
    val correctIndex: Int,
    val explanation: String,
    val referenceBook: String
)

data class PDFNote(
    val id: String,
    val title: String,
    val pages: Int,
    val fileSize: String,
    val highYieldBullets: List<String>,
    val clinicalPearls: List<String>
)

data class VideoLesson(
    val id: String,
    val title: String,
    val durationFormatted: String,
    val videoUrl: String,
    val thumbnail: String,
    val description: String,
    val isFreePreview: Boolean,
    val keyTopics: List<String>,
    val notes: PDFNote? = null,
    val quiz: List<QuizQuestion>? = null
)

data class Chapter(
    val id: String,
    val title: String,
    val lessons: List<VideoLesson>
)

data class Course(
    val id: String,
    val title: String,
    val subtitle: String,
    val subjectCode: String,
    val subjectName: String,
    val year: String,
    val instructorName: String,
    val instructorTitle: String,
    val instructorAvatar: String,
    val rating: Float,
    val reviewCount: Int,
    val studentsEnrolled: Int,
    val thumbnail: String,
    val isPremium: Boolean,
    val priceINR: Int,
    val description: String,
    val whatYouWillLearn: List<String>,
    val chapters: List<Chapter>
)

data class Subject(
    val id: String,
    val code: String,
    val name: String,
    val year: String,
    val courseCount: Int
)

object VetNotesRepository {
    val subjects = listOf(
        Subject("van", "VAN", "Veterinary Anatomy", "1st Year", 4),
        Subject("vpb", "VPB", "Veterinary Physiology", "1st Year", 3),
        Subject("vpp", "VPP", "Veterinary Pathology", "2nd Year", 4),
        Subject("vpt", "VPT", "Veterinary Pharmacology", "2nd Year", 3),
        Subject("vpa", "VPA", "Veterinary Parasitology", "2nd Year", 3),
        Subject("vsr", "VSR", "Veterinary Surgery", "4th Year", 4),
        Subject("vgo", "VGO", "Gynaecology & Obstetrics", "4th Year", 3),
        Subject("vcm", "VCM", "Veterinary Clinical Medicine", "5th & Internship", 5)
    )

    val sampleCourses = listOf(
        Course(
            id = "course-van-01",
            title = "Bovine Osteology & Arthrology Masterclass",
            subtitle = "High-Yield Anatomy of the Indian Zebu Ox (Bos indicus) Skeleton with Clinical Landmarks",
            subjectCode = "VAN-111",
            subjectName = "Veterinary Anatomy",
            year = "1st Year",
            instructorName = "Dr. Ramesh Sundaram, MVSc, Ph.D.",
            instructorTitle = "Professor, Dept. of Veterinary Anatomy, TANUVAS Chennai",
            instructorAvatar = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200",
            rating = 4.9f,
            reviewCount = 382,
            studentsEnrolled = 2450,
            thumbnail = "https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800",
            isPremium = false,
            priceINR = 0,
            description = "Complete guide to bovine forelimb, hindlimb, and skull bones per VCI MSVE syllabus. Includes real bone specimen orientation, muscular attachment lines, foramen identification, and nerve block palpation landmarks.",
            whatYouWillLearn = listOf(
                "Accurate identification and side determination of all bovine appendicular bones",
                "Clinical landmarks for cornual, mental, and epidural nerve blocks in cattle",
                "Distinction between Bos indicus (ox) and Equus caballus (horse) skeletal features",
                "Articulations, ligaments, and biomechanics of the stifle and hock joints"
            ),
            chapters = listOf(
                Chapter(
                    id = "van-ch-1",
                    title = "Chapter 1: Thoracic Limb Bones & Joints",
                    lessons = listOf(
                        VideoLesson(
                            id = "van-les-101",
                            title = "1.1 Bovine Scapula & Humerus: Features, Tubercles & Palpation",
                            durationFormatted = "16:20",
                            videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
                            thumbnail = "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=500",
                            description = "Detailed examination of the scapular spine, acromion process, supraspinatus/infraspinatus fossae, and the bicipital groove of the bovine humerus.",
                            isFreePreview = true,
                            keyTopics = listOf("Tuber scapulae", "Acromion process absence in horse vs present in ox", "Musculospiral groove", "Radial nerve course"),
                            notes = PDFNote(
                                id = "note-van-101",
                                title = "Bovine Scapula & Humerus Clinical Guide",
                                pages = 6,
                                fileSize = "2.4 MB",
                                highYieldBullets = listOf(
                                    "In Ox: Scapular spine ratio of supraspinous to infraspinous fossa is 1:3 (unlike horse where it is 1:2).",
                                    "Acromion process is present in Ox and Dog, but ABSENT in Horse and Pig.",
                                    "Musculospiral groove of humerus accommodates the Radial Nerve. Humeral fractures can cause dropped elbow."
                                ),
                                clinicalPearls = listOf(
                                    "Lateral tuberosity of the humerus is palpated as the point of the shoulder (crucial for shoulder arthrocentesis)."
                                )
                            ),
                            quiz = listOf(
                                QuizQuestion(
                                    id = "q-van-101-1",
                                    question = "Which domestic animal characteristically lacks an acromion process on its scapula?",
                                    options = listOf("Ox (Bos indicus)", "Horse (Equus caballus)", "Dog (Canis familiaris)", "Goat (Capra hircus)"),
                                    correctIndex = 1,
                                    explanation = "The acromion process is completely absent in the equine (horse) scapula. In ruminants and carnivores, it is distinct.",
                                    referenceBook = "Sisson and Grossman's Anatomy of Domestic Animals"
                                )
                            )
                        ),
                        VideoLesson(
                            id = "van-les-102",
                            title = "1.2 Radius, Ulna & Carpal Joint of Ruminants",
                            durationFormatted = "18:15",
                            videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
                            thumbnail = "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=500",
                            description = "Comparison of fused radio-ulnar synostosis in cattle with two interosseous spaces versus equine mobility.",
                            isFreePreview = true,
                            keyTopics = listOf("Radio-ulnar synostosis", "Olecranon process", "Carpal canal boundaries")
                        )
                    )
                ),
                Chapter(
                    id = "van-ch-2",
                    title = "Chapter 2: Pelvis & Maternal Pelvimetry",
                    lessons = listOf(
                        VideoLesson(
                            id = "van-les-103",
                            title = "2.1 Bovine Os Coxae & Conjugata Vera for Dystocia",
                            durationFormatted = "18:30",
                            videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
                            thumbnail = "https://images.unsplash.com/photo-1516715094483-75da7dee9758?w=500",
                            description = "Tuber coxae (hook bone), tuber ischii (pin bone), pelvic inlet, and relevance to maternal dystocia in Indian cattle.",
                            isFreePreview = true,
                            keyTopics = listOf("Tuber coxae (hook bone)", "Tuber ischii (pin bone)", "Conjugata vera diameter")
                        )
                    )
                )
            )
        ),
        Course(
            id = "course-vsr-01",
            title = "Veterinary General Surgery & Ruminant Laparotomy",
            subtitle = "From Sterile Asepsis and Local Anaesthesia to Flank Rumenotomy in Indian Bovines",
            subjectCode = "VSR-411",
            subjectName = "Veterinary Surgery",
            year = "4th Year",
            instructorName = "Dr. Anand Kumar, MVSc, Ph.D.",
            instructorTitle = "Associate Professor, Indian Veterinary Research Institute (IVRI), Bareilly",
            instructorAvatar = "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200",
            rating = 4.95f,
            reviewCount = 512,
            studentsEnrolled = 3180,
            thumbnail = "https://images.unsplash.com/photo-1551076805-e1869033e561?w=800",
            isPremium = true,
            priceINR = 599,
            description = "Comprehensive practical surgery course designed for BVSc clinical years and field practitioners. Learn how to perform inverted L-block, paravertebral nerve block, and left flank rumenotomy.",
            whatYouWillLearn = listOf(
                "Farquharson proximal vs Magda distal paravertebral nerve block (T13, L1, L2)",
                "Step-by-step Left Flank Rumenotomy: muscle layers, rumen exteriorization, and closure",
                "Suture materials selection: Chromic Catgut vs Polyglactin 910 (Vicryl) vs Polyamide",
                "Post-operative care and antibiotic coverage in large ruminants"
            ),
            chapters = listOf(
                Chapter(
                    id = "vsr-ch-1",
                    title = "Chapter 1: Local Anaesthesia & Field Surgical Blocks",
                    lessons = listOf(
                        VideoLesson(
                            id = "vsr-les-201",
                            title = "1.1 Paravertebral Nerve Block: Proximal vs Distal",
                            durationFormatted = "17:40",
                            videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
                            thumbnail = "https://images.unsplash.com/photo-1583912267670-6575ad362e49?w=500",
                            description = "Master the anatomical landmarks to desensitize T13, L1, and L2 spinal nerves for pain-free flank laparotomy in cattle.",
                            isFreePreview = true,
                            keyTopics = listOf("T13, L1, L2 nerves", "Farquharson proximal block", "Magda distal block", "Scoliosis sign"),
                            notes = PDFNote(
                                id = "note-vsr-201",
                                title = "Paravertebral Anaesthesia in Cattle Protocol Sheet",
                                pages = 6,
                                fileSize = "2.5 MB",
                                highYieldBullets = listOf(
                                    "Nerves blocked: Ventral and dorsal branches of T13, L1, and L2 spinal nerves.",
                                    "Proximal block: Needle placed cranial to transverse processes of L1, L2, L3.",
                                    "Signs of success: Flank skin warmth (vasodilation), analgesia, and scoliosis concave to injected side."
                                ),
                                clinicalPearls = listOf(
                                    "Lateral scoliosis towards the blocked side is the single most reliable sign of a successful proximal block."
                                )
                            ),
                            quiz = listOf(
                                QuizQuestion(
                                    id = "q-vsr-201-1",
                                    question = "Which spinal nerves must be desensitized to achieve complete anaesthesia of the bovine paralumbar fossa?",
                                    options = listOf("T12, T13, L1", "T13, L1, L2", "L1, L2, L3", "L2, L3, L4"),
                                    correctIndex = 1,
                                    explanation = "The bovine paralumbar fossa receives sensory and motor innervation from T13, L1, and L2 spinal nerves.",
                                    referenceBook = "Hall & Clarke Veterinary Anaesthesia"
                                )
                            )
                        ),
                        VideoLesson(
                            id = "vsr-les-202",
                            title = "1.2 Caudal Epidural Anaesthesia in Cattle",
                            durationFormatted = "15:10",
                            videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
                            thumbnail = "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=500",
                            description = "Technique for caudal epidural at Co1-Co2 space for dystocia, rectal prolapse, and episiotomy in standing cows.",
                            isFreePreview = false,
                            keyTopics = listOf("First intercoccygeal space (Co1-Co2)", "Hanging drop technique", "Lignocaine 2% dosage")
                        )
                    )
                )
            )
        ),
        Course(
            id = "course-vpp-01",
            title = "Veterinary Clinical Pathology & Blood Smear Diagnostics",
            subtitle = "Microscopic Identification of Haemoprotozoan Parasites and Toxic Changes in Blood Films",
            subjectCode = "VPP-211",
            subjectName = "Veterinary Pathology",
            year = "2nd Year",
            instructorName = "Dr. Priya Varma, MVSc",
            instructorTitle = "Associate Professor, GADVASU Ludhiana",
            instructorAvatar = "https://images.unsplash.com/photo-1594824813583-43187a2a013d?w=200",
            rating = 4.88f,
            reviewCount = 290,
            studentsEnrolled = 1890,
            thumbnail = "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800",
            isPremium = false,
            priceINR = 0,
            description = "Master practical veterinary hematology: Romanowsky and Giemsa staining, differential leukocyte counts, Babesia bigemina, Theileria annulata, and Anaplasma marginale diagnosis.",
            whatYouWillLearn = listOf(
                "Peripheral blood smear preparation, feathered edge exam, and Giemsa staining",
                "Distinguishing Babesia bigemina (acute angle) vs Babesia bovis",
                "Koch blue bodies in lymph node needle aspirates in Theileriosis",
                "Anaplasma marginale peripheral inclusions in erythrocytes"
            ),
            chapters = listOf(
                Chapter(
                    id = "vpp-ch-1",
                    title = "Chapter 1: Tick-Borne Haemoparasites",
                    lessons = listOf(
                        VideoLesson(
                            id = "vpp-les-301",
                            title = "1.1 Babesiosis vs Anaplasmosis Blood Film Diagnosis",
                            durationFormatted = "15:20",
                            videoUrl = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4",
                            thumbnail = "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500",
                            description = "Microscopic identification under 1000x oil immersion. Distinguishing haemoglobinuria from haematuria in field dairy cases.",
                            isFreePreview = true,
                            keyTopics = listOf("Babesia bigemina acute angle piriforms", "Anaplasma marginale", "Berenil therapy")
                        )
                    )
                )
            )
        )
    )
}
