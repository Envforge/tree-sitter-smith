; Comments
(comment) @comment

; Punctuation
["{" "}" "[" "]"] @punctuation.bracket
"," @punctuation.delimiter

; Operators
["=" "=="] @operator

; Booleans
(boolean) @boolean

; Numbers
(integer_literal) @number

; Strings
[
  (double_quoted_string)
  (single_quoted_string)
] @string

(escape_sequence) @string.escape

(interpolation) @string.special

; When conditional keyword
(when_block "when" @keyword.conditional)

; Top-level block types — known DSL keywords
(block
  type: (identifier) @keyword
  (#any-of? @keyword
    "forge" "provider" "packages" "casks" "dotfiles"
    "setup" "resource" "variables" "pack" "pack_meta"))

; Top-level block types — unknown/custom
(block
  type: (identifier) @type
  (#not-any-of? @type
    "forge" "provider" "packages" "casks" "dotfiles"
    "setup" "resource" "variables" "pack" "pack_meta"))

; Block labels
(block
  label: [
    (double_quoted_string)
    (single_quoted_string)
  ] @string.special.symbol)

; Nested block types — known sub-block keywords
(nested_block
  type: (identifier) @keyword
  (#any-of? @keyword "shell" "run"))

; Nested block types — other (version pins, etc.)
(nested_block
  type: (identifier) @variable
  (#not-any-of? @variable "shell" "run"))

; Nested block labels
(nested_block
  label: [
    (double_quoted_string)
    (single_quoted_string)
  ] @string.special.symbol)

; Assignment keys
(assignment
  key: (identifier) @property)

(assignment
  key: (when_keyword) @property)

(assignment
  key: [
    (double_quoted_string)
    (single_quoted_string)
  ] @property)

; Bare identifiers (package names)
(identifier_entry
  (identifier) @variable)

; Condition variable
(condition
  variable: (identifier) @variable)
