# ObjectHub Template

A reusable, mobile-first catalog template built with React, TypeScript and Vite.

ObjectHub is designed to provide a customizable foundation for building Progressive Web Applications (PWAs) dedicated to showcasing and organizing objects across different domains.

![Status](https://img.shields.io/badge/Status-In%20Development-orange)
![React](https://img.shields.io/badge/React-20232A?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Copyright](https://img.shields.io/badge/Copyright-All%20Rights%20Reserved-red)

## Overview

ObjectHub aims to provide a generic and reusable foundation for creating modern object catalogs without being tied to a specific business domain.

Potential use cases include:

- Arts and crafts supplies
- Connected devices
- Home decoration
- Tools and equipment
- Personal collections
- Product showcases

ObjectHub is intended for browsing and discovering objects rather than selling products.

## Project Goals

- Mobile-first user experience
- iOS-inspired interface
- Glassmorphism design system
- Reusable and customizable components
- Separation between UI components and business logic
- Configurable application identity
- Cross-platform compatibility
- Accessibility and performance
- Maintainability and scalability

## Roadmap

### Project Foundation

- [x] React and TypeScript initialization
- [x] Vite configuration
- [x] ESLint and Prettier configuration
- [x] Cross-platform development configuration
- [x] Tailwind CSS integration
- [x] Lucide React integration

### Design System

- [x] CSS design tokens
- [x] Tailwind CSS semantic utilities
- [x] Light and dark themes
- [x] Theme management
- [x] Early theme initialization
- [x] AppBackground component
- [x] GlassCard component
- [x] Button component
- [x] IconButton component
- [x] ThemeSwitcher component
- [ ] FilterChip component
- [ ] SearchBar component
- [ ] AppLayout component
- [ ] BottomNavigation component
- [ ] BottomSheet component
- [ ] Responsive application layouts
- [ ] Design system accessibility and performance review

### Catalog Features

- [ ] Catalog browsing
- [ ] Object details
- [ ] Categories
- [ ] Collections
- [ ] Search and filtering
- [ ] Favorites
- [ ] Configurable application settings

### Progressive Web Application

- [ ] Web App Manifest
- [ ] Service Worker
- [ ] Application installation
- [ ] Offline support

### Quality and Documentation

- [ ] Unit tests
- [ ] Component tests
- [ ] End-to-end tests
- [ ] Automated accessibility tests
- [ ] Continuous integration
- [ ] Component documentation
- [ ] Version 1.0.0 release

## Technology Stack

### Core Technologies

- React
- TypeScript
- Vite
- HTML5
- CSS3
- Tailwind CSS 4
- Lucide React

### Development Tools

- Node.js
- npm
- ESLint
- Prettier
- Git
- EditorConfig

### Technologies Under Consideration

The following technologies may be introduced based on project requirements:

- React Router
- Vitest
- Playwright
- Storybook
- GitHub Actions

Additional dependencies are introduced only when justified by an identified requirement.

## Design System

ObjectHub provides a customizable design system inspired by modern iOS interfaces and Glassmorphism.

The design system is built around semantic CSS custom properties, reusable components and Tailwind CSS utilities.

### Design Principles

- Mobile-first layouts
- Translucent surfaces
- Soft shadows and subtle borders
- Rounded components
- Semantic color palettes
- Consistent typography and spacing
- Accessible interactive controls
- Reduced motion support

### Design Tokens

Design tokens are defined using CSS custom properties with the `--oh-` prefix.

| File                    | Responsibility                          |
| ----------------------- | --------------------------------------- |
| `src/styles/tokens.css` | Shared design tokens                    |
| `src/styles/themes.css` | Light and dark theme values             |
| `src/styles/global.css` | Global styles and accessibility         |
| `src/index.css`         | Tailwind CSS imports and token mappings |

Components consume semantic styling utilities rather than hardcoded brand colors.

Examples include:

- `bg-primary`
- `text-on-primary`
- `bg-background`
- `text-foreground`
- `bg-glass`
- `rounded-card`
- `shadow-glass`

### Available Components

| Component       | Category      | Description                              |
| --------------- | ------------- | ---------------------------------------- |
| `AppBackground` | Layout        | Application background and ambient glows |
| `GlassCard`     | UI            | Reusable translucent surface             |
| `Button`        | UI            | Accessible and customizable button       |
| `IconButton`    | UI            | Circular button for icon-based actions   |
| `ThemeSwitcher` | Theme feature | Accessible appearance selector           |

Components are designed to remain reusable, maintainable and independent of business-specific logic wherever applicable.

## Theme Management

ObjectHub supports three appearance modes:

- **Light** — Always use the light theme.
- **Dark** — Always use the dark theme.
- **System** — Follow the operating system appearance preference.

The theme management system uses React Context and native browser APIs.

### Features

- Global theme management through React Context
- User preference persistence through localStorage
- System appearance detection through matchMedia
- Real-time system appearance synchronization
- Semantic CSS design tokens
- Accessible theme selection
- Early theme initialization to reduce startup flashes
- Graceful fallback when localStorage is unavailable

Theme preferences and resolved themes are handled separately.

The appearance can be changed through the `ThemeSwitcher` component or the `useTheme` hook.

## Project Architecture

The project follows a feature-oriented architecture combined with reusable UI and layout components.

```text
src/
├── assets/
├── components/
│   ├── layout/
│   │   └── AppBackground/
│   │       └── AppBackground.tsx
│   └── ui/
│       ├── Button/
│       │   └── Button.tsx
│       ├── GlassCard/
│       │   └── GlassCard.tsx
│       └── IconButton/
│           └── IconButton.tsx
├── features/
│   └── theme/
│       ├── ThemeSwitcher/
│       │   └── ThemeSwitcher.tsx
│       ├── ThemeContext.ts
│       ├── ThemeProvider.tsx
│       ├── theme.types.ts
│       ├── theme.utils.ts
│       └── useTheme.ts
├── styles/
│   ├── global.css
│   ├── themes.css
│   └── tokens.css
├── App.tsx
├── index.css
└── main.tsx
```

### Responsibilities

- `assets/` — Application assets.
- `components/ui/` — Reusable, business-independent UI components.
- `components/layout/` — Application layout components.
- `features/` — Feature-specific logic and components.
- `styles/` — Design tokens, themes and global styles.

The architecture evolves progressively according to project requirements.

## Getting Started

### Prerequisites

- Node.js 22.24.0
- npm
- Git

The recommended Node.js version is defined in the `.nvmrc` file.

### Installation

The following instructions are intended for the project maintainer and authorized developers.

Navigate to the project directory.

If you are using NVM, select the recommended Node.js version:

```bash
nvm use
```

Install the project dependencies:

```bash
npm ci
```

### Development

Start the development server:

```bash
npm run dev
```

Open the URL displayed in your terminal.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Available Scripts

| Command                | Description                        |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | Start the development server       |
| `npm run build`        | Create the production build        |
| `npm run preview`      | Preview the production build       |
| `npm run lint`         | Run ESLint                         |
| `npm run format`       | Format project files with Prettier |
| `npm run format:check` | Check code formatting              |

## Development Principles

ObjectHub follows established software engineering principles:

- SOLID
- DRY — Don't Repeat Yourself
- KISS — Keep It Simple
- YAGNI — You Aren't Gonna Need It
- Separation of Concerns
- Composition over Inheritance
- Security by Design
- Accessibility by Design

The project prioritizes simplicity, readability, maintainability and reusable components.

### Quality Guidelines

Each component should be reviewed for:

- TypeScript type safety
- Code readability and maintainability
- Mobile responsiveness
- Light and dark theme compatibility
- Keyboard navigation
- Accessible names and states
- Color contrast
- Reduced motion support
- Formatting and linting
- Successful production build

## Customization

ObjectHub is designed to become a configurable template.

### Currently Supported

- Semantic color palettes
- Light and dark themes
- Typography through design tokens
- Component styling through design tokens

### Planned Customization

- Application name and branding
- Navigation
- Catalog features
- Object categories
- Data sources
- PWA configuration

## Project Status

ObjectHub is currently under active development.

The project is currently focused on building its design system and reusable UI foundations.

Catalog features and PWA capabilities are not yet implemented.

The architecture, features and public interfaces may change before the first stable release.

## Copyright and Licensing

Copyright © 2026 RoronoaSZ. All rights reserved.

ObjectHub Template is currently under active development and is not distributed under an open-source license.

This repository is publicly available for informational, educational and portfolio purposes.

Except as permitted by applicable law or the GitHub Terms of Service, no permission is granted to reproduce, modify, redistribute, reuse or commercially exploit the original source code, design or documentation without prior written authorization from the copyright holder.

The author reserves the right to release this project under an open-source or commercial license in the future.

Third-party dependencies and resources remain subject to their respective licenses.
