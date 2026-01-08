const vscode = require('vscode');

function activate(context) {

    vscode.workspace.registerTextDocumentContentProvider("myScheme", {
        provideTextDocumentContent(uri) {
            return "Hello, World!"
        }
    })

    vscode.commands.registerCommand("vscode-writable-text-provider.helloWorld", async () => {
        await vscode.commands.executeCommand ("vscode.open", vscode.Uri.from({ scheme: "myScheme", query: "q", path: "Hello" }))
        await vscode.commands.executeCommand("workbench.action.files.setActiveEditorWriteableInSession")
    })
}

function deactivate() { }

module.exports = {
    activate,
    deactivate
}
