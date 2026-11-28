---
id: overview
title: Welcome to CyMD
description: Create your first note and find the main controls.
section: Start here
order: 0
previous:
next: example
revision: 5
---

CyMD is a Markdown notepad for notes, documentation and illustrated documents. The desktop app runs on Windows, macOS and Linux. The browser edition shares the editor, with [file and network limits](doc:troubleshooting#browser).

## Your first document {#getting-started}
You need an open CyMD editor; no account is required. This short path creates, saves and reopens one note.

```steps
{"items":[{"title":"Start a note","body":"Choose **New** or press **Ctrl+N** (**Cmd+N** on macOS).","result":"An empty document opens in a new tab."},{"title":"Write and format","body":"Write a title and choose Heading 1 in the heading menu. Add a paragraph, select a word and press **Ctrl+B**. Use the toolbar to add a task list.","result":"**Live** shows the heading, bold text and checkboxes without Markdown markers.","troubleshooting":"To see or repair the syntax, switch to [Source](doc:editing#raw)."},{"title":"Save a local copy","body":"Press **Ctrl+S**, choose a folder and name, then select **.md** for plain text or **.cymd** to keep text and images together.","result":"The tab displays the saved filename and no longer shows unsaved changes.","troubleshooting":"If saving is not confirmed, keep the tab open and follow [saving help](doc:troubleshooting#saving)."},{"title":"Check before sharing","body":"Close the saved tab, reopen the file with **Ctrl+O**, and switch to **Read** with **Ctrl+4**.","result":"Your text is present. A .cymd also contains the images you added."}]}
```

```diagram
{"type":"flow","title":"Write, save, share","nodes":[{"id":"n0","label":"Write your notes","x":0,"y":20,"width":210},{"id":"n1","label":"Save .md or .cymd","x":270,"y":20,"width":210},{"id":"n2","label":"Open and share","x":540,"y":20,"width":210}],"edges":[{"from":"n0","to":"n1"},{"from":"n1","to":"n2"}],"description":"Create a note, save it on your device, then reopen it before sharing."}
```

## Find your way around {#interface}
The top row holds document tabs. The toolbar contains file operations and formatting, followed by language, line numbers, view selection and the documentation button. The bottom bar reports cursor position, word count and file encoding.

```image
{"id":"interface","src":"assets/cymd-live-en.jpg","alt":"Live editor: document tabs, toolbar, task list and status bar. English interface.","controls":"minimal"}
```
Screenshots show the current editor with a sample document. Use the image controls to zoom. Enlargement stays inside this window; **Escape** restores its size.

## Read this manual {#help}
Open **Help → CyMD documentation**, the book button, or **F1**. **Shift+F1** opens the section for the current view. In the desktop app, every page, screenshot and diagram is installed locally and works without Internet.
The language follows the app when help opens. You can switch French/English inside the reader. Both language editions contain the same pages.

Use the search field at the top, or press **Ctrl+K** (**Cmd+K** on macOS). Results can open the matching section directly. Filter by content type or code language; clear the filters if a page seems to be missing. Browse the topic tree or follow the links below. Reading positions are kept while navigating this reader session. The **My space** icon opens bookmarks and notes. They use local browser storage when available; export them from My space before moving devices or clearing that storage. The manual has its own theme preference.
Start with [the illustrated note tutorial](doc:example#tutorial), then follow **Next** to writing, files and media. Use the topic tree to jump to any task.

- [Install or update CyMD](doc:installation)
- [Edit and select text](doc:editing#live)
- [Choose a file format](doc:documents#formats)
- [Insert an image](doc:media#images)
- [Try the examples](doc:example)
- [Keyboard shortcuts](doc:shortcuts)
- [Resolve a problem](doc:troubleshooting)
- [Embed CyMD in a host application](doc:integration)

## Accessibility {#accessibility}
Use **Tab** to reach links and controls, **Enter/Space** to activate them, and the image's labeled zoom buttons when a mouse wheel is unavailable. Touch controls remain accessible. Each diagram offers **Enlarge diagram** and a text alternative listing its elements and connections. **Escape** closes the enlarged view and returns focus to its button. The reader also offers a high-contrast theme. No media autoplays in this manual.
