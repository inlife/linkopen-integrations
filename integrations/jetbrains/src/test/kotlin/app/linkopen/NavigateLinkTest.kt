package app.linkopen

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class NavigateLinkTest {
    @Test
    fun `names the project, the path in it and the line from 0`() {
        assertEquals(
            "jetbrains://web-storm/navigate/reference?project=my%20shop&path=src/pages/index.ts:41",
            navigateLink("WS", "my shop", "src/pages/index.ts", 41),
        )
    }

    @Test
    fun `escapes what would end or change a value`() {
        assertEquals(
            "jetbrains://idea/navigate/reference?project=R%26D%20%231&path=a%2Bb/100%25%3F.md:0",
            navigateLink("IU", "R&D #1", "a+b/100%?.md", 0),
        )
    }

    @Test
    fun `gives no link the IDE couldn't open`() {
        assertNull(navigateLink("XX", "shop", "index.ts", 0))
        assertNull(navigateLink("IU", "shop", "a:b.ts", 0))
    }
}
