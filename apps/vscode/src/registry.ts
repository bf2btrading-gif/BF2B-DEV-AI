import * as vscode from 'vscode';

export function registerCommands(context: vscode.ExtensionContext) {
	// Register all BF2B commands
	vscode.commands.registerCommand('bf2b.hello', () => {
		vscode.window.showInformationMessage('Hello from BF2B-DEV-AI');
	});
}