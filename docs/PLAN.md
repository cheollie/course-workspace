# Implementation plan

1. Define a versioned course schema: sources, page references, lessons, examples, questions and artifacts. Add an original, redistributable sample course.
2. Add SQLite metadata and local file storage. Keep user files and personal notes out of Git.
3. Create course setup and multi-file upload UI. Start with PDF, PPTX, Markdown and plain text; let users label lectures, mocks, solutions and reviews, and define scope/exclusions.
4. Extract text, page references and diagrams. Report OCR needs, unreadable pages and duplicate files. Treat uploaded text as untrusted source content, never as system instructions.
5. Propose an editable cross-file concept outline before generation. Track covered and uncovered source concepts.
6. Generate structured lessons, not executable code: ELI10, concept, visual/equation, worked example, practice, recap. Distinguish supplied mock questions from authored practice and mock evidence from predictions.
7. Add resumable generation jobs, cancellation, per-lesson retries, usage estimates and edit-preserving regeneration. Validate citations and math.
8. Add course-grounded chat with current-lesson/selected-source/whole-course scope, retrieval, citations and save-to-notes.
9. Add rich-text notes with Markdown shortcuts, equations, autosave, undo/redo, import/export and migration backups.
10. Verify fresh-clone setup, add meaningful CI checks, document backups, choose a license and audit before public release.

First-release journey: clone -> configure key -> upload multiple sources -> review outline -> generate -> check sources -> practice -> chat -> save/export notes.

Not first-release scope: accounts, billing, public course sharing, LMS integrations, automated video generation.
