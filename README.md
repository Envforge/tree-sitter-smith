# tree-sitter-smith

Tree-sitter grammar for [Smith files](https://github.com/Envforge/forge) (`.sm`) — the declarative DSL used by [Forge](https://github.com/Envforge/forge).

## Example

```sm
forge "my-machine" {
  platform = "macos"
}

provider "brew" {
  auto_update = true
}

packages "brew" {
  neovim
  tmux
  ripgrep
}

dotfiles {
  ".config/nvim" = "nvim"
  ".zshrc"       = "zsh/.zshrc"
}

setup "zoxide" {
  depends_on = "brew:zoxide"

  shell "zsh" {
    position = "end"
    lines    = ['eval "$(zoxide init zsh)"']
  }
}

when platform == "macos" {
  casks "brew" {
    raycast
  }
}
```

## Neovim Setup

### Manual (nvim-treesitter)

**1. Register the parser** in your Neovim config (e.g. `init.lua`):

```lua
local parser_config = require("nvim-treesitter.parsers").get_parser_configs()

parser_config.smith = {
  install_info = {
    url = "https://github.com/Envforge/tree-sitter-smith",
    files = { "src/parser.c" },
    branch = "main",
  },
  filetype = "smith",
}
```

**2. Add filetype detection** — create `~/.config/nvim/ftdetect/smith.lua`:

```lua
vim.filetype.add({
  extension = {
    sm = "smith",
  },
})
```

**3. Copy queries** from this repo's `queries/` directory to `~/.config/nvim/queries/smith/`:

```bash
mkdir -p ~/.config/nvim/queries/smith
cp queries/*.scm ~/.config/nvim/queries/smith/
```

**4. Create ftplugin** — create `~/.config/nvim/ftplugin/smith.lua`:

```lua
vim.bo.commentstring = "# %s"
vim.bo.comments = ":#,://"
vim.bo.tabstop = 2
vim.bo.shiftwidth = 2
vim.bo.expandtab = true
```

**5. Install the parser:**

```vim
:TSInstall smith
```

### AstroNvim v4+ (lazy.nvim)

**1. Create plugin spec** at `lua/plugins/smith.lua`:

```lua
return {
  {
    "nvim-treesitter/nvim-treesitter",
    opts = function(_, opts)
      local parser_config = require("nvim-treesitter.parsers").get_parser_configs()
      parser_config.smith = {
        install_info = {
          url = "https://github.com/Envforge/tree-sitter-smith",
          files = { "src/parser.c" },
          branch = "main",
        },
        filetype = "smith",
      }
      opts.ensure_installed = opts.ensure_installed or {}
      vim.list_extend(opts.ensure_installed, { "smith" })
    end,
  },
  {
    "AstroNvim/astrocore",
    opts = {
      filetypes = {
        extension = {
          sm = "smith",
        },
      },
    },
  },
}
```

**2. Copy queries and ftplugin** (same as steps 3–4 above):

```bash
mkdir -p ~/.config/nvim/queries/smith
cp queries/*.scm ~/.config/nvim/queries/smith/
```

Create `~/.config/nvim/ftplugin/smith.lua`:

```lua
vim.bo.commentstring = "# %s"
vim.bo.comments = ":#,://"
vim.bo.tabstop = 2
vim.bo.shiftwidth = 2
vim.bo.expandtab = true
```

**3. Install the parser:**

```vim
:TSInstall smith
```

## Development

```bash
npm install           # install tree-sitter-cli
npm run generate      # regenerate parser from grammar.js
npm run test          # run corpus tests
npm run parse -- FILE # parse a .sm file
```
