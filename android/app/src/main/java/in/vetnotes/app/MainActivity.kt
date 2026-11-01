@file:OptIn(androidx.compose.material3.ExperimentalMaterial3Api::class)

package `in`.vetnotes.app

import android.os.Bundle
import android.view.ViewGroup
import android.widget.FrameLayout
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackParameters
import androidx.media3.common.util.UnstableApi
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.ui.PlayerView
import coil.compose.AsyncImage

val BluePrimary = Color(0xFF1D4ED8)
val BlueSecondary = Color(0xFF2563EB)
val BlueSurface = Color(0xFFEFF6FF)
val BackgroundWhite = Color(0xFFFFFFFF)
val TextDark = Color(0xFF0F172A)
val TextMuted = Color(0xFF64748B)

private val LightColorScheme = lightColorScheme(
    primary = BluePrimary,
    secondary = BlueSecondary,
    background = BackgroundWhite,
    surface = BackgroundWhite,
    onPrimary = Color.White,
    onBackground = TextDark,
    onSurface = TextDark
)

@Composable
fun VetNotesTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = LightColorScheme,
        content = content
    )
}

enum class NavTab(val label: String) {
    HOME("Home"),
    COURSES("Courses"),
    LEARNING("My Learning"),
    QUIZZES("Quizzes"),
    PROFILE("Profile")
}

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            VetNotesTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    VetNotesApp()
                }
            }
        }
    }
}

