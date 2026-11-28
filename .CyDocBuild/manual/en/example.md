---
id: example
title: Example document
description: Create, illustrate, save and reopen a note, then explore Markdown examples.
section: Start here
parent: overview
order: 8
previous: overview
next: editing
revision: 6
---

Use this tutorial to make your first illustrated note. **Help → Sample document** opens an editable copy on desktop. Its Markdown source is also included in `DocData/examples/welcome.en.md` in this manual export. These examples describe CyMD syntax rather than this reader.

CyMD is a **Markdown** notepad: write plain text and see it formatted *live*. Syntax stays hidden in Live, including while selecting text. Use Source or Side by side to edit markup or table structure.

## Tutorial: share an illustrated note {#tutorial}

**Goal:** create a small note whose image remains visible after reopening. **You need:** an open editor and one image file or a copied screenshot. On macOS, use Cmd for editing shortcuts.

```steps
{"items":[{"title":"Create a small checklist","body":"Open a new tab. Switch to **Source** with **Ctrl+3** and type the Markdown below.","result":"The source contains a heading, a paragraph and two tasks."},{"title":"Read and edit the result","body":"Switch to **Live** with **Ctrl+1** and click the first task checkbox.","result":"The title is formatted, Markdown markers are hidden and the task is checked."},{"title":"Add an image","body":"Paste a screenshot or drop an image file into the document.","result":"The image appears in the note.","troubleshooting":"If it is absent, check [image paths and browser limits](doc:troubleshooting#images)."},{"title":"Save and reopen","body":"Use **Save as** (**Ctrl+Shift+S**) to save `Trip-notes.cymd`. Close the saved tab and reopen that file with **Ctrl+O**.","result":"The text, checked task and image are still present. Share this .cymd file.","troubleshooting":"Keep the editor open if saving fails. See [saving help](doc:troubleshooting#saving)."}]}
```

| Line | Type this in Source |
| --- | --- |
| 1 | `# Trip notes` |
| 2 | Leave a blank line |
| 3 | `Bring these items:` |
| 4 | `- [ ] Water bottle` |
| 5 | `- [ ] Camera` |

For a plain `.md` instead, share its media folder too. The sections below remain a reference for experimenting with the sample document.

## Four views {#views}

- **Live** (Ctrl+1): formatted text while you type.
- **Side by side** (Ctrl+2): Markdown source on the left, preview on the right.
- **Source** (Ctrl+3): plain Markdown text.
- **Read** (Ctrl+4): read without editing. Double-click to return to the editor.

## Tabs {#tabs}

Use Ctrl+T for a new tab, Ctrl+W to close it and Ctrl+Tab to switch tabs.
Drag a tab to reorder it. On desktop, move it to another CyMD window or drag it out to create a new window.
Files opened from the desktop file manager appear in the existing window.

## Formatting {#formatting}

The toolbar provides file and formatting commands. Select text to show the floating formatting toolbar.

**Bold** (Ctrl+B), *italic* (Ctrl+I), <u>underline</u> (Ctrl+U), ~~strikethrough~~ (Ctrl+Shift+X) and `code` (Ctrl+E).
A ||spoiler|| is revealed on hover or click. Use HTML for <mark>highlights</mark> and <kbd>Ctrl</kbd> key labels.
Create a [link](https://en.wikipedia.org/wiki/Markdown) with Ctrl+K; Ctrl+click opens it.
The **#** button toggles line numbers.

> Start a quote with `>`.
> Quotes can span several lines.

1. Numbered lists continue with Enter
2. Indent with Tab
   - Nested bullet

- [x] Completed task
- [ ] Click the checkbox to complete a task

| Shortcut | Action |
| --- | --- |
| Ctrl+S | Save |
| Ctrl+T / Ctrl+W | New tab / close tab |
| Ctrl+Shift+V | Paste as plain text |
| Ctrl+F | Find / replace |

```js
// Code blocks use syntax highlighting
const hello = (name) => `Hello ${name}!`
```

## Media and clipboard {#media}

- Paste images or screenshots into the document.
- Drop images, videos or files into the window.
- Paste content from a web page or Word to convert it to Markdown.
- Paste a URL over selected text to make a link.
- Set an image width with `![description|300](image.png)`.

## Link previews {#previews}

Paste a URL on its own line to show a link preview. Wrap it in angle brackets, such as
<https://en.wikipedia.org/wiki/Markdown>, to suppress the preview.

## File formats {#saving}

- **.md**: plain Markdown; local media lives beside the document in its folder.
- **.cymd**: an all-in-one ZIP containing Markdown, media and cached link previews.

Use **Save as** to switch formats. HTML export embeds media for a standalone document.

## Language and updates {#preferences}

Choose **Français** or **English** in the toolbar, or in **View → Language** on desktop.
**Help → Check for updates** uses the local CyInstaller engine in Windows/Linux installations and complete portable copies. See [installation, verification and migration](doc:installation#updates).
