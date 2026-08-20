import * as vscode from "vscode";
import * as path from "path";
import { LanguageClient, LanguageClientOptions, ServerOptions, TransportKind } from "vscode-languageclient/node";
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

export function activate(context: vscode.ExtensionContext) {

    const serverModule = path.join(
        context.extensionPath,
        "out",
        "server.js"
    );

    const serverOptions: ServerOptions = {
        run: {
            module: serverModule,
            transport: TransportKind.stdio
        },
        debug: {
            module: serverModule,
            transport: TransportKind.stdio
        }
    };

    const clientOptions: LanguageClientOptions = {
        documentSelector: [
            {
                scheme: "file",
                language: "plix"
            }
        ]
    };

    const client = new LanguageClient(
        "plixLanguageServer",
        "Plix Language Server",
        serverOptions,
        clientOptions
    );

    context.subscriptions.push(client);

    client.start();

    const provider = vscode.languages.registerCompletionItemProvider(
        "plix",
        
        {
            
            provideCompletionItems(document, position) {
                const text = document.getText();
                const line = document.lineAt(position).text.substring(0, position.character);
                for (const moduleName of Object.keys(stdlib)) {

    const imported = new RegExp(
        "^\\s*import\\s+" + moduleName + "\\b",
        "m"
    ).test(text);

    if (!imported)
        continue;

    if (line.endsWith(moduleName + ".")) {

        return stdlib[moduleName as keyof typeof stdlib].map(fn => {

            const item = new vscode.CompletionItem(
                fn,
                vscode.CompletionItemKind.Method
            );

            item.insertText = fn + "()";

            return item;

        });

    }

}

                const items: vscode.CompletionItem[] = [];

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
                    const item = new vscode.CompletionItem(
                        keyword,
                        vscode.CompletionItemKind.Keyword
                    );

                    items.push(item);
                }


                for (const func of functions) {
                    const item = new vscode.CompletionItem(
                        func,
                        vscode.CompletionItemKind.Function
                    );

                    item.insertText = func + "()";

                    items.push(item);
                }


                return items;
            }
        },
        "."
    );

}


export function deactivate() {}