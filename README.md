# FileEditor

A lightweight Node.js command-line utility that strips comments from text files. Any text from the `#` character to the end of a line is removed, and the cleaned output is saved as a new file.

## Usage

```bash
node process-file.js <absolute-path-to-file>
```

### Example

```bash
node process-file.js /Users/yourname/Documents/Input.txt
```

Given an input file `Input.txt`:

```
server=localhost  # primary server
port=8080
debug=true        # remove in production
```

The output file `Input-modified.txt` will contain:

```
server=localhost
port=8080
debug=true
```

The output file is saved in the same directory as the input file with `-modified` appended to the filename before the extension (e.g. `Input.txt` → `Input-modified.txt`).

## Requirements

- [Node.js](https://nodejs.org/) (no external dependencies)
