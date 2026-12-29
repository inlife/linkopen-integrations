import org.jetbrains.intellij.platform.gradle.IntelliJPlatformType
import org.jetbrains.intellij.platform.gradle.TestFrameworkType
import org.jetbrains.kotlin.gradle.dsl.KotlinVersion

plugins {
    kotlin("jvm") version "2.4.21"
    id("org.jetbrains.intellij.platform") version "2.20.1"
}

group = "app.linkopen"
version = "0.1.0"

// The oldest IDE the plugin runs in, and the newest one it's checked in
val oldestIde = "2024.3.7.1"
val newestIde = "2026.3.2"

repositories {
    mavenCentral()
    intellijPlatform { defaultRepositories() }
}

dependencies {
    intellijPlatform {
        intellijIdeaCommunity(oldestIde)
        testFramework(TestFrameworkType.Platform)
    }
    testImplementation("junit:junit:4.13.2")
}

kotlin {
    jvmToolchain(21)
    compilerOptions {
        // 2024.3 bundles the Kotlin 2.0 standard library
        apiVersion = KotlinVersion.KOTLIN_2_0
        freeCompilerArgs.add("-Xsuppress-version-warnings")
    }
}

intellijPlatform {
    buildSearchableOptions = false
    pluginConfiguration {
        ideaVersion {
            sinceBuild = "243"
            untilBuild = provider { null }
        }
    }
    signing {
        certificateChain = providers.environmentVariable("CERTIFICATE_CHAIN")
        privateKey = providers.environmentVariable("PRIVATE_KEY")
        password = providers.environmentVariable("PRIVATE_KEY_PASSWORD")
    }
    publishing {
        token = providers.environmentVariable("PUBLISH_TOKEN")
    }
    pluginVerification {
        ides {
            create(IntelliJPlatformType.IntellijIdeaCommunity, oldestIde)
            create(IntelliJPlatformType.IntellijIdea, newestIde)
            create(IntelliJPlatformType.WebStorm, newestIde)
        }
    }
}

// The same tests and sandbox in the newest IDE: ./gradlew testNewest, ./gradlew runNewest
intellijPlatformTesting.testIde.register("testNewest") {
    type = IntelliJPlatformType.IntellijIdea
    version = newestIde
    // Without it, tests that need the IDE are skipped and the task still passes
    testFramework(TestFrameworkType.Platform)
}
intellijPlatformTesting.runIde.register("runNewest") {
    type = IntelliJPlatformType.IntellijIdea
    version = newestIde
    // It installs a background service in the home folder and takes over jetbrains:// links
    plugins { disablePlugin("com.intellij.platform.daemon") }
}

tasks.withType<Test> {
    val vectors = layout.projectDirectory.file("../../packages/core/vectors.json").asFile
    inputs.file(vectors)
    systemProperty("linkopen.vectors", vectors.path)
}
