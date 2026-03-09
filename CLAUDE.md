# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a simple Node.js utility for processing text files. It strips comments (everything from `#` onwards) on each line and writes the result to a new file.

## Running the Script

```
node process-file.js <absolute-path-to-input-file>
```

Output is saved in the same directory as the input file with `-modified` appended to the filename (e.g. `Input.txt` → `Input-modified.txt`).
