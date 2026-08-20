"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const node_1 = require("vscode-languageclient/node");
const stdlib = {
    fs: [
        "read",
        "write",
        "exists",
        "remove",
        "mkdir",
        "copy",
        "move",
        "rename",
        "append",
        "is_file",
        "is_dir",
        "size",
        "list",
        "copy",
        "join",
        "abs",
        "parent",
        "name",
        "ext"
    ],
    net: [
        "get",
        "post",
        "response",
        "serve"
    ],
    sys: [
        "platform",
        "arch",
        "args",
        "env",
        "set_env",
        "cwd",
        "exit",
        "exec",
        "pid",
        "hostname"
    ],
    py: [
        "available",
        "has_madule",
        "import",
        "eval",
        "exec",
        "call",
        "getattr",
        "setattr",
        "hasattr",
        "repr",
        "to_plix"
    ],
    ai: [
        "lib",
        "eval",
        "array",
        "call",
        "shape"
    ],
    forge: [
        "version",
        "rust_version",
        "cargo",
        "target"
    ]
};
function activate(context) {
    const serverModule = path.join(context.extensionPath, "out", "server.js");
    const serverOptions = {
        run: {
            module: serverModule,
            transport: node_1.TransportKind.stdio
        },
        debug: {
            module: serverModule,
            transport: node_1.TransportKind.stdio
        }
    };
    const clientOptions = {
        documentSelector: [
            {
                scheme: "file",
                language: "plix"
            }
        ]
    };
    const client = new node_1.LanguageClient("plixLanguageServer", "Plix Language Server", serverOptions, clientOptions);
    context.subscriptions.push(client);
    client.start();
    const provider = vscode.languages.registerCompletionItemProvider("plix", {
        provideCompletionItems(document, position) {
            const text = document.getText();
            const line = document.lineAt(position).text.substring(0, position.character);
            for (const moduleName of Object.keys(stdlib)) {
                const imported = new RegExp("^\\s*import\\s+" + moduleName + "\\b", "m").test(text);
                if (!imported)
                    continue;
                if (line.endsWith(moduleName + ".")) {
                    return stdlib[moduleName].map(fn => {
                        const item = new vscode.CompletionItem(fn, vscode.CompletionItemKind.Method);
                        item.insertText = fn + "()";
                        return item;
                    });
                }
            }
            const items = [];
            const keywords = [
                "func",
                "true",
                "false",
                "if",
                "else",
                "while",
                "struct",
                "trait",
                "say",
                "impl",
                "for",
                "match",
                "import",
                "as",
                "py",
                "own",
                "auto",
                "const",
                "return",
                "break",
                "continue",
                "null",
                "None",
                "in",
                "trait",
                "enum",
                "mut",
                "self",
                "int",
                "float",
                "str",
                "any",
                "bool",
                "array",
                "map",
                "Result",
                "Option",
                "varible_declaration",
                "function_declaration",
                "import_statement",
                "python_import",
                "if_statement",
                "while_loop",
                "for_loop_c",
                "for_loop_iter",
                "match_statement",
                "return_statement",
                "break_statement",
                "continue_statement",
                "expression_statement",
                "block",
                "struct_declaration",
                "impl_block",
                "trait_declaration",
                "enum_declaration",
                "assignment",
                "ternary",
                "logical_or",
                "logical_and",
                "equality",
                "comparison",
                "bitwise_or",
                "bitwise_and",
                "bitwise_xor",
                "shift",
                "additive",
                "multiplicative",
                "unary",
                "borrow",
                "postfix",
                "primary",
                "print",
                "abs",
                "floor",
                "ceil",
                "round",
                "sqrt",
                "pow",
                "exp",
                "log",
                "sin",
                "cos",
                "tan",
                "atan2",
                "min",
                "max",
                "clamp",
                "sign",
                "idiv",
                "rand",
                "rand_int",
                "len",
                "upper",
                "lower",
                "trim",
                "split",
                "join",
                "replace",
                "contains",
                "starts_with",
                "ends_with",
                "find",
                "chars",
                "substr",
                "char",
                "byte",
                "parse_int",
                "parse_float",
                "push",
                "pop",
                "insert",
                "remove_at",
                "index_of",
                "reverse",
                "sort",
                "sort_by",
                "filter",
                "each",
                "reduce",
                "range",
                "keys",
                "values",
                "entries",
                "has",
                "get",
                "set",
                "delete",
                "time_ms",
                "clock",
                "sleep_ms",
                "assert",
                "assert_eq",
                "assert_ne",
                "panic",
                "exit",
                "fs",
                "sys",
                "net",
                "ai",
                "forge"
            ];
            const functions = [
                "str",
                "int",
                "float",
                "repr",
                "bool",
                "type_of"
            ];
            for (const keyword of keywords) {
                const item = new vscode.CompletionItem(keyword, vscode.CompletionItemKind.Keyword);
                items.push(item);
            }
            for (const func of functions) {
                const item = new vscode.CompletionItem(func, vscode.CompletionItemKind.Function);
                item.insertText = func + "()";
                items.push(item);
            }
            return items;
        }
    }, ".");
}
function deactivate() { }
//# sourceMappingURL=extension.js.map