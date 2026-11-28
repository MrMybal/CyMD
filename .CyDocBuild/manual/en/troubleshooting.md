---
id: troubleshooting
title: Troubleshooting
description: Recover missing media and resolve common saving problems.
section: Help and reference
order: 60
previous:
next: license
revision: 5
---

## I cannot see Markdown markers {#markers}
**Check:** are you in Live? Markdown markers are hidden in this view, including during selection.

**Try:** switch to [Source or Side by side](doc:editing#raw). Edit table structure there too.

**Success:** the literal Markdown appears and can be edited; switching back to Live renders it again.

## An image is missing {#images}
**Check:** in Source, inspect the image path. On desktop, a .md image must be in the document’s folder or a subfolder. A hosted browser cannot freely read neighboring files.

**Try:** restore the image at that relative path. When sharing a .md, include its media folder. To carry an image in one file, add it in the editor and use **Save as → .cymd**.

**Success:** close the saved document and reopen it; the image appears. See [file formats](doc:documents#formats).

## Browser limits {#browser}
**Check:** did the browser save directly or download a copy? Direct saving depends on file-picker support and permissions; the downloaded copy may be in Downloads.

**Try:** locate and reopen the saved copy before closing the editor. Use .cymd for embedded images. New link previews may be blocked by browser security (CORS); use the desktop app when you need local-folder access or new previews.

**Success:** the reopened copy contains your latest changes. CyMD provides no server-side storage or account sync.

## A save is not confirmed {#saving}
**Check:** keep the document open and inspect the save dialog, destination permissions and free space. A modified tab still has unsaved changes.

**Try:** finish or cancel the dialog, then save again, or use **Save as** to another writable location. In an embedded app, the host must store the file and confirm the save; an error or a 60-second timeout leaves the document modified. Check the host before retrying.

**Success:** the modified indicator clears and the reopened file contains your changes. Do not close an unconfirmed save; an update also respects save/cancel prompts.

## The documentation is missing {#help}
**Check:** did you extract the ZIP completely, or open Documentation.html inside the archive? The reader needs its neighboring DocData folder.

**Try:** extract the entire manual into one folder, keep Documentation.html, DocAI.md and DocData together, then open Documentation.html. For desktop help, reinstall the complete package if its files are missing.

**Success:** both languages, search, screenshots and diagrams work with Internet disconnected. For an empty search, also clear its content/language filters.

## Video does not play {#video}
**Check:** does the video file exist, and does the target browser support its codec? An online preview still requires Internet.

**Try:** restore the file or use a compatible encoded copy. Changing the extension does not convert the video; CyMD does not transcode it.

**Success:** the local video plays on the recipient’s target device. See [media limits](doc:media#video).