@Composable
fun VetNotesApp() {
    var currentTab by remember { mutableStateOf(NavTab.HOME) }
    var selectedCourse by remember { mutableStateOf<Course?>(null) }
    var selectedLesson by remember { mutableStateOf<VideoLesson?>(null) }

    var studentCollege by remember { mutableStateOf("TANUVAS Chennai") }
    var studentYear by remember { mutableStateOf("3rd Year BVSc & AH") }
    var isProMember by remember { mutableStateOf(false) }

    var completedLessons by remember { mutableStateOf(setOf("van-les-101")) }
    var enrolledCourseIds by remember { mutableStateOf(setOf("course-van-01", "course-vpp-01")) }

    var activeQuizQuestion by remember { mutableStateOf<QuizQuestion?>(null) }
    var activePDFNote by remember { mutableStateOf<PDFNote?>(null) }

    // Intercept hardware/gesture back press
    BackHandler(enabled = selectedLesson != null || selectedCourse != null) {
        if (selectedLesson != null) {
            selectedLesson = null
        } else if (selectedCourse != null) {
            selectedCourse = null
        }
    }

    Scaffold(
        topBar = {
            if (selectedLesson == null) {
                TopAppBar(
                    title = {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                modifier = Modifier
                                    .size(36.dp)
                                    .clip(RoundedCornerShape(10.dp))
                                    .background(BluePrimary),
                                contentAlignment = Alignment.Center
                            ) {
                                Text("VN", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 15.sp)
                            }
                            Spacer(modifier = Modifier.width(10.dp))
                            Column {
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Text("VetNotes", fontWeight = FontWeight.Bold, fontSize = 18.sp, color = TextDark)
                                    Spacer(modifier = Modifier.width(6.dp))
                                    Surface(
                                        color = BlueSurface,
                                        shape = RoundedCornerShape(4.dp)
                                    ) {
                                        Text(
                                            "BVSc",
                                            modifier = Modifier.padding(horizontal = 5.dp, vertical = 2.dp),
                                            color = BluePrimary,
                                            fontWeight = FontWeight.Bold,
                                            fontSize = 10.sp
                                        )
                                    }
                                }
                                Text("Veterinary Council of India (VCI)", fontSize = 11.sp, color = TextMuted)
                            }
                        }
                    },
                    colors = TopAppBarDefaults.topAppBarColors(
                        containerColor = BackgroundWhite
                    ),
                    actions = {
                        if (isProMember) {
                            Surface(
                                color = Color(0xFFFEF3C7),
                                shape = RoundedCornerShape(12.dp)
                            ) {
                                Text(
                                    "PRO",
                                    color = Color(0xFFD97706),
                                    fontWeight = FontWeight.ExtraBold,
                                    fontSize = 11.sp,
                                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                                )
                            }
                            Spacer(modifier = Modifier.width(8.dp))
                        }
                        IconButton(onClick = { currentTab = NavTab.COURSES }) {
                            Icon(Icons.Default.Search, contentDescription = "Search", tint = TextDark)
                        }
                    }
                )
            }
        },
        bottomBar = {
            if (selectedLesson == null) {
                NavigationBar(
                    containerColor = BackgroundWhite,
                    tonalElevation = 8.dp
                ) {
                    val tabs = listOf(
                        NavTab.HOME to Icons.Default.Home,
                        NavTab.COURSES to Icons.Default.Book,
                        NavTab.LEARNING to Icons.Default.School,
                        NavTab.QUIZZES to Icons.Default.AssignmentTurnedIn,
                        NavTab.PROFILE to Icons.Default.Person
                    )
                    tabs.forEach { (tab, icon) ->
                        NavigationBarItem(
                            selected = currentTab == tab && selectedCourse == null,
                            onClick = {
                                currentTab = tab
                                selectedCourse = null
                                selectedLesson = null
                            },
                            icon = { Icon(icon, contentDescription = tab.label) },
                            label = { Text(tab.label, fontSize = 11.sp, fontWeight = FontWeight.Medium) },
                            colors = NavigationBarItemDefaults.colors(
                                selectedIconColor = BluePrimary,
                                selectedTextColor = BluePrimary,
                                indicatorColor = BlueSurface,
                                unselectedIconColor = TextMuted,
                                unselectedTextColor = TextMuted
                            )
                        )
                    }
                }
            }
        }
    ) { paddingValues ->
        Box(
            modifier = Modifier
                .fillMaxSize()
                .padding(paddingValues)
                .background(Color(0xFFF8FAFC))
        ) {
            when {
                selectedLesson != null && selectedCourse != null -> {
                    VideoPlayerView(
                        lesson = selectedLesson!!,
                        course = selectedCourse!!,
                        isCompleted = completedLessons.contains(selectedLesson!!.id),
                        onToggleComplete = {
                            completedLessons = if (completedLessons.contains(selectedLesson!!.id)) {
                                completedLessons - selectedLesson!!.id
                            } else {
                                completedLessons + selectedLesson!!.id
                            }
                        },
                        onOpenNotes = { activePDFNote = selectedLesson!!.notes },
                        onOpenQuiz = { activeQuizQuestion = selectedLesson!!.quiz?.firstOrNull() },
                        onBack = { selectedLesson = null }
                    )
                }
                selectedCourse != null -> {
                    CourseDetailView(
                        course = selectedCourse!!,
                        isEnrolled = enrolledCourseIds.contains(selectedCourse!!.id) || isProMember,
                        completedLessons = completedLessons,
                        onEnroll = {
                            enrolledCourseIds = enrolledCourseIds + selectedCourse!!.id
                            val firstLesson = selectedCourse!!.chapters.firstOrNull()?.lessons?.firstOrNull()
                            if (firstLesson != null) selectedLesson = firstLesson
                        },
                        onSelectLesson = { lesson -> selectedLesson = lesson },
                        onBack = { selectedCourse = null }
                    )
                }
                else -> {
                    when (currentTab) {
                        NavTab.HOME -> HomeView(
                            college = studentCollege,
                            year = studentYear,
                            courses = VetNotesRepository.sampleCourses,
                            subjects = VetNotesRepository.subjects,
                            completedLessons = completedLessons,
                            onSelectCourse = { course -> selectedCourse = course },
                            onSelectLesson = { course, lesson ->
                                selectedCourse = course
                                selectedLesson = lesson
                            },
                            onExploreAll = { currentTab = NavTab.COURSES }
                        )
                        NavTab.COURSES -> CoursesCatalogView(
                            courses = VetNotesRepository.sampleCourses,
                            enrolledIds = enrolledCourseIds,
                            onSelectCourse = { course -> selectedCourse = course }
                        )
                        NavTab.LEARNING -> MyLearningView(
                            courses = VetNotesRepository.sampleCourses.filter { enrolledCourseIds.contains(it.id) || isProMember },
                            completedLessons = completedLessons,
                            onSelectCourse = { course -> selectedCourse = course },
                            onExploreCourses = { currentTab = NavTab.COURSES }
                        )
                        NavTab.QUIZZES -> QuizzesView(
                            courses = VetNotesRepository.sampleCourses,
                            onStartQuiz = { q -> activeQuizQuestion = q }
                        )
                        NavTab.PROFILE -> ProfileView(
                            college = studentCollege,
                            year = studentYear,
                            isPro = isProMember,
                            onUpdateCollege = { studentCollege = it },
                            onUpdateYear = { studentYear = it },
                            onTogglePro = { isProMember = !isProMember }
                        )
                    }
                }
            }

            // Interactive Quiz Dialog
            if (activeQuizQuestion != null) {
                QuizDialog(
                    question = activeQuizQuestion!!,
                    onDismiss = { activeQuizQuestion = null }
                )
            }

            // PDF Notes Viewer Dialog
            if (activePDFNote != null) {
                PDFNoteDialog(
                    note = activePDFNote!!,
                    onDismiss = { activePDFNote = null }
                )
            }
        }
    }
}

