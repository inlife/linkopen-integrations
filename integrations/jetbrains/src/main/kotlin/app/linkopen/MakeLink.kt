package app.linkopen

// A Kotlin port of packages/core/src, so links are made offline. It has to make the same links
// linkopen.app makes, byte for byte; MakeLinkTest checks it against packages/core/vectors.json.

// Copied from packages/core/src/codec.js, longest patterns first. It only grows, site first:
// links in the wild depend on every entry.
private val DICTIONARY = listOf(
    "obsidian://advanced-uri?vault=" to "\uE000",
    "obsidian://adv-uri?vault=" to "\uE001",
    "obsidian://open?vault=" to "\uE002",
    "/releases/latest/download/" to "\uE003",
    "https://www.notion.so/" to "\uE004",
    "https://github.com/" to "\uE005",
    "://install?url=" to "\uE006",
    "reprovision://" to "\uE007",
    "https://www." to "\uE008",
    "obsidian://" to "\uE009",
    "altstore://" to "\uE00A",
    "sideloadly:" to "\uE00B",
    "&filepath=" to "\uE00C",
    "https://" to "\uE00D",
    "http://" to "\uE00E",
    "&file=" to "\uE00F",
    "&uid=" to "\uE010",
)

private val BLOCKED_SCHEMES = setOf("javascript", "data", "vbscript")

/** The LinkOpen link for [url]. [auto] opens the app right away; websites always ask first. */
fun makeLink(url: String, auto: Boolean = true): String {
    val scheme = schemeOf(url)
    require(scheme.isNotEmpty()) { "URL must start with a scheme, like obsidian:" }
    require(scheme !in BLOCKED_SCHEMES) { "$scheme: links are not allowed" }

    val type = if (auto && scheme != "http" && scheme != "https") "1" else "0"
    val substituted = DICTIONARY.fold(url) { text, (pattern, token) -> text.replace(pattern, token) }
    val compressed = "s/$type${compress(substituted)}"
    val plain = "$type/${encodeURIComponent(url)}"
    return "https://linkopen.app/" + if (compressed.length < plain.length) compressed else plain
}

// Reads the scheme the way browsers do: they ignore control characters and spaces at either end
// and drop tabs and newlines anywhere
private fun schemeOf(url: String): String {
    val cleaned = url.trim { it <= ' ' }.replace(Regex("[\t\n\r]"), "")
    return Regex("^([a-zA-Z][a-zA-Z0-9+.-]*):").find(cleaned)?.groupValues?.get(1)?.lowercase() ?: ""
}

private const val UNRESERVED = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_.!~*'()"

/** JavaScript's encodeURIComponent, which java.net.URLEncoder differs from on a space and !~'(). */
internal fun encodeURIComponent(text: String): String = buildString {
    for (byte in text.encodeToByteArray(throwOnInvalidSequence = true)) {
        val char = byte.toInt().toChar()
        if (char in UNRESERVED) append(char) else append("%%%02X".format(byte))
    }
}

// lz-string's URL-safe alphabet, with the + already swapped for a . as in codec.js
private const val ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789.-"

/** compressToEncodedURIComponent from lz-string 1.5.0 (MIT, https://github.com/pieroxy/lz-string). */
private fun compress(input: String): String {
    val output = StringBuilder()
    var sextet = 0
    var filled = 0
    fun write(value: Int, bits: Int) {
        for (i in 0 until bits) {
            sextet = (sextet shl 1) or ((value shr i) and 1)
            if (++filled == 6) {
                output.append(ALPHABET[sextet])
                sextet = 0
                filled = 0
            }
        }
    }

    val codes = HashMap<String, Int>()
    val unwritten = HashSet<String>()
    var codeBits = 2
    var untilWider = 2
    fun countCode() {
        if (--untilWider == 0) untilWider = 1 shl codeBits++
    }

    fun writePhrase(phrase: String) {
        if (unwritten.remove(phrase)) {
            // A character's first use: 0 or 1 for its size, then the character itself
            val char = phrase[0].code
            val wide = char > 255
            write(if (wide) 1 else 0, codeBits)
            write(char, if (wide) 16 else 8)
            countCode()
        } else {
            write(codes.getValue(phrase), codeBits)
        }
        countCode()
    }

    // Codes 0 to 2 are taken: a new 8-bit character, a new 16-bit one, the end
    fun addCode(phrase: String) = codes.put(phrase, codes.size + 3)

    var phrase = ""
    for (char in input) {
        val single = char.toString()
        if (single !in codes) {
            addCode(single)
            unwritten.add(single)
        }
        if (phrase + char in codes) {
            phrase += char
        } else {
            writePhrase(phrase)
            addCode(phrase + char)
            phrase = single
        }
    }
    if (phrase.isNotEmpty()) writePhrase(phrase)
    write(2, codeBits)
    do write(0, 1) while (filled != 0)
    return output.toString()
}
