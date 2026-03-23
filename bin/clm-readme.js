#!/usr/bin/env node

/**
 * CLM README Generator CLI
 * Generates styled README.md files for CLM Studios projects
 */

const fs = require('fs');
const path = require('path');
const { generateReadme } = require('../lib/template');

function showHelp() {
    console.log(`
CLM README Generator

Usage:
  clm-readme <project-name> <description>

Arguments:
  project-name    Name of your project
  description     Brief description of your project

Options:
  --help, -h      Show this help message

Examples:
  clm-readme "My Awesome Project" "A tool that does amazing things"
  clm-readme MyApp "Simple web application for task management"

Generated README.md will be created in the current directory.
`);
}

function main() {
    const args = process.argv.slice(2);

    // Check for help flag
    if (args.includes('--help') || args.includes('-h') || args.length === 0) {
        showHelp();
        process.exit(0);
    }

    // Validate arguments
    if (args.length < 2) {
        console.error('Error: Both project name and description are required.\n');
        showHelp();
        process.exit(1);
    }

    const projectName = args[0];
    const description = args.slice(1).join(' '); // Join remaining args as description

    try {
        // Generate README content
        const readmeContent = generateReadme(projectName, description);

        // Write to current directory
        const outputPath = path.join(process.cwd(), 'README.md');
        fs.writeFileSync(outputPath, readmeContent, 'utf8');

        console.log(`✅ README.md generated successfully!`);
        console.log(`📁 Location: ${outputPath}`);
        console.log(`🎯 Project: ${projectName}`);
    } catch (error) {
        console.error('❌ Error generating README:', error.message);
        process.exit(1);
    }
}

// Run the CLI
main();