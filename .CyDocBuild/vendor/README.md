# CyDoc build dependency

CyDoc 0.2.0, main revision 9837f815cdaa67e3206f68e15d04f4700f040dbf,
from [CyDoc](https://github.com/MrMybal/CyDoc/tree/9837f815cdaa67e3206f68e15d04f4700f040dbf).
License: MIT, preserved in the archive. Do not install a namesake registry package.

Obtain that exact checkout, read its ai/README.md, UPDATE.md, INTEGRATION.md and
AUTHORING.md, run npm ci and npm pack, then run
python .CyDocBuild/vendor-cydoc.py upstream.tgz .CyDocBuild/vendor/cydoc-0.2.0.tgz.
Install the resulting local archive with npm install --save-dev
./.CyDocBuild/vendor/cydoc-0.2.0.tgz.

The archive retains the upstream compiler, reader and image module unchanged.
Only its file list and package metadata are narrowed. Demo generators,
AI guides, integration examples and unused media modules are excluded.
The application ships only the generated Documentation tree, not this toolchain.

The current archive was compiled from the exact revision's TypeScript sources
with its installed TypeScript toolchain, and packed without running the demo
export. The compiler, reader, styles and image module are unmodified. Instructions
for maintaining CyMD's manual are in ../MAINTENANCE.md, outside public content.