// ---------------------------------------------------------
// 1. HOME SCREEN
// ---------------------------------------------------------
@Composable
fun HomeView(
    college: String,
    year: String,
    courses: List<Course>,
    subjects: List<Subject>,
    completedLessons: Set<String>,
    onSelectCourse: (Course) -> Unit,
    onSelectLesson: (Course, VideoLesson) -> Unit,
    onExploreAll: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(bottom = 24.dp)
    ) {
        // Welcome Header Banner
        item {
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = BluePrimary)
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            "VCI MSVE 2016 CURRICULUM",
                            color = Color(0xFF93C5FD),
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold
                        )
                        Surface(
                            color = Color.White.copy(alpha = 0.2f),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Text(
                                year,
                                color = Color.White,
                                fontSize = 10.sp,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(6.dp))
                    Text(
                        "Hello, Future Vet Doctor! 🐾",
                        color = Color.White,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.ExtraBold
                    )
                    Text(
                        "$college • Master bovine anatomy, surgery, & pharmacology with clinical video lessons.",
                        color = Color(0xFFDBEAFE),
                        fontSize = 12.sp,
                        lineHeight = 16.sp
                    )

                    Spacer(modifier = Modifier.height(14.dp))
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(12.dp))
                            .background(Color.White.copy(alpha = 0.15f))
                            .padding(vertical = 10.dp, horizontal = 14.dp),
                        horizontalArrangement = Arrangement.SpaceAround
                    ) {
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            Text("10", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                            Text("VCI Subjects", color = Color(0xFFBFDBFE), fontSize = 10.sp)
                        }
                        Box(modifier = Modifier.width(1.dp).height(24.dp).background(Color.White.copy(alpha = 0.3f)))
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            Text("100%", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                            Text("Video Lectures", color = Color(0xFFBFDBFE), fontSize = 10.sp)
                        }
                        Box(modifier = Modifier.width(1.dp).height(24.dp).background(Color.White.copy(alpha = 0.3f)))
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            Text("Free/Pro", color = Color(0xFFFDE68A), fontWeight = FontWeight.Bold, fontSize = 16.sp)
                            Text("PDF Notes", color = Color(0xFFBFDBFE), fontSize = 10.sp)
                        }
                    }
                }
            }
        }

        // Recently Watched Section
        item {
            val firstCourse = courses.firstOrNull()
            val firstLesson = firstCourse?.chapters?.firstOrNull()?.lessons?.firstOrNull()
            if (firstCourse != null && firstLesson != null) {
                Column(modifier = Modifier.padding(horizontal = 16.dp)) {
                    Text("Recently Watched", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = TextDark)
                    Spacer(modifier = Modifier.height(8.dp))
                    Card(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable { onSelectLesson(firstCourse, firstLesson) },
                        shape = RoundedCornerShape(16.dp),
                        colors = CardDefaults.cardColors(containerColor = Color.White),
                        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
                    ) {
                        Row(
                            modifier = Modifier.padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(70.dp, 50.dp)
                                    .clip(RoundedCornerShape(8.dp))
                                    .background(Color.DarkGray)
                            ) {
                                AsyncImage(
                                    model = firstLesson.thumbnail,
                                    contentDescription = firstLesson.title,
                                    modifier = Modifier.fillMaxSize(),
                                    contentScale = ContentScale.Crop
                                )
                                Box(
                                    modifier = Modifier.fillMaxSize(),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Icon(
                                        Icons.Default.PlayCircle,
                                        contentDescription = "Play",
                                        tint = Color.White,
                                        modifier = Modifier.size(28.dp)
                                    )
                                }
                            }
                            Spacer(modifier = Modifier.width(12.dp))
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    firstCourse.subjectCode,
                                    fontSize = 10.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = BluePrimary
                                )
                                Text(
                                    firstLesson.title,
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.SemiBold,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    color = TextDark
                                )
                                Spacer(modifier = Modifier.height(4.dp))
                                LinearProgressIndicator(
                                    progress = { 0.45f },
                                    modifier = Modifier.fillMaxWidth().height(4.dp).clip(RoundedCornerShape(2.dp)),
                                    color = BluePrimary,
                                    trackColor = Color(0xFFE2E8F0)
                                )
                            }
                        }
                    }
                }
            }
        }

        // BVSc Subjects
        item {
            Spacer(modifier = Modifier.height(20.dp))
            Column(modifier = Modifier.padding(horizontal = 16.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("BVSc Subjects", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = TextDark)
                    TextButton(onClick = onExploreAll) {
                        Text("View All", fontSize = 12.sp, color = BluePrimary, fontWeight = FontWeight.SemiBold)
                    }
                }
                LazyRow(
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    items(subjects) { subject ->
                        Card(
                            modifier = Modifier
                                .width(130.dp)
                                .clickable { onExploreAll() },
                            shape = RoundedCornerShape(14.dp),
                            colors = CardDefaults.cardColors(containerColor = Color.White),
                            elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
                        ) {
                            Column(modifier = Modifier.padding(12.dp)) {
                                Box(
                                    modifier = Modifier
                                        .size(34.dp)
                                        .clip(RoundedCornerShape(8.dp))
                                        .background(BlueSurface),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Text(subject.code, color = BluePrimary, fontWeight = FontWeight.Bold, fontSize = 11.sp)
                                }
                                Spacer(modifier = Modifier.height(8.dp))
                                Text(
                                    subject.name,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 12.sp,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    color = TextDark
                                )
                                Text(subject.year, fontSize = 10.sp, color = TextMuted)
                            }
                        }
                    }
                }
            }
        }

        // Featured Courses
        item {
            Spacer(modifier = Modifier.height(20.dp))
            Column(modifier = Modifier.padding(horizontal = 16.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Featured Courses", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = TextDark)
                    TextButton(onClick = onExploreAll) {
                        Text("Explore", fontSize = 12.sp, color = BluePrimary, fontWeight = FontWeight.SemiBold)
                    }
                }
                courses.forEach { course ->
                    CourseCard(
                        course = course,
                        onClick = { onSelectCourse(course) }
                    )
                    Spacer(modifier = Modifier.height(12.dp))
                }
            }
        }
    }
}

