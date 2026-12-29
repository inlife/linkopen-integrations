package app.linkopen

import com.intellij.openapi.actionSystem.AnActionEvent
import com.intellij.openapi.actionSystem.CommonDataKeys
import com.intellij.openapi.actionSystem.impl.SimpleDataContext
import com.intellij.openapi.application.JBProtocolCommand
import com.intellij.openapi.application.WriteAction
import com.intellij.openapi.editor.Editor
import com.intellij.openapi.fileEditor.FileEditorManager
import com.intellij.openapi.fileEditor.OpenFileDescriptor
import com.intellij.openapi.ide.CopyPasteManager
import com.intellij.openapi.vfs.VfsUtil
import com.intellij.openapi.vfs.VirtualFile
import com.intellij.testFramework.HeavyPlatformTestCase
import com.intellij.testFramework.PlatformTestUtil
import com.intellij.testFramework.TestActionEvent
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.async
import kotlinx.coroutines.future.asCompletableFuture
import java.awt.datatransfer.DataFlavor

class CopyLinkActionTest : HeavyPlatformTestCase() {
    private val text = "one\ntwo\nthree\nfour\n"

    override fun isCreateDirectoryBasedProject() = true

    // The IDE's own handler opens the link, so this fails if JetBrains ever counts lines from 1 (IJPL-3839)
    fun `test the link opens the line it was copied from`() {
        for (path in listOf("Main.kt", "src/a folder/C# & 100% + ціна=1?.txt")) {
            val editor = open(createFile(path))
            editor.caretModel.moveToOffset(text.indexOf("three") + 2)
            val link = lineLink(event(editor))!!
            editor.caretModel.moveToOffset(0)

            follow(link)

            val opened = FileEditorManager.getInstance(project).selectedTextEditor!!
            assertEquals(path, VfsUtil.getRelativePath(opened.virtualFile, orCreateProjectBaseDir))
            assertEquals(2, opened.caretModel.logicalPosition.line)
        }
    }

    fun `test the action copies the LinkOpen link`() {
        val event = event(open(createFile("Main.kt")))
        val action = CopyLinkAction()
        action.update(event)
        assertTrue(event.presentation.isEnabledAndVisible)

        action.actionPerformed(event)

        assertEquals(makeLink(lineLink(event)!!), CopyPasteManager.getInstance().getContents(DataFlavor.stringFlavor))
    }

    fun `test a line selected whole gives that line`() {
        val editor = open(createFile("Main.kt"))
        val start = text.indexOf("two")
        editor.selectionModel.setSelection(start, text.indexOf("three"))
        editor.caretModel.moveToOffset(text.indexOf("three"))
        editor.selectionModel.setSelection(start, text.indexOf("three"))
        assertTrue(lineLink(event(editor))!!.endsWith("Main.kt:1"))
    }

    fun `test no link outside the project`() {
        val event = event(open(createTempVirtualFile("Other.kt", null, text, Charsets.UTF_8)))
        CopyLinkAction().update(event)
        assertFalse(event.presentation.isEnabledAndVisible)
    }

    private fun createFile(path: String): VirtualFile = WriteAction.computeAndWait<VirtualFile, Throwable> {
        val folder = VfsUtil.createDirectoryIfMissing(orCreateProjectBaseDir, path.substringBeforeLast('/', ""))
        val file = folder.findOrCreateChildData(this, path.substringAfterLast('/'))
        VfsUtil.saveText(file, text)
        file
    }

    private fun open(file: VirtualFile): Editor =
        FileEditorManager.getInstance(project).openTextEditor(OpenFileDescriptor(project, file), true)!!

    private fun event(editor: Editor): AnActionEvent = TestActionEvent.createTestEvent(
        SimpleDataContext.builder()
            .add(CommonDataKeys.PROJECT, project)
            .add(CommonDataKeys.EDITOR, editor)
            .add(CommonDataKeys.VIRTUAL_FILE, editor.virtualFile)
            .build(),
    )

    private fun follow(link: String) {
        val result = CoroutineScope(Dispatchers.Default).async {
            JBProtocolCommand.execute(link.removePrefix("jetbrains://"))
        }
        assertNull(PlatformTestUtil.waitForFuture(result.asCompletableFuture(), 30_000).message)
    }
}
