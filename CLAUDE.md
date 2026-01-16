# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a **Tauri + Vue 3 template** for building modern desktop applications with a Rust backend and Vue frontend. It provides a minimal, production-ready starting point with essential dependencies and common tools pre-configured.

## Tech Stack

### Frontend

- **Vue 3** - Composition API with `<script setup>`
- **TypeScript** - Type safety throughout
- **Vite** - Fast build tooling
- **Vue Router** - Client-side routing
- **Pinia** - State management
- **PrimeVue** - UI component library with Aura theme
- **Tailwind CSS v4** - Utility-first styling

### Backend

- **Tauri 2.9** - Modern desktop application framework
- **Rust** - Systems programming language
- **Serde** - JSON serialization/deserialization for Tauri commands

### Tauri Plugins Included

- `tauri-plugin-opener` - Open URLs and files with default system applications
- `tauri-plugin-dialog` - Native file dialogs and message boxes

## Project Structure

```
rzem-ai-template-tauri/
├── src/                          # Vue 3 frontend
│   ├── components/               # Reusable Vue components
│   ├── views/                    # Page-level components
│   │   └── Home.vue              # Default home view
│   ├── stores/                   # Pinia state stores
│   │   └── store.ts              # Example store
│   ├── router/                   # Vue Router configuration
│   │   └── index.ts              # Route definitions
│   ├── types/                    # TypeScript type definitions
│   │   └── schema.ts             # Shared types
│   ├── App.vue                   # Root component
│   ├── main.ts                   # Application entry point
│   ├── style.css                 # Global styles + Tailwind imports
│   └── vite-env.d.ts             # Vite type declarations
├── src-tauri/                    # Rust backend
│   ├── src/
│   │   ├── lib.rs                # Main Tauri application setup
│   │   └── main.rs               # Binary entry point
│   ├── Cargo.toml                # Rust dependencies
│   ├── tauri.conf.json           # Tauri configuration
│   └── build.rs                  # Build script
├── package.json                  # Node.js dependencies and scripts
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite configuration
├── tailwind.config.ts            # Tailwind CSS configuration
├── CLAUDE.md                     # This file
└── README.md                     # User-facing documentation
```

## Development Workflow

### Starting Development

```bash
npm run tauri:dev
```

This starts the Vite dev server and launches the Tauri application with hot-reload.

### Building for Production

```bash
npm run build          # Build frontend
npm run tauri build    # Build entire application
```

### Frontend Only Development

```bash
npm run dev            # Run Vite dev server without Tauri
```

## Adding Tauri Commands

To add new Rust functions callable from the frontend:

1. **Define the command in `src-tauri/src/lib.rs`:**

   ```rust
   #[tauri::command]
   fn greet(name: String) -> String {
       format!("Hello, {}!", name)
   }
   ```

2. **Register it in the `invoke_handler`:**

   ```rust
   .invoke_handler(tauri::generate_handler![greet])
   ```

3. **Call from frontend:**

   ```typescript
   import { invoke } from '@tauri-apps/api/core';

   const greeting = await invoke<string>('greet', { name: 'World' });
   ```

## Styling Approach

The template uses a hybrid approach:

- **Tailwind CSS** for utility classes and custom styling
- **PrimeVue components** for complex UI elements (dialogs, tables, forms)
- **PrimeVue Aura theme** configured with blue primary color

Tailwind is configured with the `@tailwindcss/vite` plugin for optimal performance.

## Configuration Files

### Tauri Configuration (`src-tauri/tauri.conf.json`)

- App metadata (name, version, description)
- Window configuration (size, decorations, title)
- Security settings (CSP, allowed APIs)
- Build settings (bundle identifier, targets)

### Vite Configuration (`vite.config.ts`)

- Tauri plugin integration
- Vue plugin setup
- Path aliases
- Build optimizations

## Common Patterns

### State Management with Pinia

```typescript
// stores/myStore.ts
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useMyStore = defineStore('myStore', () => {
  const count = ref(0);
  const increment = () => count.value++;

  return { count, increment };
});
```

### Vue Router Navigation

```typescript
// In a component
import { useRouter } from 'vue-router';

const router = useRouter();
router.push('/about');
```

### Using Tauri Plugins

```typescript
// File dialog
import { open } from '@tauri-apps/plugin-dialog';

const file = await open({
  multiple: false,
  filters: [{ name: 'Images', extensions: ['png', 'jpg', 'jpeg'] }]
});

// Open URL
import { open as openUrl } from '@tauri-apps/plugin-opener';

await openUrl('https://example.com');
```

## Dependencies Philosophy

This template follows a **minimal dependencies** approach:

- Only essential production dependencies included
- Common utilities (lodash, date libraries, etc.) should be added per-project
- Avoid unnecessary abstractions in the template
- Keep Rust dependencies minimal to reduce compile times

## Adding More Tauri Plugins

Browse available plugins at [tauri.app/plugin](https://v2.tauri.app/plugin/):

```bash
npm install @tauri-apps/plugin-<name>
```

Add to `src-tauri/Cargo.toml`:

```toml
tauri-plugin-<name> = "2.x"
```

Initialize in `src-tauri/src/lib.rs`:

```rust
.plugin(tauri_plugin_<name>::init())
```

## Best Practices

1. **Type Safety**: Use TypeScript interfaces for all Tauri command parameters and return types
2. **Error Handling**: Tauri commands should return `Result<T, String>` for proper error propagation
3. **Security**: Never disable Tauri's CSP or security features without understanding implications
4. **Performance**: Keep Tauri commands lightweight; use async for I/O operations
5. **State**: Frontend state in Pinia, backend state in Rust (use Tauri's state management if needed)

## Troubleshooting

### Build Issues

- Ensure Rust is installed: `rustc --version`
- Ensure Node.js is installed: `node --version`
- Clear build cache: `cargo clean` in `src-tauri/`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`

### Hot Reload Not Working

- Check that Vite dev server is running (port 5173 by default)
- Verify `tauri.conf.json` points to correct dev URL
- Frontend changes hot-reload instantly; Rust changes require app restart

### Type Errors

- Run `npm run build` to check TypeScript errors
- Ensure `@tauri-apps/api` types are installed
- Check `tsconfig.json` includes necessary paths

## Customization Checklist

When using this template for a new project:

- [ ] Update `package.json` name, description, author
- [ ] Update `src-tauri/Cargo.toml` name, description, authors
- [ ] Update `src-tauri/tauri.conf.json` identifier, productName
- [ ] Change default window title and size in `tauri.conf.json`
- [ ] Replace favicon and app icons in `src-tauri/icons/`
- [ ] Update `README.md` with project-specific information
- [ ] Remove this `CLAUDE.md` or update it for your project needs
- [ ] Update PrimeVue theme colors in `src/main.ts` if needed
- [ ] Configure Tailwind theme in `tailwind.config.ts`