// ---------------------------------------------------------
// COURSE CARD COMPONENT
// ---------------------------------------------------------
@Composable
fun CourseCard(course: Course, onClick: () -> Unit) {
    Card(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        elevation = CardDefaults.cardElevation(defaultElevation = 2.dp)
    ) {
        Column {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(150.dp)
                    .background(Color.DarkGray)
            ) {
                AsyncImage(
                    model = course.thumbnail,
                    contentDescription = course.title,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = ContentScale.Crop
                )
                Surface(
                    modifier = Modifier.padding(8.dp),
                    shape = RoundedCornerShape(6.dp),
                    color = if (course.isPremium) Color(0xFFF59E0B) else Color(0xFF10B981)
                ) {
                    Text(
                        if (course.isPremium) "PRO • ₹${course.priceINR}" else "FREE",
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp),
                        color = Color.White,
                        fontSize = 10.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            }
            Column(modifier = Modifier.padding(14.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(course.subjectCode, fontWeight = FontWeight.Bold, color = BluePrimary, fontSize = 11.sp)
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("•", color = TextMuted)
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(course.year, fontSize = 11.sp, color = TextMuted)
                    Spacer(modifier = Modifier.weight(1f))
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Default.Star, contentDescription = "Rating", tint = Color(0xFFF59E0B), modifier = Modifier.size(14.dp))
                        Spacer(modifier = Modifier.width(2.dp))
                        Text("${course.rating}", fontSize = 11.sp, fontWeight = FontWeight.Bold, color = TextDark)
                    }
                }
                Spacer(modifier = Modifier.height(4.dp))
                Text(course.title, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = TextDark)
                Spacer(modifier = Modifier.height(2.dp))
                Text(course.subtitle, fontSize = 11.sp, color = TextMuted, maxLines = 2, overflow = TextOverflow.Ellipsis)
                Spacer(modifier = Modifier.height(10.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        modifier = Modifier
                            .size(24.dp)
                            .clip(CircleShape)
                            .background(Color(0xFFE2E8F0))
                    ) {
                        AsyncImage(
                            model = course.instructorAvatar,
                            contentDescription = course.instructorName,
                            modifier = Modifier.fillMaxSize(),
                            contentScale = ContentScale.Crop
                        )
                    }
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(course.instructorName, fontSize = 11.sp, fontWeight = FontWeight.Medium, color = TextDark)
                    Spacer(modifier = Modifier.weight(1f))
                    Text("Details →", color = BluePrimary, fontSize = 12.sp, fontWeight = FontWeight.Bold)
                }
            }
        }
    }
}

// ---------------------------------------------------------
// 2. COURSES CATALOG SCREEN
// ---------------------------------------------------------
@Composable
fun CoursesCatalogView(
    courses: List<Course>,
    enrolledIds: Set<String>,
    onSelectCourse: (Course) -> Unit
) {
    var searchQuery by remember { mutableStateOf("") }
    var selectedYear by remember { mutableStateOf("All") }

    val filtered = courses.filter { course ->
        (selectedYear == "All" || course.year == selectedYear) &&
        (searchQuery.isEmpty() || course.title.contains(searchQuery, ignoreCase = true) || course.subjectName.contains(searchQuery, ignoreCase = true))
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp)
    ) {
        item {
            Text("BVSc Course Catalog", fontWeight = FontWeight.Bold, fontSize = 20.sp, color = TextDark)
            Text("Veterinary Council of India accredited lectures", fontSize = 12.sp, color = TextMuted)
            Spacer(modifier = Modifier.height(12.dp))

            OutlinedTextField(
                value = searchQuery,
                onValueChange = { searchQuery = it },
                modifier = Modifier.fillMaxWidth(),
                placeholder = { Text("Search anatomy, surgery, pathology...", fontSize = 13.sp) },
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
                singleLine = true,
                shape = RoundedCornerShape(12.dp)
            )

            Spacer(modifier = Modifier.height(12.dp))
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                val years = listOf("All", "1st Year", "2nd Year", "4th Year", "5th & Internship")
                items(years) { yr ->
                    FilterChip(
                        selected = selectedYear == yr,
                        onClick = { selectedYear = yr },
                        label = { Text(yr, fontSize = 11.sp) }
                    )
                }
            }
            Spacer(modifier = Modifier.height(16.dp))
        }

        items(filtered) { course ->
            CourseCard(course = course, onClick = { onSelectCourse(course) })
            Spacer(modifier = Modifier.height(12.dp))
        }
    }
}

