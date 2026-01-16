# Tauri + Vue 3 Template

A modern, production-ready template for building desktop applications with **Tauri**, **Vue 3**, and **TypeScript**. This template provides a minimal yet powerful starting point with essential tools and best practices built-in.

## ✨ Features

- 🚀 **Tauri 2.9** - Build smaller, faster, and more secure desktop applications
- ⚡ **Vue 3** - Progressive JavaScript framework with Composition API
- 🔷 **TypeScript** - Type safety across frontend and backend
- 🎨 **Tailwind CSS v4** - Utility-first CSS framework
- 🧩 **PrimeVue** - Rich UI component library with Aura theme
- 📦 **Vite** - Lightning-fast build tooling
- 🗂️ **Pinia** - Intuitive state management
- 🧭 **Vue Router** - Official routing solution
- 🦀 **Rust** - Powerful backend with minimal dependencies

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or later) - [Download](https://nodejs.org/)
- **Rust** (latest stable) - [Install](https://www.rust-lang.org/tools/install)
- **System Dependencies** (platform-specific):
  - **Linux**: `sudo apt install libwebkit2gtk-4.1-dev build-essential curl wget file libssl-dev libayatana-appindicator3-dev librsvg2-dev`
  - **macOS**: Xcode Command Line Tools (`xcode-select --install`)
  - **Windows**: Microsoft Visual Studio C++ Build Tools

## 🚀 Quick Start

### 1. Clone or Use This Template

```bash
git clone <your-repo-url>
cd rzem-ai-template-tauri
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run tauri:dev
```

This will:

- Start the Vite development server (frontend)
- Build the Rust backend
- Launch the Tauri application window
- Enable hot-reload for frontend changes

### 4. Build for Production

```bash
npm run tauri build
```

Installers will be created in `src-tauri/target/release/bundle/`:

- **Linux**: `.deb`, `.AppImage`
- **macOS**: `.dmg`, `.app`
- **Windows**: `.msi`, `.exe`

## 📁 Project Structure

```
rzem-ai-template-tauri/
├── src/                    # Vue 3 Frontend
│   ├── assets/             # Static assets (images, fonts, etc.)
│   ├── components/         # Reusable Vue components
│   ├── views/              # Page-level components
│   │   └── Home.vue        # Default home page
│   ├── stores/             # Pinia stores
│   │   └── store.ts        # Example store
│   ├── router/             # Vue Router configuration
│   │   └── index.ts        # Route definitions
│   ├── types/              # TypeScript type definitions
│   ├── App.vue             # Root component
│   ├── main.ts             # Application entry
│   └── style.css           # Global styles
├── src-tauri/              # Rust Backend
│   ├── src/
│   │   ├── lib.rs          # Main application logic
│   │   └── main.rs         # Binary entry point
│   ├── icons/              # Application icons
│   ├── Cargo.toml          # Rust dependencies
│   └── tauri.conf.json     # Tauri configuration
├── public/                 # Static files (copied to dist)
├── package.json            # Node.js dependencies
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── tailwind.config.ts      # Tailwind configuration
```

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (frontend only) |
| `npm run tauri:dev` | Start full Tauri app with hot-reload |
| `npm run build` | Build frontend for production |
| `npm run tauri build` | Build complete desktop application |
| `npm run preview` | Preview production build locally |

## 🧩 What's Included

### Frontend Stack

- **Vue 3** with `<script setup>` syntax
- **TypeScript** for type safety
- **Vite** for fast development and optimized builds
- **Vue Router** for navigation
- **Pinia** for state management
- **PrimeVue** UI components
- **Tailwind CSS v4** for styling
- **Lucide Vue** icons

### Backend Stack

- **Tauri 2.9** application framework
- **Rust** with minimal dependencies
- **Serde** for JSON serialization
- **env_logger** for logging

### Pre-configured Tauri Plugins

- **tauri-plugin-opener** - Open URLs and files
- **tauri-plugin-dialog** - Native dialogs

## 🎯 Usage Examples

### Adding a Tauri Command

**1. Define in `src-tauri/src/lib.rs`:**

```rust
#[tauri::command]
fn greet(name: String) -> Result<String, String> {
    Ok(format!("Hello, {}!", name))
}
```

**2. Register the command:**

```rust
.invoke_handler(tauri::generate_handler![greet])
```

**3. Call from Vue component:**

```vue
<script setup lang="ts">
import { invoke } from '@tauri-apps/api/core';

const greeting = ref('');

async function handleGreet() {
  greeting.value = await invoke<string>('greet', { name: 'World' });
}
</script>
```

### Using Tauri Plugins

**File Dialog:**

```typescript
import { open } from '@tauri-apps/plugin-dialog';

const selected = await open({
  multiple: false,
  filters: [{
    name: 'Image',
    extensions: ['png', 'jpg', 'jpeg']
  }]
});
```

**Open URL:**

```typescript
import { open } from '@tauri-apps/plugin-opener';

await open('https://example.com');
```

### State Management with Pinia

```typescript
// stores/counter.ts
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0);

  function increment() {
    count.value++;
  }

  return { count, increment };
});
```

```vue
<!-- In a component -->
<script setup lang="ts">
import { useCounterStore } from '@/stores/counter';

const store = useCounterStore();
</script>

<template>
  <div>
    <p>Count: {{ store.count }}</p>
    <button @click="store.increment()">Increment</button>
  </div>
</template>
```

## 🎨 Styling

This template uses a hybrid approach:

- **Tailwind CSS** for utility classes and custom styling
- **PrimeVue components** for complex UI elements
- **Aura theme** with customizable colors

### Customizing Colors

Edit `src/main.ts` to change PrimeVue theme colors:

```typescript
const AuraPlus = definePreset(Aura, {
  semantic: {
    primary: {
      // Change primary color palette
      500: '{purple.500}',  // Main color
      600: '{purple.600}',  // Hover
      // ... other shades
    }
  }
});
```

Edit `tailwind.config.ts` for Tailwind customization:

```typescript
export default {
  theme: {
    extend: {
      colors: {
        brand: '#6366f1',
      }
    }
  }
}
```

## 📦 Adding More Dependencies

### Frontend Packages

```bash
npm install <package-name>
```

Common additions:

- `axios` - HTTP client
- `date-fns` - Date utilities
- `zod` - Schema validation
- `@vueuse/core` - Vue composition utilities (already included)

### Backend Crates

Add to `src-tauri/Cargo.toml`:

```toml
[dependencies]
tokio = { version = "1", features = ["full"] }
serde_json = "1"
```

### Tauri Plugins

Browse available plugins: [tauri.app/plugin](https://v2.tauri.app/plugin/)

```bash
npm install @tauri-apps/plugin-<name>
```

Add to `src-tauri/Cargo.toml`:

```toml
tauri-plugin-<name> = "2.x"
```

Register in `src-tauri/src/lib.rs`:

```rust
.plugin(tauri_plugin_<name>::init())
```

## 🔒 Security

Tauri provides excellent security by default:

- Content Security Policy (CSP) enabled
- Only explicitly allowed APIs are accessible
- Rust backend prevents many common vulnerabilities
- No Node.js runtime in production (smaller attack surface)

**Important:** Review `src-tauri/tauri.conf.json` security settings before deployment.

## 📱 Cross-Platform Support

This template builds for:

- **Windows** (7, 10, 11)
- **macOS** (10.15+)
- **Linux** (various distributions)

Platform-specific features can be handled with:

```typescript
import { platform } from '@tauri-apps/plugin-os';

const currentPlatform = await platform();
// Returns: 'linux', 'macos', 'windows', etc.
```

## 🐛 Troubleshooting

### Build Errors

**"Rust not found":**

```bash
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
```

**"WebKit2GTK not found" (Linux):**

```bash
sudo apt install libwebkit2gtk-4.1-dev
```

**Clear build cache:**

```bash
cd src-tauri && cargo clean
rm -rf node_modules && npm install
```

### Development Issues

**Hot reload not working:**

- Check Vite dev server is running (<http://localhost:5173>)
- Rust changes require full app restart
- Frontend changes should hot-reload automatically

**TypeScript errors:**

```bash
npm run build  # Check all type errors
```

## 📝 Customization Checklist

Before starting your project:

- [ ] Update `package.json` (name, description, author, repository)
- [ ] Update `src-tauri/Cargo.toml` (name, description, authors)
- [ ] Update `src-tauri/tauri.conf.json` (identifier, productName, version)
- [ ] Replace app icons in `src-tauri/icons/`
- [ ] Configure window size/title in `tauri.conf.json`
- [ ] Update this README with your project details
- [ ] Choose a license and add LICENSE file
- [ ] Update PrimeVue theme colors if needed
- [ ] Configure Tailwind theme colors

## 📚 Learn More

- [Tauri Documentation](https://v2.tauri.app/)
- [Vue 3 Documentation](https://vuejs.org/)
- [Vite Documentation](https://vite.dev/)
- [PrimeVue Documentation](https://primevue.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Pinia Documentation](https://pinia.vuejs.org/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This template is open source. Choose your license and add a LICENSE file.

---

**Happy Building! 🚀**

Built with ❤️ using Tauri + Vue 3
