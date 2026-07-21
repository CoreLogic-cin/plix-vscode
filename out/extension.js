"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = require("vscode");
function activate(context) {
    const provider = vscode.languages.registerCompletionItemProvider("plix", {
        provideCompletionItems(document, position) {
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
                "const"
            ];
            const functions = [
                ""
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