// ---------------------------------------------------------
// 3. COURSE DETAIL SCREEN
// ---------------------------------------------------------
@Composable
fun CourseDetailView(
    course: Course,
    isEnrolled: Boolean,
    completedLessons: Set<String>,
    onEnroll: () -> Unit,
    onSelectLesson: (VideoLesson) -> Unit,
    onBack: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(bottom = 24.dp)
    ) {
        item {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(200.dp)
                    .background(Color.Black)
            ) {
                AsyncImage(
                    model = course.thumbnail,
                    contentDescription = course.title,
                    modifier = Modifier.fillMaxSize(),
                    contentScale = ContentScale.Crop
                )
                IconButton(
                    onClick = onBack,
                    modifier = Modifier.padding(8.dp).align(Alignment.TopStart)
                ) {
                    Icon(Icons.Default.ArrowBack, contentDescription = "Back", tint = Color.White)
                }
                Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                    val firstLesson = course.chapters.firstOrNull()?.lessons?.firstOrNull()
                    IconButton(
                        onClick = { if (firstLesson != null) onSelectLesson(firstLesson) },
                        modifier = Modifier
                            .size(56.dp)
                            .clip(CircleShape)
                            .background(BluePrimary)
                    ) {
                        Icon(Icons.Default.PlayArrow, contentDescription = "Play", tint = Color.White, modifier = Modifier.size(32.dp))
                    }
                }
            }
        }

        item {
            Column(modifier = Modifier.padding(16.dp)) {
                Text(course.subjectCode, fontWeight = FontWeight.Bold, color = BluePrimary, fontSize = 12.sp)
                Spacer(modifier = Modifier.height(4.dp))
                Text(course.title, fontWeight = FontWeight.ExtraBold, fontSize = 20.sp, color = TextDark)
                Spacer(modifier = Modifier.height(4.dp))
                Text(course.subtitle, fontSize = 13.sp, color = TextMuted)

                Spacer(modifier = Modifier.height(14.dp))
                // Instructor Bio Card
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White)
                ) {
                    Row(modifier = Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(44.dp)
                                .clip(CircleShape)
                                .background(Color(0xFFE2E8F0))
                        ) {
                            AsyncImage(
                                model = course.instructorAvatar,
                                contentDescription = course.instructorName,
                                modifier = Modifier.fillMaxSize(),
                                contentScale = ContentScale.Crop
                            )
                        }
                        Spacer(modifier = Modifier.width(10.dp))
                        Column {
                            Text(course.instructorName, fontWeight = FontWeight.Bold, fontSize = 13.sp, color = TextDark)
                            Text(course.instructorTitle, fontSize = 11.sp, color = TextMuted)
                        }
                    }
                }

                Spacer(modifier = Modifier.height(16.dp))
                // Action Button (Enroll / Continue)
                Button(
                    onClick = onEnroll,
                    modifier = Modifier.fillMaxWidth().height(48.dp),
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = BluePrimary)
                ) {
                    Text(
                        if (isEnrolled) "Continue Watching" else if (course.isPremium) "Unlock Course (₹${course.priceINR})" else "Enroll Free & Watch",
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp
                    )
                }

                Spacer(modifier = Modifier.height(20.dp))
                Text("Course Syllabus", fontWeight = FontWeight.Bold, fontSize = 16.sp, color = TextDark)
                Spacer(modifier = Modifier.height(8.dp))
            }
        }

        // Chapters & Lessons Accordion
        course.chapters.forEach { chapter ->
            item {
                Column(modifier = Modifier.padding(horizontal = 16.dp)) {
                    Text(chapter.title, fontWeight = FontWeight.Bold, fontSize = 14.sp, color = BluePrimary)
                    Spacer(modifier = Modifier.height(6.dp))
                    chapter.lessons.forEach { lesson ->
                        Card(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable { onSelectLesson(lesson) },
                            shape = RoundedCornerShape(10.dp),
                            colors = CardDefaults.cardColors(containerColor = Color.White)
                        ) {
                            Row(
                                modifier = Modifier.padding(12.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                val isDone = completedLessons.contains(lesson.id)
                                Icon(
                                    if (isDone) Icons.Default.CheckCircle else Icons.Default.PlayCircle,
                                    contentDescription = null,
                                    tint = if (isDone) Color(0xFF10B981) else BluePrimary,
                                    modifier = Modifier.size(24.dp)
                                )
                                Spacer(modifier = Modifier.width(10.dp))
                                Column(modifier = Modifier.weight(1f)) {
                                    Text(lesson.title, fontWeight = FontWeight.SemiBold, fontSize = 12.sp, color = TextDark)
                                    Text(lesson.durationFormatted, fontSize = 10.sp, color = TextMuted)
                                }
                                if (lesson.notes != null) {
                                    Surface(color = BlueSurface, shape = RoundedCornerShape(4.dp)) {
                                        Text("PDF", modifier = Modifier.padding(4.dp, 2.dp), color = BluePrimary, fontSize = 9.sp, fontWeight = FontWeight.Bold)
                                    }
                                }
                            }
                        }
                        Spacer(modifier = Modifier.height(8.dp))
                    }
                    Spacer(modifier = Modifier.height(10.dp))
                }
            }
        }
    }
}

