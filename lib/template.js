/**
 * README template generator for CLM Studios projects
 */

function generateReadme(projectName, description) {
    const template = `# ${projectName}

${description}

## 📦 Installation

\`\`\`bash
npm install
\`\`\`

## 🚀 Usage

\`\`\`bash
npm start
\`\`\`

## 📋 Features

- Feature 1
- Feature 2
- Feature 3

## 🛠️ Development

\`\`\`bash
# Clone the repository
git clone https://github.com/clm-studios/${projectName.toLowerCase().replace(/\s+/g, '-')}.git

# Install dependencies
cd ${projectName.toLowerCase().replace(/\s+/g, '-')}
npm install

# Run in development mode
npm run dev
\`\`\`

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <strong>Built with ❤️ by <a href="https://github.com/clm-studios">CLM Studios</a></strong>
</div>
`;

    return template;
}

module.exports = { generateReadme };