# API Reference

- **Pipeline:** Repo scanner → parsers/chunker → symbol graph → context packer → CLI
- **Verification Strategy:** Fixture repos; parser coverage; relevance evaluation; large-repo memory tests
- Every entrypoint validates finite numbers, bounded lengths, and returns explicit typed errors rather than crashing.