// ---------------------------------------------------------
// 4. VIDEO PLAYER SCREEN (AndroidX Media3 ExoPlayer)
// ---------------------------------------------------------
@androidx.annotation.OptIn(UnstableApi::class)
@Composable
fun VideoPlayerView(
    lesson: VideoLesson,
    course: Course,
    isCompleted: Boolean,
    onToggleComplete: () -> Unit,
    onOpenNotes: () -> Unit,
    onOpenQuiz: () -> Unit,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    var currentSpeed by remember { mutableFloatStateOf(1.0f) }

    val exoPlayer = remember(context, lesson.videoUrl) {
        ExoPlayer.Builder(context).build().apply {
            val mediaItem = MediaItem.fromUri(lesson.videoUrl)
            setMediaItem(mediaItem)
            prepare()
            playWhenReady = true
        }
    }

    DisposableEffect(exoPlayer) {
        onDispose {
            exoPlayer.release()
        }
    }

    Column(modifier = Modifier.fillMaxSize().background(BackgroundWhite)) {
        // ExoPlayer Container
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .aspectRatio(16f / 9f)
                .background(Color.Black)
        ) {
            AndroidView(
                factory = { ctx ->
                    PlayerView(ctx).apply {
                        player = exoPlayer
                        layoutParams = FrameLayout.LayoutParams(
                            ViewGroup.LayoutParams.MATCH_PARENT,
                            ViewGroup.LayoutParams.MATCH_PARENT
                        )
                        useController = true
                    }
                },
                modifier = Modifier.fillMaxSize()
            )

            IconButton(
                onClick = onBack,
                modifier = Modifier.padding(8.dp).align(Alignment.TopStart)
            ) {
                Icon(Icons.Default.ArrowBack, contentDescription = "Back", tint = Color.White)
            }
        }

        // Action Toolbar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Speed controls
            Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                listOf(0.75f, 1.0f, 1.25f, 1.5f, 2.0f).forEach { speed ->
                    FilterChip(
                        selected = currentSpeed == speed,
                        onClick = {
                            currentSpeed = speed
                            exoPlayer.playbackParameters = PlaybackParameters(speed)
                        },
                        label = { Text("${speed}x", fontSize = 10.sp) }
                    )
                }
            }

            // Mark Complete Button
            IconButton(onClick = onToggleComplete) {
                Icon(
                    if (isCompleted) Icons.Default.CheckCircle else Icons.Default.Check,
                    contentDescription = "Complete",
                    tint = if (isCompleted) Color(0xFF10B981) else TextMuted
                )
            }
        }

        Divider(color = Color(0xFFE2E8F0))

        LazyColumn(
            modifier = Modifier.fillMaxWidth().padding(16.dp)
        ) {
            item {
                Text(course.subjectCode, color = BluePrimary, fontWeight = FontWeight.Bold, fontSize = 11.sp)
                Spacer(modifier = Modifier.height(2.dp))
                Text(lesson.title, fontWeight = FontWeight.Bold, fontSize = 16.sp, color = TextDark)
                Spacer(modifier = Modifier.height(6.dp))
                Text(lesson.description, fontSize = 12.sp, color = TextMuted, lineHeight = 18.sp)

                Spacer(modifier = Modifier.height(14.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    if (lesson.notes != null) {
                        Button(
                            onClick = onOpenNotes,
                            colors = ButtonDefaults.buttonColors(containerColor = BluePrimary),
                            shape = RoundedCornerShape(10.dp)
                        ) {
                            Icon(Icons.Default.Description, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("PDF Notes", fontSize = 12.sp)
                        }
                    }
                    if (lesson.quiz != null) {
                        Button(
                            onClick = onOpenQuiz,
                            colors = ButtonDefaults.buttonColors(containerColor = Color(0xFFD97706)),
                            shape = RoundedCornerShape(10.dp)
                        ) {
                            Icon(Icons.Default.AssignmentTurnedIn, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(6.dp))
                            Text("MCQ Quiz", fontSize = 12.sp)
                        }
                    }
                }

                Spacer(modifier = Modifier.height(18.dp))
                Text("Key Examination Topics", fontWeight = FontWeight.Bold, fontSize = 13.sp, color = TextDark)
                Spacer(modifier = Modifier.height(6.dp))
                lesson.keyTopics.forEach { topic ->
                    Text("• $topic", fontSize = 12.sp, color = TextDark, modifier = Modifier.padding(vertical = 2.dp))
                }
            }
        }
    }
}

// ---------------------------------------------------------
// 5. MY LEARNING SCREEN
// ---------------------------------------------------------
@Composable
fun MyLearningView(
    courses: List<Course>,
    completedLessons: Set<String>,
    onSelectCourse: (Course) -> Unit,
    onExploreCourses: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp)
    ) {
        item {
            Text("My Learning Progress", fontWeight = FontWeight.Bold, fontSize = 20.sp, color = TextDark)
            Text("Enrolled BVSc courses and watch history", fontSize = 12.sp, color = TextMuted)
            Spacer(modifier = Modifier.height(16.dp))
        }

        if (courses.isEmpty()) {
            item {
                Card(
                    modifier = Modifier.fillMaxWidth().padding(vertical = 30.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White),
                    shape = RoundedCornerShape(16.dp)
                ) {
                    Column(
                        modifier = Modifier.fillMaxWidth().padding(24.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {
                        Icon(Icons.Default.School, contentDescription = null, modifier = Modifier.size(48.dp), tint = BluePrimary)
                        Spacer(modifier = Modifier.height(8.dp))
                        Text("No courses enrolled yet", fontWeight = FontWeight.Bold, fontSize = 15.sp, color = TextDark)
                        Spacer(modifier = Modifier.height(12.dp))
                        Button(onClick = onExploreCourses, colors = ButtonDefaults.buttonColors(containerColor = BluePrimary)) {
                            Text("Explore Courses")
                        }
                    }
                }
            }
        } else {
            items(courses) { course ->
                val allLessonCount = course.chapters.sumOf { it.lessons.size }
                val doneCount = course.chapters.flatMap { it.lessons }.count { completedLessons.contains(it.id) }
                val percent = if (allLessonCount > 0) (doneCount.toFloat() / allLessonCount) else 0f

                Card(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { onSelectCourse(course) },
                    shape = RoundedCornerShape(14.dp),
                    colors = CardDefaults.cardColors(containerColor = Color.White)
                ) {
                    Row(modifier = Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(64.dp)
                                .clip(RoundedCornerShape(8.dp))
                                .background(Color.DarkGray)
                        ) {
                            AsyncImage(
                                model = course.thumbnail,
                                contentDescription = course.title,
                                modifier = Modifier.fillMaxSize(),
                                contentScale = ContentScale.Crop
                            )
                        }
                        Spacer(modifier = Modifier.width(12.dp))
                        Column(modifier = Modifier.weight(1f)) {
                            Text(course.subjectCode, color = BluePrimary, fontSize = 10.sp, fontWeight = FontWeight.Bold)
                            Text(course.title, fontWeight = FontWeight.Bold, fontSize = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis, color = TextDark)
                            Spacer(modifier = Modifier.height(6.dp))
                            LinearProgressIndicator(
                                progress = { percent },
                                modifier = Modifier.fillMaxWidth().height(6.dp).clip(RoundedCornerShape(3.dp)),
                                color = BluePrimary,
                                trackColor = Color(0xFFE2E8F0)
                            )
                            Spacer(modifier = Modifier.height(4.dp))
                            Text("${(percent * 100).toInt()}% completed", fontSize = 10.sp, color = TextMuted)
                        }
                    }
                }
                Spacer(modifier = Modifier.height(10.dp))
            }
        }
    }
}

