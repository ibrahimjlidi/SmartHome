# Contributing to Smart Home IoT Platform

Thank you for your interest in contributing to the Smart Home IoT Platform! Here's how you can help.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/yourusername/smart-home.git
   cd smart-home
   ```

3. **Create a feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```

4. **Set up the development environment** following README.md

## Making Changes

### Code Style Guidelines

- Use consistent indentation (2 spaces for JavaScript)
- Use meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

### Commit Messages

Write clear, descriptive commit messages:
```
Add door control functionality

- Add 3 door devices (front, garage, bedroom)
- Implement door toggle in FloorPlan component
- Update backend to handle door state changes
```

## Testing Your Changes

1. **Test locally** before submitting:
   ```bash
   npm run dev  # Frontend
   node src/server.js  # Backend
   ```

2. **Test all features** you modified:
   - Floor Plan functionality
   - Device controls
   - Real-time updates
   - Energy tracking
   - Alerts and automations

## Submitting Changes

1. **Push to your fork**:
   ```bash
   git push origin feature/amazing-feature
   ```

2. **Create a Pull Request** on GitHub with:
   - Clear description of changes
   - Reference to related issues
   - Screenshots for UI changes
   - Test instructions

## Types of Contributions

### 🐛 Bug Fixes
- Clearly describe the bug
- Include steps to reproduce
- Explain your fix

### ✨ New Features
- Describe the feature and its benefits
- Consider backward compatibility
- Update documentation

### 📚 Documentation
- Fix typos and improve clarity
- Add examples and usage guides
- Keep README.md updated

### 🎨 UI/UX Improvements
- Include before/after screenshots
- Explain the improvements
- Test across different browsers

## Code Review Process

1. Maintainers will review your PR
2. Make requested changes if any
3. Once approved, your PR will be merged
4. Your contribution will be acknowledged!

## Questions?

- Check existing issues and discussions
- Open a new issue for bugs or features
- Ask for clarification in your PR

## License

By contributing, you agree that your contributions will be licensed under the project's MIT License.

---

Happy coding! 🚀
