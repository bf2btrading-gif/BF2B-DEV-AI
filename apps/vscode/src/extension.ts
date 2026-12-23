import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	console.log('BF2B-DEV-AI extension activated');
	
	// Register command
	let disposable = vscode.commands.registerCommand('bf2b.hello', () => {
		vscode.window.showInformationMessage('Hello from BF2B-DEV-AI!');
	});

	context.subscriptions.push(disposable);
}

export function deactivate() {}