// ---------------------------------------------------------
// 6. QUIZZES SCREEN
// ---------------------------------------------------------
@Composable
fun QuizzesView(
    courses: List<Course>,
    onStartQuiz: (QuizQuestion) -> Unit
) {
    val allQuizzes = courses.flatMap { course ->
        course.chapters.flatMap { it.lessons }.mapNotNull { lesson ->
            lesson.quiz?.firstOrNull()?.let { quiz ->
                Triple(course, lesson, quiz)
            }
        }
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp)
    ) {
        item {
            Text("VCI MCQ Quiz Bank", fontWeight = FontWeight.Bold, fontSize = 20.sp, color = TextDark)
            Text("Practice high-yield questions for BVSc finals & ICAR-JRF", fontSize = 12.sp, color = TextMuted)
            Spacer(modifier = Modifier.height(16.dp))
        }

        items(allQuizzes) { (course, lesson, quiz) ->
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onStartQuiz(quiz) },
                shape = RoundedCornerShape(12.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White)
            ) {
                Row(
                    modifier = Modifier.padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(36.dp)
                            .clip(RoundedCornerShape(8.dp))
                            .background(Color(0xFFFEF3C7)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(Icons.Default.HelpOutline, contentDescription = null, tint = Color(0xFFD97706), modifier = Modifier.size(20.dp))
                    }
                    Spacer(modifier = Modifier.width(12.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(course.subjectCode, fontSize = 10.sp, color = BluePrimary, fontWeight = FontWeight.Bold)
                        Text(lesson.title, fontWeight = FontWeight.Bold, fontSize = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis, color = TextDark)
                        Text("1 VCI Clinical MCQ", fontSize = 11.sp, color = TextMuted)
                    }
                    Button(
                        onClick = { onStartQuiz(quiz) },
                        colors = ButtonDefaults.buttonColors(containerColor = BluePrimary),
                        shape = RoundedCornerShape(8.dp),
                        contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                    ) {
                        Text("Start", fontSize = 11.sp, fontWeight = FontWeight.Bold)
                    }
                }
            }
            Spacer(modifier = Modifier.height(10.dp))
        }
    }
}

