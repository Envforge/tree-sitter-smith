/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

module.exports = grammar({
  name: "smith",

  extras: ($) => [/\s/, $.comment],

  word: ($) => $.identifier,

  conflicts: ($) => [[$.nested_block, $.identifier_entry]],

  rules: {
    source_file: ($) => repeat(choice($.block, $.when_block)),

    block: ($) =>
      seq(
        field("type", $.identifier),
        repeat(field("label", $._string_literal)),
        "{",
        optional($.body),
        "}",
      ),

    when_block: ($) =>
      seq("when", $.condition, "{", repeat($.block), "}"),

    condition: ($) =>
      seq(
        field("variable", $.identifier),
        "==",
        field("value", $._string_literal),
      ),

    body: ($) => repeat1($._statement),

    _statement: ($) => choice($.assignment, $.nested_block, $.identifier_entry),

    assignment: ($) =>
      seq(field("key", $._key), "=", field("value", $._value)),

    _key: ($) =>
      choice($.identifier, $._string_literal, alias("when", $.when_keyword)),

    nested_block: ($) =>
      seq(
        field("type", $.identifier),
        repeat(field("label", $._string_literal)),
        "{",
        optional($.body),
        "}",
      ),

    identifier_entry: ($) => $.identifier,

    _value: ($) =>
      choice($._string_literal, $.integer_literal, $.boolean, $.list),

    list: ($) =>
      seq(
        "[",
        optional(seq($._value, repeat(seq(",", $._value)), optional(","))),
        "]",
      ),

    _string_literal: ($) =>
      choice($.double_quoted_string, $.single_quoted_string),

    double_quoted_string: ($) =>
      seq(
        '"',
        repeat(
          choice($.escape_sequence, $.interpolation, $.string_content_double),
        ),
        token.immediate('"'),
      ),

    string_content_double: ($) =>
      token.immediate(prec(-1, /[^"\\$]+|\$/)),

    escape_sequence: ($) => token.immediate(/\\[\\"nt$]/),

    interpolation: ($) =>
      seq(
        token.immediate("${"),
        optional($.interpolation_content),
        "}",
      ),

    interpolation_content: ($) => token.immediate(/[^}]+/),

    single_quoted_string: ($) =>
      seq("'", optional($.string_content_single), token.immediate("'")),

    string_content_single: ($) => token.immediate(/[^']+/),

    integer_literal: ($) => /[0-9]+/,

    boolean: ($) => choice("true", "false"),

    identifier: ($) => /[a-zA-Z_][a-zA-Z0-9_-]*/,

    comment: ($) =>
      token(prec(-2, choice(seq("#", /.*/), seq("//", /.*/)))),
  },
});
