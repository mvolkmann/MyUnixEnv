-- Use short aliases for Neovim APIs used throughout the config.
local api = vim.api
local cmd = vim.cmd
local fn = vim.fn
local g = vim.g
local opt = vim.opt
local map = vim.keymap.set

-- Use comma as the prefix for custom shortcuts.
g.mapleader = ","

-- Reuse the syntax files, dictionaries, and packages from the Vim dotfiles.
local vim_runtime = fn.expand("~/.vim")
if fn.isdirectory(vim_runtime) == 0 then
  vim_runtime = vim.fs.dirname(fn.resolve(fn.expand("~/.vimrc"))) .. "/.vim"
end
if fn.isdirectory(vim_runtime) == 1 then
  opt.runtimepath:prepend(vim_runtime)
  opt.packpath:prepend(vim_runtime)
end

-- Enable syntax highlighting for a dark terminal using its color palette.
opt.background = "dark"
opt.termguicolors = false -- Use terminal palette colors.
cmd.syntax("on")

-- Share the unnamed register with the system clipboard.
opt.clipboard = "unnamed"

-- Use the system dictionary and optional personal word lists for completion.
opt.dictionary = { "/usr/share/dict/words" }
if fn.filereadable(vim_runtime .. "/computer-words") == 1 then
  opt.dictionary:append(vim_runtime .. "/computer-words")
end
if fn.filereadable(vim_runtime .. "/mthesaur.txt") == 1 then
  opt.thesaurus = vim_runtime .. "/mthesaur.txt"
end

-- Set the font for graphical Neovim clients.
opt.guifont = "Consolas"

-- Highlight search matches and update them as the pattern is typed.
opt.hlsearch = true
opt.incsearch = true

-- Enable the mouse in every mode and skip persistent backup copies on save.
opt.mouse = "a"
opt.backup = false

-- Show line numbers and leave the mode display to the status line.
opt.showmode = false
opt.number = true

-- Set the idle timer and show a list for command-line completion.
opt.updatetime = 750
opt.wildmode = { "list:longest", "full" }

-- Show tab characters and trailing spaces.
opt.list = true
opt.listchars = { tab = "»·", trail = "·" }

-- Use C-style indentation by default and insert two spaces for a Tab.
opt.cindent = true
opt.cinoptions = "(1s"
opt.shiftwidth = 2
opt.tabstop = 2
opt.softtabstop = 2
opt.expandtab = true
opt.smarttab = true
opt.shiftround = true

-- Open new splits below and to the right. Start with syntax folding disabled.
opt.splitbelow = true
opt.splitright = true
opt.foldmethod = "syntax"
opt.foldenable = false

-- Show the status line with the filename, file flags, and cursor position.
opt.laststatus = 2
opt.statusline = "%t%M%R%=line %l of %L, col %c, %P"

-- Expand the email and name abbreviations in Insert mode.
map("ia", "@@", "r.mark.volkmann@gmail.com")
map("ia", "rmv", "R. Mark Volkmann")

-- Preserve existing highlight attributes, except when replacing a link.
local function highlight(name, attributes)
  local current = api.nvim_get_hl(0, { name = name, create = false })
  attributes.update = current.link == nil
  attributes.cterm = attributes.cterm or current.cterm
  api.nvim_set_hl(0, name, attributes)
end

-- Set terminal colors for syntax, diffs, searches, and line numbers.
local highlights = {
  ColorColumn = { ctermbg = 9 },
  DiffAdd = { ctermbg = 22 },
  DiffChange = { ctermbg = 54 },
  DiffDelete = { ctermbg = 88 },
  DiffText = { ctermbg = 18 },
  Boolean = { ctermfg = 172 },
  Class = { ctermfg = 12 },
  Comment = { ctermfg = 42, cterm = { italic = true } },
  Function = { ctermfg = 9 },
  Keyword = { ctermfg = 191 },
  Normal = { ctermfg = 7 },
  Number = { ctermfg = 172 },
  Operator = { ctermfg = 163 },
  Reserved = { ctermfg = 1, ctermbg = 8 },
  Search = { ctermfg = 15, ctermbg = 0, cterm = { underline = true } },
  Semicolon = { ctermfg = 8 },
  String = { ctermfg = 172 },
  Tag = { ctermfg = 90 },
  This = { ctermfg = 87 },
  Todo = { ctermfg = 15, ctermbg = 1 },
  cssAuralAttr = { ctermfg = 15 },
  cssBoxAttr = { ctermfg = 15 },
  cssBoxProp = { ctermfg = 191 },
  cssClassName = { ctermfg = 12 },
  cssColor = { ctermfg = 15 },
  cssColorProp = { ctermfg = 191 },
  cssCommonAttr = { ctermfg = 15 },
  cssDefinition = { ctermfg = 191 },
  cssFontAttr = { ctermfg = 15 },
  cssIdentifier = { ctermfg = 172 },
  cssPagingProp = { ctermfg = 15 },
  cssRenderAttr = { ctermfg = 15 },
  cssRenderProp = { ctermfg = 191 },
  cssTableAttr = { ctermfg = 15 },
  cssTableProp = { ctermfg = 191 },
  cssTagName = { ctermfg = 9 },
  cssTextAttr = { ctermfg = 15 },
  cssTextProp = { ctermfg = 191 },
  cssValueLength = { ctermfg = 15 },
  cssValueNumber = { ctermfg = 15 },
  cssUIAttr = { ctermfg = 15 },
  cssUIProp = { ctermfg = 191 },
  lessComment = { ctermfg = 22, cterm = { italic = true } },
  lessVariable = { ctermfg = 13 },
  htmlArg = { ctermfg = 8 },
  htmlEndTag = { ctermfg = 1 },
  htmlHead = { ctermfg = 191 },
  htmlString = { ctermfg = 15 },
  htmlTag = { ctermfg = 2 },
  htmlTagName = { ctermfg = 191 },
  htmlTitle = { ctermfg = 15 },
  LineNr = { ctermfg = 21 },
  CursorLineNr = { ctermfg = 12 },
}
for name, attributes in pairs(highlights) do
  highlight(name, attributes)