// ---------------------------------------------------------
// 7. PROFILE SCREEN
// ---------------------------------------------------------
@Composable
fun ProfileView(
    college: String,
    year: String,
    isPro: Boolean,
    onUpdateCollege: (String) -> Unit,
    onUpdateYear: (String) -> Unit,
    onTogglePro: () -> Unit
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(16.dp)
    ) {
        item {
            Text("Student Profile", fontWeight = FontWeight.Bold, fontSize = 20.sp, color = TextDark)
            Text("BVSc & AH Academic Identity", fontSize = 12.sp, color = TextMuted)
            Spacer(modifier = Modifier.height(16.dp))

            // Student Virtual ID Card
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(containerColor = BluePrimary)
            ) {
                Column(modifier = Modifier.padding(18.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("VETNOTES STUDENT CARD", color = Color(0xFF93C5FD), fontSize = 11.sp, fontWeight = FontWeight.Bold)
                        Surface(
                            color = if (isPro) Color(0xFFF59E0B) else Color.White.copy(alpha = 0.2f),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Text(
                                if (isPro) "PRO PASS" else "STANDARD",
                                color = Color.White,
                                fontSize = 10.sp,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                            )
                        }
                    }

                    Spacer(modifier = Modifier.height(12.dp))
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            modifier = Modifier
                                .size(50.dp)
                                .clip(CircleShape)
                                .background(Color.White.copy(alpha = 0.25f)),
                            contentAlignment = Alignment.Center
                        ) {
                            Text("A", color = Color.White, fontSize = 22.sp, fontWeight = FontWeight.Bold)
                        }
                        Spacer(modifier = Modifier.width(12.dp))
                        Column {
                            Text("Akash Kumar", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                            Text(college, color = Color(0xFFDBEAFE), fontSize = 12.sp)
                            Text(year, color = Color(0xFFBFDBFE), fontSize = 11.sp)
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(20.dp))
            Text("Academic Settings", fontWeight = FontWeight.Bold, fontSize = 14.sp, color = TextDark)
            Spacer(modifier = Modifier.height(8.dp))

            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(12.dp),
                colors = CardDefaults.cardColors(containerColor = Color.White)
            ) {
                Column(modifier = Modifier.padding(16.dp)) {
                    Text("Select Veterinary University / College", fontSize = 12.sp, fontWeight = FontWeight.SemiBold, color = TextDark)
                    Spacer(modifier = Modifier.height(8.dp))
                    val colleges = listOf(
                        "TANUVAS Chennai",
                        "IVRI Bareilly",
                        "GADVASU Ludhiana",
                        "KVAFSU Bidar",
                        "WBUAFS Kolkata",
                        "RAJUVAS Bikaner",
                        "MAFSU Nagpur"
                    )
                    colleges.forEach { col ->
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clickable { onUpdateCollege(col) }
                                .padding(vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            RadioButton(selected = college == col, onClick = { onUpdateCollege(col) })
                            Spacer(modifier = Modifier.width(8.dp))
                            Text(col, fontSize = 13.sp, color = TextDark)
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(16.dp))
            Button(
                onClick = onTogglePro,
                modifier = Modifier.fillMaxWidth().height(48.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = if (isPro) Color(0xFF10B981) else Color(0xFFF59E0B)
                ),
                shape = RoundedCornerShape(12.dp)
            ) {
                Text(
                    if (isPro) "Active PRO Pass (Tap to Toggle)" else "Upgrade to VetNotes PRO (Simulated)",
                    fontWeight = FontWeight.Bold
                )
            }
        }
    }
}

// ---------------------------------------------------------
// DIALOGS: QUIZ & PDF NOTES
// ---------------------------------------------------------
@Composable
fun QuizDialog(question: QuizQuestion, onDismiss: () -> Unit) {
    var selectedOpt by remember { mutableStateOf<Int?>(null) }
    var isSubmitted by remember { mutableStateOf(false) }

    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("VCI Clinical MCQ", fontWeight = FontWeight.Bold, fontSize = 16.sp) },
        text = {
            Column {
                Text(question.question, fontWeight = FontWeight.Medium, fontSize = 13.sp, color = TextDark)
                Spacer(modifier = Modifier.height(12.dp))
                question.options.forEachIndexed { index, option ->
                    val isCorrect = isSubmitted && index == question.correctIndex
                    val isWrong = isSubmitted && selectedOpt == index && index != question.correctIndex

                    Surface(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 4.dp)
                            .clickable { if (!isSubmitted) selectedOpt = index },
                        shape = RoundedCornerShape(8.dp),
                        color = when {
                            isCorrect -> Color(0xFFD1FAE5)
                            isWrong -> Color(0xFFFEE2E2)
                            selectedOpt == index -> BlueSurface
                            else -> Color(0xFFF1F5F9)
                        }
                    ) {
                        Text(
                            "${('A' + index)}. $option",
                            modifier = Modifier.padding(10.dp),
                            fontSize = 12.sp,
                            color = TextDark
                        )
                    }
                }

                if (isSubmitted) {
                    Spacer(modifier = Modifier.height(10.dp))
                    Text("Explanation:", fontWeight = FontWeight.Bold, fontSize = 12.sp, color = BluePrimary)
                    Text(question.explanation, fontSize = 11.sp, color = TextDark)
                    Spacer(modifier = Modifier.height(4.dp))
                    Text("📖 ${question.referenceBook}", fontSize = 10.sp, color = TextMuted)
                }
            }
        },
        confirmButton = {
            if (!isSubmitted) {
                Button(
                    onClick = { if (selectedOpt != null) isSubmitted = true },
                    enabled = selectedOpt != null
                ) {
                    Text("Submit Answer")
                }
            } else {
                Button(onClick = onDismiss) {
                    Text("Done")
                }
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text("Close")
            }
        }
    )
}

@Composable
fun PDFNoteDialog(note: PDFNote, onDismiss: () -> Unit) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = {
            Column {
                Text(note.title, fontWeight = FontWeight.Bold, fontSize = 16.sp)
                Text("${note.pages} pages • ${note.fileSize}", fontSize = 11.sp, color = TextMuted)
            }
        },
        text = {
            LazyColumn(modifier = Modifier.heightIn(max = 400.dp)) {
                item {
                    Text("High-Yield Revision Points", fontWeight = FontWeight.Bold, fontSize = 13.sp, color = BluePrimary)
                    Spacer(modifier = Modifier.height(6.dp))
                    note.highYieldBullets.forEach { bullet ->
                        Text("• $bullet", fontSize = 12.sp, color = TextDark, modifier = Modifier.padding(vertical = 2.dp))
                    }

                    if (note.clinicalPearls.isNotEmpty()) {
                        Spacer(modifier = Modifier.height(12.dp))
                        Text("⭐ Clinical Field Pearls", fontWeight = FontWeight.Bold, fontSize = 13.sp, color = Color(0xFFD97706))
                        Spacer(modifier = Modifier.height(4.dp))
                        note.clinicalPearls.forEach { pearl ->
                            Text("• $pearl", fontSize = 12.sp, color = TextDark, modifier = Modifier.padding(vertical = 2.dp))
                        }
                    }
                }
            }
        },
        confirmButton = {
            Button(onClick = onDismiss) {
                Text("Close Notes")
            }
        }
    )
}
