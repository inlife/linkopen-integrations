package app.linkopen

import com.google.gson.JsonParser
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class MakeLinkTest {
    private val vectors = JsonParser.parseString(File(System.getProperty("linkopen.vectors")).readText())
        .asJsonObject.getAsJsonArray("vectors").map { it.asJsonObject }

    @Test
    fun `makes the links linkopen_app makes`() {
        val made = vectors.filter { !it.has("refused") }
        assertTrue(made.size > 50)
        for (vector in made) {
            val url = vector["url"].asString
            assertEquals(vector["auto"].asString, makeLink(url))
            assertEquals(vector["manual"].asString, makeLink(url, auto = false))
        }
    }

    @Test
    fun `refuses what linkopen_app refuses`() {
        val refused = vectors.filter { it.has("refused") }
        assertTrue(refused.isNotEmpty())
        for (vector in refused) {
            val url = vector["url"].asString
            assertThrows(url, IllegalArgumentException::class.java) { makeLink(url) }
        }
    }
}
