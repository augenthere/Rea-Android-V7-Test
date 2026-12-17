# REA Android V7

> **Reverse Engineer Anything — Android Edition**
> Modular APK reverse engineering toolkit for Android devices. Fully offline — download only what you need.

---

## ⚡ Quick Start

```bash
# 1. Download core (9.9 MB)
wget https://github.com/augenthere/Rea-Android/releases/download/v7.0.0/rea-v7-core.zip
unzip rea-v7-core.zip
cd REA-V7

# 2. Install packages you need
# Minimal (APK analysis only):
sh setup-v7.sh core

# Full native analysis (Ghidra + rizin + JDKs):
sh setup-v7.sh android-tools ghidra

# Everything:
sh setup-v7.sh all

# 3. Source environment
source /data/local/tmp/androidharness/com.androidharness.app/linux/tmp/rea_port/rea-env.sh

# 4. Verify
node rea-android-ultimate/rea-repo/scripts/rea.mjs doctor --format json
```

---

## 📦 Modular Packages

| Package | Size | Provides | Required For |
|---------|------|----------|--------------|
| **core** | 9.9 MB | REA CLI, scripts, 110 tools | Everything (base) |
| **android-tools** | 60.5 MB | rizin, apktool, jadx, aapt2, JDK 21 | APK analysis, decompilation, scanning |
| **ghidra** | 380.5 MB | Ghidra 11.0 DEV + JDK 17 | Native decompilation, C pseudo-code |
| **fission** | 90.7 MB | Fission binary analysis | Firmware, ELF analysis |
| **kuna** | 34.0 MB | Kuna decompiler | Additional native analysis |
| **zword** | 29.8 MB | Zword decompiler | Additional native analysis |

**Total (all): ~605 MB** — but most users only need `core` + `android-tools` (~70 MB).

---

## 🎯 What Each Package Enables

| Feature | core | +android-tools | +ghidra |
|---------|------|----------------|---------|
| `rea.mjs doctor` | ✅ | ✅ | ✅ |
| `rea6.sh scan` (APK security) | ✅ | ✅ | ✅ |
| `rea6.sh identify` (APK info) | ✅ | ✅ | ✅ |
| `rea6.sh auto` (file detect) | ⚠️ limited | ✅ | ✅ |
| JADX decompilation | ❌ | ✅ | ✅ |
| rizin disassembly | ❌ | ✅ | ✅ |
| aapt2 (manifest/resources) | ❌ | ✅ | ✅ |
| Ghidra C decompilation | ❌ | ❌ | ✅ |
| Native binary analysis | ❌ | ⚠️ rizin only | ✅ full |

---

## 🔧 Setup Options

### Option A: Build from Source (No Extra Downloads)
```bash
sh setup-v7.sh core
cd rea-android-ultimate/rea-repo
npm ci --no-bin-links && npm run build:cached
source /data/local/tmp/.../rea_port/rea-env.sh
node scripts/rea.mjs doctor
```

### Option B: Pre-built Dist (Requires Packages)
```bash
# Download packages from GitHub Releases
sh setup-v7.sh android-tools ghidra
source /data/local/tmp/.../rea_port/rea-env.sh
node scripts/rea.mjs doctor
```

---

## 📋 Common Issues & Fixes

| Problem | Cause | Fix |
|---------|-------|-----|
| `rea.mjs` import errors | No `dist/` | Run `npm run build:cached` or download `android-tools` |
| `setup.sh` fails | No `.harness/` | Run `sh setup-v7.sh android-tools` |
| `java: not found` | No JDK | Run `sh setup-v7.sh android-tools ghidra` |
| `rizin: not found` | No android-tools | Run `sh setup-v7.sh android-tools` |
| `Ghidra analyzeHeadless` fails | No ghidra package | Run `sh setup-v7.sh ghidra` |
| `skill:identity` fail | No setup run | Run `sh setup-v7.sh core` |
| `android-shizuku` fail | No rish files | Included in core, run setup |

---

## 📁 File Structure

```
REA-V7/
├── rea-v7-core.zip          # Core (9.9 MB) - download this
├── setup-v7.sh              # Modular installer
├── scripts/                 # 23 standalone tools
├── packages/                # Package manifests
│   ├── core/
│   ├── android-tools/
│   ├── ghidra/
│   ├── fission/
│   ├── kuna/
│   └── zword/
├── ghidra/scripts/          # Ghidra Java scripts
└── rea-android-ultimate/
    ├── rea-repo/            # REA source (TypeScript)
    │   ├── src/             # Source code
    │   ├── scripts/         # CLI entry points
    │   ├── extras/          # 43 extra analysis scripts
    │   ├── dist/            # Built output (after npm run build)
    │   └── package.json
    ├── .harness/            # Toolchain (after setup-v7.sh android-tools)
    ├── rish                 # Shizuku shell
    ├── rish_shizuku.dex     # Shizuku DEX
    └── setup.sh             # Legacy wrapper
```

---

## 🔗 Download

**GitHub Releases:** https://github.com/augenthere/Rea-Android/releases/latest

| Asset | Size | SHA256 |
|-------|------|--------|
| `rea-v7-core.zip` | 9.9 MB | (see release) |
| `rea-v7-android-tools.zip` | 60.5 MB | (see release) |
| `rea-v7-ghidra.zip` | 380.5 MB | (see release) |
| `rea-v7-fission.zip` | 90.7 MB | (see release) |
| `rea-v7-kuna.zip` | 34.0 MB | (see release) |
| `rea-v7-zword.zip` | 29.8 MB | (see release) |

---

## 📜 License

MIT — see `CREDITS.txt` for upstream attributions.