end

-- Mark misspellings in red and clear default styling for ALE signs.
api.nvim_set_hl(0, "SpellBad", { ctermfg = 0, ctermbg = 9 })
api.nvim_set_hl(0, "ALEErrorSign", {})
api.nvim_set_hl(0, "ALEWarningSign", {})

-- Clear only this configuration's autocommands when reloading it.
local function augroup(name)
  return api.nvim_create_augroup(name, { clear = true })
end

-- Mark column 81 on long lines in each window.
api.nvim_create_autocmd({ "VimEnter", "WinEnter" }, {
  group = augroup("LongLines"),
  callback = function()
    for _, match in ipairs(fn.getmatches()) do
      if match.id == 81 then
        return
      end
    end
    fn.matchadd("ColorColumn", [[\%81v]], 100, 81)
  end,
})

-- Change the status-line colors when entering or leaving Insert mode.
local statusline_mode = augroup("StatusLineMode")
local function normal_statusline()
  highlight("StatusLine", { ctermfg = 229, ctermbg = 0 })
end
normal_statusline()
api.nvim_create_autocmd("InsertLeave", { group = statusline_mode, callback = normal_statusline })
api.nvim_create_autocmd("InsertEnter", {
  group = statusline_mode,
  callback = function()
    highlight("StatusLine", { ctermfg = 2, ctermbg = 15 })
  end,
})

-- Skip legacy Haskell tooling inherited from the shared Vim runtime.
local shared_vim_exclusions = augroup("SharedVimToolingExclusions")
api.nvim_create_autocmd("SourceCmd", {
  group = shared_vim_exclusions,
  pattern = vim_runtime .. "/pack/*/start/ghcmod-vim/plugin/ghcmod.vim",
  callback = function() end,
})

-- Keep the built-in Haskell filetype plugin and skip the shared Vim scripts.
local saved_runtimepath
local saved_packpath
cmd.filetype("plugin off")
api.nvim_create_autocmd("FileType", {
  group = shared_vim_exclusions,
  pattern = "haskell",
  callback = function()
    saved_runtimepath = vim.o.runtimepath
    saved_packpath = vim.o.packpath
    opt.packpath:remove(vim_runtime)
    opt.runtimepath = vim.tbl_filter(function(path)
      return path ~= vim_runtime and not vim.startswith(path, vim_runtime .. "/")
    end, opt.runtimepath:get())
  end,
})

-- Load filetype settings between the temporary path change and its restoration.
cmd.filetype("plugin indent on")
api.nvim_create_autocmd("FileType", {
  group = shared_vim_exclusions,
  pattern = "haskell",
  callback = function()
    vim.o.runtimepath = saved_runtimepath
    vim.o.packpath = saved_packpath
    saved_runtimepath = nil
    saved_packpath = nil
  end,
})

-- Detect TypeScript and Less by their file extensions.
api.nvim_create_autocmd({ "BufNewFile", "BufRead" }, {
  group = augroup("TypeScriptFileType"),
  pattern = "*.ts",
  callback = function(event)
    vim.bo[event.buf].filetype = "typescript"
  end,
})
api.nvim_create_autocmd({ "BufNewFile", "BufRead" }, {
  group = augroup("LessFileType"),
  pattern = "*.less",
  callback = function(event)
    vim.bo[event.buf].filetype = "less"
  end,
})

