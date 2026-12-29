package app.linkopen

import com.intellij.codeInsight.hint.HintManager
import com.intellij.openapi.actionSystem.ActionUpdateThread
import com.intellij.openapi.actionSystem.AnActionEvent
import com.intellij.openapi.actionSystem.CommonDataKeys
import com.intellij.openapi.application.ApplicationInfo
import com.intellij.openapi.ide.CopyPasteManager
import com.intellij.openapi.project.DumbAwareAction
import com.intellij.openapi.project.guessProjectDir
import com.intellij.openapi.vfs.VfsUtilCore
import java.awt.datatransfer.StringSelection

/** Copies a LinkOpen link that opens the current line in this project, on any machine that has it. */
class CopyLinkAction : DumbAwareAction() {
    override fun getActionUpdateThread() = ActionUpdateThread.BGT

    override fun update(e: AnActionEvent) {
        e.presentation.isEnabledAndVisible = lineLink(e) != null
    }

    override fun actionPerformed(e: AnActionEvent) {
        val link = lineLink(e) ?: return
        CopyPasteManager.getInstance().setContents(StringSelection(makeLink(link)))
        e.getData(CommonDataKeys.EDITOR)?.let { HintManager.getInstance().showInformationHint(it, "LinkOpen link copied") }
    }
}

/** The jetbrains:// link to the current line, or null where there's none: no editor, or a file outside the project. */
internal fun lineLink(e: AnActionEvent): String? {
    val project = e.project ?: return null
    val editor = e.getData(CommonDataKeys.EDITOR) ?: return null
    val file = e.getData(CommonDataKeys.VIRTUAL_FILE) ?: return null
    val root = project.guessProjectDir() ?: return null
    val path = VfsUtilCore.getRelativePath(file, root) ?: return null
    // A line selected whole leaves the caret on the next one, so go by where the selection starts
    val line = editor.document.getLineNumber(editor.caretModel.currentCaret.selectionStart)
    return navigateLink(ApplicationInfo.getInstance().build.productCode, project.name, path, line)
}

// Where each IDE's links go: `activation.hosts` in the JetBrains Toolbox feed, by product code
private val HOSTS = mapOf(
    "IU" to "idea",
    "IC" to "idea",
    "PY" to "pycharm",
    "PC" to "pycharm",
    "WS" to "web-storm",
    "PS" to "php-storm",
    "RM" to "rubymine",
    "GO" to "goland",
    "CL" to "clion",
    "RD" to "rd",
    "RR" to "rustrover",
    "DB" to "dbe",
    "DS" to "dataspell",
    "AI" to "studio",
)

/**
 * The link that opens [path], relative to the project's folder, at [line], counted from 0.
 *
 * The IDE's `navigate` command counts lines from 0 too, so the number goes in as it is. (The IDE's own
 * "Toolbox URL" counts from 1 and opens the line below: https://youtrack.jetbrains.com/issue/IJPL-3839.)
 */
internal fun navigateLink(productCode: String, projectName: String, path: String, line: Int): String? {
    val host = HOSTS[productCode] ?: return null
    // The IDE ends the path at the first colon, however it's encoded
    if (':' in path) return null
    val encodedPath = encodeURIComponent(path).replace("%2F", "/")
    return "jetbrains://$host/navigate/reference?project=${encodeURIComponent(projectName)}&path=$encodedPath:$line"
}
