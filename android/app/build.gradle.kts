import java.util.Properties

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

fun prop(name: String, default: String): String = (project.findProperty(name) as String?) ?: default
val keystoreFile = rootProject.file("keystore.properties")

android {
    namespace = "br.com.intruso.jogo"
    compileSdk = 36

    defaultConfig {
        applicationId = "br.com.intruso.jogo"
        minSdk = 24
        targetSdk = 36
        versionCode = 2
        versionName = "1.1.0"
        buildConfigField("String", "INTERSTITIAL_ID", "\"${prop("INTERSTITIAL_ID", "ca-app-pub-3940256099942544/1033173712")}\"")
        buildConfigField("String", "REWARDED_ID", "\"${prop("REWARDED_ID", "ca-app-pub-3940256099942544/5224354917")}\"")
        manifestPlaceholders["ADMOB_APP_ID"] = prop("ADMOB_APP_ID", "ca-app-pub-3940256099942544~3347511713")
    }

    buildFeatures { buildConfig = true }

    signingConfigs {
        if (keystoreFile.exists()) {
            create("release") {
                val p = Properties().apply { keystoreFile.inputStream().use { load(it) } }
                storeFile = file(p["storeFile"] as String)
                storePassword = p["storePassword"] as String
                keyAlias = p["keyAlias"] as String
                keyPassword = p["keyPassword"] as String
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            if (keystoreFile.exists()) signingConfig = signingConfigs.getByName("release")
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions { jvmTarget = "17" }
}

dependencies {
    implementation("androidx.core:core-ktx:1.13.1")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.webkit:webkit:1.12.1")                        // telas do jogo de dentro do app (WebViewAssetLoader)
    implementation("com.google.android.gms:play-services-ads:24.4.0")
    implementation("com.google.android.ump:user-messaging-platform:3.2.0")  // consentimento de anúncios (exigido na Europa)
    implementation("com.android.billingclient:billing-ktx:8.3.0")
    implementation("com.google.android.play:review:2.0.2")                 // avaliação na loja sem sair do jogo
}