-- Use fold markers in Vimscript files.
api.nvim_create_autocmd("FileType", {
  group = augroup("filetype_vim"),
  pattern = "vim",
  callback = function()
    vim.opt_local.foldmethod = "marker"
  end,
})

-- Use Prettier for gq in JavaScript and TypeScript when Prettier is installed.
if fn.executable("prettier") == 1 then
  api.nvim_create_autocmd("FileType", {
    group = augroup("javaScript"),
    pattern = { "javascript", "typescript" },
    callback = function()
      vim.opt_local.formatprg = "prettier --stdin"
    end,
  })
end

-- Apply AsciiDoc formatting to .asciidoc files and common extensionless docs.
api.nvim_create_autocmd({ "BufNewFile", "BufRead" }, {
  group = augroup("AsciiDocSettings"),
  pattern = { "*.asciidoc", "README", "TODO", "CHANGELOG", "NOTES", "ABOUT" },
  callback = function(event)
    local buffer = vim.bo[event.buf]
    buffer.autoindent = false
    buffer.expandtab = true
    buffer.tabstop = 8
    buffer.softtabstop = 2
    buffer.shiftwidth = 2
    buffer.filetype = "asciidoc"
    buffer.textwidth = 70
    vim.opt_local.wrap = true
    buffer.formatoptions = "tcqn"
    buffer.formatlistpat = [[^\s*\d\+\.\s\+\|^\s*<\d\+>\s\+\|^\s*[a-zA-Z.]\.\s\+\|^\s*[ivxIVX]\+\.\s\+]]
    buffer.comments = "s1:/*,ex:*/,://,b:#,:%,:XCOMM,fb:-,fb:*,fb:+,fb:.,fb:>"
  end,
})

-- Equalize split sizes when the terminal window is resized.
api.nvim_create_autocmd("VimResized", {
  group = augroup("resizeWindow"),
  callback = function()
    cmd.wincmd("=")
  end,
})

-- Edit or reload the config and inspect the syntax group under the cursor.
map("n", "<Leader>ev", function()
  cmd.vsplit(fn.fnameescape(vim.env.MYVIMRC))
end)
map("n", "<Leader>sv", function()
  cmd.source(fn.fnameescape(vim.env.MYVIMRC))
end)
map("n", "<Leader>sb", "<Cmd>source %<CR>")
map("n", "<Leader>sg", function()
  local ids = fn.synstack(fn.line("."), fn.col("."))
  print(vim.inspect(vim.tbl_map(function(id)
    return fn.synIDattr(id, "name")
  end, ids)))
end)

-- Toggle search highlighting, line numbering, and the fold column.
map("n", "<Leader>h", "<Cmd>set hlsearch! hlsearch?<CR>")
map("n", "<Leader>n", function()
  if vim.wo.relativenumber then
    vim.opt_local.number = true
    vim.opt_local.relativenumber = false
  elseif vim.wo.number then
    vim.opt_local.number = false
  else
    vim.opt_local.number = true
    vim.opt_local.relativenumber = true
  end
end)
map("n", "<Leader>fc", function()
  vim.opt_local.foldcolumn = vim.wo.foldcolumn == "0" and "2" or "0"
end)

-- Navigate splits with Ctrl+h/j/k/l, buffers with Left/Right, and screen lines with Up/Down.
for _, direction in ipairs({ "h", "j", "k", "l" }) do
  map("n", "<C-" .. direction .. ">", "<C-w><C-" .. direction .. ">")
end
map("n", "<Left>", "<Cmd>bprev<CR>")
map("n", "<Right>", "<Cmd>bnext<CR>")
map("n", "<Down>", "gj")
map("n", "<Up>", "gk")

-- Insert paired punctuation and place the cursor between the characters.
local pairs_by_key = { ["'"] = "''", ['"'] = '""', ["("] = "()", ["["] = "[]", ["{"] = "{}" }
for key, pair in pairs(pairs_by_key) do
  map("i", "<Leader>" .. key, pair .. "<Esc>i")
end

-- Trigger dictionary or filetype-aware completion from Insert mode.
map("i", "<Leader>d", "<C-x><C-k>")
map("i", "<Leader>c", "<C-x><C-o>")

-- Append a semicolon, format the entire buffer with gq, or save changes.
map("n", "<Leader>;", "A;<Esc>")
map("i", "<Leader>;", "<Esc>A;")
map("n", "<Leader>f", "ggVGgq")
map("n", "<C-s>", "<Cmd>update<CR>")
map("i", "<C-s>", "<C-o>:update<CR>")

-- Toggle US English spell checking for the current window and request suggestions.
map("n", "<Leader>s", "<Cmd>setlocal spell! spelllang=en_us<CR>")
map("i", "<Leader>s", "<C-o>:setlocal spell! spelllang=en_us<CR>")
map("n", "<Leader>S", "i<C-x>s")

