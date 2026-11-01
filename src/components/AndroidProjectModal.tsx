import React, { useState } from 'react';
import { X, Copy, Check, Code, FolderCode, Terminal, FileCode, ExternalLink } from 'lucide-react';

interface AndroidProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ProjectFile {
  name: string;
  path: string;
  language: string;
  content: string;
}

export const ANDROID_FILES: ProjectFile[] = [
  {
    name: 'MainActivity.kt',
    path: 'app/src/main/java/in/vetnotes/app/MainActivity.kt',
    language: 'kotlin',
    content: `package in.vetnotes.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.ui.Modifier
import in.vetnotes.app.ui.navigation.VetNotesNavGraph
import in.vetnotes.app.ui.theme.VetNotesTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            VetNotesTheme {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.background
                ) {
                    VetNotesNavGraph()
                }
            }
        }
    }
}`
  },
  {
    name: 'VideoPlayerScreen.kt',
    path: 'app/src/main/java/in/vetnotes/app/ui/screens/VideoPlayerScreen.kt',
    language: 'kotlin',
    content: `package in.vetnotes.app.ui.screens

import android.view.ViewGroup
import android.widget.FrameLayout
import androidx.annotation.OptIn
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.unit.dp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackParameters
import androidx.media3.common.util.UnstableApi
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.ui.PlayerView
import in.vetnotes.app.data.repository.FirebaseRepository

@OptIn(UnstableApi::class)
@Composable
fun VideoPlayerScreen(
    courseId: String,
    lessonId: String,
    videoUrl: String,
    lessonTitle: String,
    initialPositionMs: Long = 0L,
    onBack: () -> Unit
) {
    val context = LocalContext.current
    val repository = remember { FirebaseRepository() }
    var currentSpeed by remember { mutableFloatStateOf(1.0f) }
    var isPlaying by remember { mutableStateOf(true) }

    // Initialize AndroidX Media3 ExoPlayer
    val exoPlayer = remember(context, videoUrl) {
        ExoPlayer.Builder(context).build().apply {
            val mediaItem = MediaItem.fromUri(videoUrl)
            setMediaItem(mediaItem)
            if (initialPositionMs > 0) {
                seekTo(initialPositionMs)
            }
            prepare()
            playWhenReady = true
        }
    }

    DisposableEffect(exoPlayer) {
        onDispose {
            // Persist resume playback position to Cloud Firestore
            val currentPosSeconds = exoPlayer.currentPosition / 1000
            repository.savePlaybackPosition(courseId, lessonId, currentPosSeconds)
            exoPlayer.release()
        }
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color.Black)
    ) {
        // Media3 ExoPlayer AndroidView
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .aspectRatio(16f / 9f)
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
        }

        // Lesson controls & details
        Surface(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f),
            color = MaterialTheme.colorScheme.surface
        ) {
            Column(modifier = Modifier.padding(16.dp)) {
                Text(
                    text = lessonTitle,
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onSurface
                )
                Spacer(modifier = Modifier.height(12.dp))

                // Playback Speed Selector (0.75x, 1.0x, 1.25x, 1.5x, 2.0x)
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(text = "Speed:", style = MaterialTheme.typography.labelMedium)
                    listOf(0.75f, 1.0f, 1.25f, 1.5f, 2.0f).forEach { speed ->
                        FilterChip(
                            selected = currentSpeed == speed,
                            onClick = {
                                currentSpeed = speed
                                exoPlayer.playbackParameters = PlaybackParameters(speed)
                            },
                            label = { Text(text = "\${speed}x") }
                        )
                    }
                }
            }
        }
    }
}`
  },
  {
    name: 'FirebaseRepository.kt',
    path: 'app/src/main/java/in/vetnotes/app/data/repository/FirebaseRepository.kt',
    language: 'kotlin',
    content: `package in.vetnotes.app.data.repository

import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.SetOptions
import kotlinx.coroutines.tasks.await
import java.util.Date

class FirebaseRepository {
    private val auth = FirebaseAuth.getInstance()
    private val db = FirebaseFirestore.getInstance()

    val currentUserId: String?
        get() = auth.currentUser?.uid

    suspend fun savePlaybackPosition(courseId: String, lessonId: String, seconds: Long) {
        val uid = currentUserId ?: return
        val progressRef = db.collection("users")
            .document(uid)
            .collection("progress")
            .document(courseId)

        val data = mapOf(
            "userId" to uid,
            "courseId" to courseId,
            "lastWatchedLessonId" to lessonId,
            "lastPlaybackPositionSeconds" to seconds,
            "updatedAt" to Date().toString()
        )
        progressRef.set(data, SetOptions.merge()).await()
    }

    suspend fun markLessonCompleted(courseId: String, lessonId: String) {
        val uid = currentUserId ?: return
        val progressRef = db.collection("users")
            .document(uid)
            .collection("progress")
            .document(courseId)

        db.runTransaction { transaction ->
            val snapshot = transaction.get(progressRef)
            val completedList = snapshot.get("completedLessonIds") as? MutableList<String> ?: mutableListOf()
            if (!completedList.contains(lessonId)) {
                completedList.add(lessonId)
                transaction.update(progressRef, "completedLessonIds", completedList)
            }
        }.await()
    }
}`
  },
  {
    name: 'app/build.gradle.kts',
    path: 'app/build.gradle.kts',
    language: 'kotlin',
    content: `plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.google.gms.google.services)
}

android {
    namespace = "in.vetnotes.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "in.vetnotes.app"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildFeatures {
        compose = true
    }

    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.8"
    }
}

dependencies {
    // Jetpack Compose & Material 3
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.ui)
    implementation(libs.androidx.material3)
    implementation(libs.androidx.navigation.compose)

    // AndroidX Media3 ExoPlayer for external video streaming
    implementation("androidx.media3:media3-exoplayer:1.2.1")
    implementation("androidx.media3:media3-ui:1.2.1")
    implementation("androidx.media3:media3-common:1.2.1")

    // Firebase Authentication & Cloud Firestore
    implementation(platform("com.google.firebase:firebase-bom:32.8.0"))
    implementation("com.google.firebase:firebase-auth-ktx")
    implementation("com.google.firebase:firebase-firestore-ktx")

    // Coil for asynchronous image loading
    implementation("io.coil-kt:coil-compose:2.6.0")
}`
  },
  {
    name: 'AndroidManifest.xml',
    path: 'app/src/main/AndroidManifest.xml',
    language: 'xml',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!-- Permissions for External Video Streaming & Cloud Firestore -->
    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.VetNotes">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:configChanges="orientation|screenSize|screenLayout|keyboardHidden"
            android:theme="@style/Theme.VetNotes">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>`
  }
];

export const AndroidProjectModal: React.FC<AndroidProjectModalProps> = ({ isOpen, onClose }) => {
  const [activeFileIndex, setActiveFileIndex] = useState<number>(0);
  const [isCopied, setIsCopied] = useState<boolean>(false);

  if (!isOpen) return null;

  const currentFile = ANDROID_FILES[activeFileIndex];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentFile.content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 animate-fadeIn">
      <div className="bg-slate-900 text-slate-100 w-full max-w-3xl max-h-[85vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col border border-slate-700">
        {/* Header */}
        <div className="bg-slate-800/90 px-4 py-3 border-b border-slate-700 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <FolderCode className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white">Android Jetpack Compose Project</h3>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-900/60 text-blue-300 border border-blue-700/50">
                  Kotlin 1.9 • Media3
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Ready to open in Android Studio Hedgehog / Iguana / Ladybug
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition"
          >
            <X className="w-4 h-4 text-slate-300" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="bg-slate-950/70 px-3 py-2 flex items-center gap-1.5 overflow-x-auto border-b border-slate-800 shrink-0">
          {ANDROID_FILES.map((file, idx) => (
            <button
              key={file.name}
              onClick={() => setActiveFileIndex(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono flex items-center gap-1.5 transition shrink-0 ${
                activeFileIndex === idx
                  ? 'bg-blue-600 text-white font-semibold shadow'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <FileCode className="w-3.5 h-3.5" />
              <span>{file.name}</span>
            </button>
          ))}
        </div>

        {/* File Path & Copy Toolbar */}
        <div className="bg-slate-900/90 px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <span className="font-mono text-[11px] text-slate-300 truncate max-w-md">
            {currentFile.path}
          </span>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-blue-400 rounded-lg text-xs font-medium transition border border-slate-700"
          >
            {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{isCopied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>

        {/* Code Content Area */}
        <div className="flex-1 overflow-auto p-4 bg-slate-950 font-mono text-xs leading-relaxed text-slate-300">
          <pre className="whitespace-pre">{currentFile.content}</pre>
        </div>

        {/* Footer */}
        <div className="bg-slate-900 px-4 py-2.5 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
          <span>Android Package: <strong className="text-white">in.vetnotes.app</strong></span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition"
          >
            Back to Interactive App
          </button>
        </div>
      </div>
    </div>
  );
};
