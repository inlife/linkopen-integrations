# LinkOpen for JetBrains IDEs

Right-click a line, choose **Copy LinkOpen Link**, and paste the link in Slack, Notion, GitHub or an
email. It stays clickable there, and it opens the same file at the same line in the reader's IDE.

The plugin runs in IntelliJ IDEA, PyCharm, WebStorm, PhpStorm, GoLand, RubyMine, CLion, Rider,
RustRover, DataGrip, DataSpell and Android Studio, from version 2024.3. It makes the link offline and
sends nothing anywhere.

## The link

```
jetbrains://web-storm/navigate/reference?project=shop&path=src/pages/index.ts:41
```

wrapped in a `https://linkopen.app/…` link. It names the project and the path inside it, not the path
on your disk, so it works on another machine when that machine has:

- a project with the same name, open or among the IDE's recent projects. The name is the folder's,
  unless someone renamed the project;
- the same kind of IDE. A link copied in WebStorm opens WebStorm;
- something that answers `jetbrains://` links: the
  [JetBrains Toolbox App](https://www.jetbrains.com/toolbox-app/), or the link service that recent
  IDEs come with.

The number after the path counts lines from 0, as the IDE's `navigate` command does. The IDE's own
**Copy Path/Reference → Toolbox URL** counts from 1, so its links open one line too low
([IJPL-3839](https://youtrack.jetbrains.com/issue/IJPL-3839)). If JetBrains changes that, the test
`the link opens the line it was copied from` fails.

There's no menu item in files outside the project's folder, such as library sources.

## Develop

It needs a JDK 21; Gradle comes with the wrapper and downloads the IDEs, 1 to 2 GB each.

```bash
./gradlew test          # in the oldest IDE the plugin supports
./gradlew testNewest    # the same tests in the newest one
./gradlew runIde        # the oldest IDE with the plugin, in a sandbox
./gradlew runNewest     # the newest one
./gradlew verifyPlugin  # JetBrains' compatibility check
./gradlew buildPlugin   # build/distributions/linkopen-jetbrains-<version>.zip
```

`MakeLink.kt` is a port of `packages/core/src`, checked against `packages/core/vectors.json`. When the
dictionary there grows, add the new entries here too.