-- Toggle the quickfix window and return focus to the window it was opened from.
local quickfix_return_window
map("n", "<Leader>q", function()
  if fn.getqflist({ winid = 0 }).winid == 0 then
    quickfix_return_window = api.nvim_get_current_win()
    cmd.copen()
  else
    cmd.cclose()
    if quickfix_return_window and api.nvim_win_is_valid(quickfix_return_window) then
      api.nvim_set_current_win(quickfix_return_window)
    end
  end
end)

-- Store reusable HTML editing macros in registers a, c, and i.
fn.setreg("a", vim.keycode([[i<a href="<Esc>lv$hyA"><Esc>kjpa</a><Esc>]]))
fn.setreg("c", vim.keycode([[i<code><Esc>/ \|,\|\.\|<\|$<CR>:noh<CR>i</code><Esc>]]))
fn.setreg("i", vim.keycode([[i<i><Esc>/ \|,\|\.\|<\|$<CR>:noh<CR>i</i><Esc>]]))

-- Shared Vim plugins

-- Open netrw in tree view with :E.
g.netrw_liststyle = 3
api.nvim_create_user_command("E", "Explore", { force = true })

-- Jump to the beginning of a word in either direction with EasyMotion.
map({ "n", "x", "s", "o" }, "<Leader>w", "<Plug>(easymotion-bd-w)", { remap = true })

-- Enable Emmet abbreviations for HTML, CSS, SCSS, and JSX with Ctrl+e as the prefix.
g.user_emmet_leader_key = "<C-e>"
g.user_emmet_settings = {
  ["javascript.jsx"] = { extends = "jsx" },
  javascriptreact = { extends = "jsx" },
}
g.user_emmet_install_global = 0
api.nvim_create_autocmd("FileType", {
  group = augroup("EmmetFileTypes"),
  pattern = { "html", "css", "javascript.jsx", "javascriptreact", "scss" },
  callback = function()
    if fn.exists(":EmmetInstall") == 2 then
      cmd.EmmetInstall()
    end
  end,
})

-- Enable Flow and JSDoc syntax support and allow JSX in .js files.
g.javascript_plugin_flow = 1
g.javascript_plugin_jsdoc = 1
g.jsx_ext_required = 0

-- Choose ALE linters and fixers, set diagnostic signs, and add shortcuts when ALE is loaded.
g.ale_linters = { javascript = { "eslint", "flow" }, scss = { "stylelint" }, typescript = { "tslint" } }
g.ale_fixers = { javascript = { "prettier", "eslint" } }
g.ale_javascript_prettier_options = "--no-bracket-spacing --single-quote"
g.ale_sign_error = "👎"
g.ale_sign_warning = "❓"
g.ale_statusline_format = { "👎 %d", "❓ %d", "" }
g.ale_echo_msg_format = "%linter% says %s (%code%)"
api.nvim_create_autocmd("VimEnter", {
  group = augroup("AleMappings"),
  callback = function()
    if fn.exists(":ALEFix") == 2 then
      map("n", "<Leader>af", "<Cmd>ALEFix<CR>")
      map("n", "<Leader>an", "<Cmd>ALENextWrap<CR>")
      map("n", "<Leader>ap", "<Cmd>ALEPreviousWrap<CR>")
    end
  end,
})

-- Show ALE diagnostics in Airline and set the limit for GitGutter signs.
g["airline#extensions#ale#enabled"] = 1
g.gitgutter_max_signs = 1200

-- Toggle rainbow colors for nested parentheses, brackets, and braces.
map("n", "<Leader>rp", "<Cmd>RainbowParentheses!!<CR>")
g["rainbow#max_level"] = 16
g["rainbow#pairs"] = { { "(", ")" }, { "[", "]" }, { "{", "}" } }

-- Set UltiSnips expansion and jump keys. Enable snippet editing when Python 3 is available.
g.UltiSnipsExpandTrigger = "<c-j>"
g.UltiSnipsListSnippets = "<leader>snips"
g.UltiSnipsJumpForwardTrigger = "<c-j>"
g.UltiSnipsJumpBackwardTrigger = "<c-k>"
if fn.has("python3") == 1 then
  map("n", "<Leader>es", "<Cmd>UltiSnipsEdit<CR>")
else
  g.UltiSnipsNoPythonWarning = 1
end

-- Configure Flow's quickfix behavior and shortcuts for manual type and definition lookup.
g["flow#autoclose"] = 1
g["flow#enable"] = 0
g["flow#errjmp"] = 1
map("n", "<Leader>ft", "<Cmd>FlowType<CR>")
map("n", "<Leader>fj", "<Cmd>FlowJumpToDef<CR>")
