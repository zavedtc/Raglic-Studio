<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/branding/logo/mark-on-dark.svg" />
    <img src="assets/branding/logo/mark.svg" alt="Raglic Studio logo" width="120" height="120" />
  </picture>
</p>

<h1 align="center">Raglic Studio</h1>

<p align="center"><em>Made by Raglic</em></p>

<p align="center">
  <strong>Raglic Studio is a free, private, offline AI studio that runs on your own computer. Generate images with Stable Diffusion, chat with local LLMs through llama.cpp, transcribe speech with Whisper and turn text into natural voice with Kokoro, all in one app. No cloud, no account and no tracking, on macOS (Apple Silicon), Windows and Linux.</strong>
</p>

<p align="center">
  Local AI &middot; offline AI image generator &middot; local LLM chat &middot; speech to text &middot; text to speech &middot; GGUF models &middot; GPU and NPU acceleration
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Offline-100%25-green?style=for-the-badge&logo=offline" alt="100% Offline" />
  <img src="https://img.shields.io/badge/Platform-Windows%20%7C%20Linux%20%7C%20macOS-blue?style=for-the-badge" alt="Platforms" />
  <img src="https://img.shields.io/badge/License-Raglic-orange?style=for-the-badge" alt="License" />
</p>

---

## <a id="screenshots"></a>Screenshots

<p align="center">
  <img src="docs/screenshots/studio.jpg" alt="The Raglic Studio home screen" width="900" />
  <br />
  <sub><strong>Studio:</strong> everything in one place, with your recent images and machine status</sub>
</p>

<p align="center">
  <img src="docs/screenshots/chat.jpg" alt="Offline chat with a local LLM" width="900" />
  <br />
  <sub><strong>Chat</strong> with local LLMs, fully offline</sub>
</p>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/images.jpg" alt="Image generation with Stable Diffusion" />
      <br /><sub><strong>Images:</strong> Stable Diffusion generation and gallery</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/transcribe.jpg" alt="Speech to text with Whisper" />
      <br /><sub><strong>Transcribe:</strong> speech to text with Whisper</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/screenshots/voice.jpg" alt="Text to speech with Kokoro" />
      <br /><sub><strong>Voice:</strong> natural text to speech with Kokoro</sub>
    </td>
    <td width="50%" align="center">
      <img src="docs/screenshots/models.jpg" alt="Built-in model manager" />
      <br /><sub><strong>Models:</strong> browse and download models in one click</sub>
    </td>
  </tr>
</table>

---


## Table of Contents
* [Screenshots](#screenshots)
* [What is Raglic Studio?](#what-is-raglic-studio)
* [Key features](#key-features)
* [How it works](#workspace-architecture)
* [Supported Models](#supported-models)
* [Folder layout](#folder-architecture)
* [Getting Started](#getting-started)
  * [Windows Setup](#windows-setup)
  * [Linux Setup](#linux-setup)
  * [macOS Setup](#macos-setup)
* [Hardware support](#hardware-compatibility-acceleration)
* [Troubleshooting](#troubleshooting-faq)
* [Building from source](#building-from-source)
* [License and credits](#licensing)

---

## <a id="what-is-raglic-studio"></a>What is Raglic Studio?

Raglic Studio is an AI studio that runs entirely on your own computer. You can make images, chat with a language model, turn speech into text and turn text into speech, all from one window. Nothing is sent to the cloud, and you do not need an account.

It brings four tools together:

1. **Images.** Describe a picture and Stable Diffusion draws it. It works with `.safetensors`, `.gguf` and `.ckpt` model files.
2. **Chat.** Talk privately with an open-source language model in GGUF format, powered by `llama.cpp`. You can attach files and search the web if you choose.
3. **Transcribe.** Record or upload audio and get the text back, using `whisper.cpp`.
4. **Voice.** Type text and hear it read aloud in a natural voice, using the Kokoro-82M model.

Everything is stored in the project folder, so your prompts, files and results stay with you.

---

## <a id="key-features"></a>Key features

- **Private and offline.** Models run on your machine. There is no telemetry, no cloud logging and no API key.
- **Self-contained.** The runtime, models and graphics engines live in the project folder. Nothing is installed system-wide.
- **Picks the right acceleration.** It detects your hardware and uses CUDA (NVIDIA), ROCm (AMD), Vulkan (Intel, AMD, NVIDIA), Metal (Mac) or OpenVINO (Intel NPU).
- **A home screen and quick jump.** The Studio screen shows what is loaded, your recent images and chats, and your memory use. Press `Ctrl/Cmd + K` to jump to any tool, open a chat or change the theme.
- **Eight themes.** Raglic Light and Raglic Dark, plus Nord, Sakura, Dracula, Cyberpunk, Forest and OLED.
- **A web address for every screen.** Pages such as `/images`, `/chat`, `/voice`, `/transcribe`, `/models` and `/settings` can be bookmarked and survive a reload.
- **A built-in model manager.** Paste a Hugging Face link to download a model, or import files you already have. Each model shows whether it fits your computer.
- **A live performance monitor.** Watch CPU, memory, GPU and video memory use while you work.
- **A gallery for your images.** Each image is saved together with its prompt and settings.

---

## <a id="workspace-architecture"></a>How it works

Large models need a lot of memory, so the image and chat engines do not run at the same time by default. You switch between them inside the app, and only the one you are using is loaded.

- **Images** use a dedicated `stable-diffusion.cpp` engine. Model files go in `app/models/`.
- **Chat** uses a `llama.cpp` server. Model files (`.gguf`) go in `app/llm-models/`. A small Qwen2.5 Coder starter model can be downloaded from the Chat screen.
- **Transcribe** runs a local `whisper-cli` process that converts speech to text.
- **Voice** uses `kokoro-js` on the local server to read text aloud.

---

## <a id="supported-models"></a>Supported Models

The app is designed around single-file local models that can be loaded directly by the bundled backend engines.

### Image generation

| Model type | Supported | Put files in | Notes |
| :--- | :--- | :--- | :--- |
| Stable Diffusion 1.5 checkpoints | Yes | `app/models/` | Best compatibility. Use `.safetensors` or `.ckpt` files. |
| SDXL checkpoints | Yes | `app/models/` | Supported as single-file checkpoints. Requires more RAM/VRAM than SD 1.5. |
| Single-file SD/SDXL GGUF checkpoints | Limited | `app/models/` | Only complete single-file checkpoints are supported. |
| OpenVINO image model folders | Intel NPU only | `app/openvino-models/` | Download from the Model Manager after running the OpenVINO setup. |
| CoreML image models | Apple Silicon only | `app/models/` | Requires macOS on Apple Silicon and the CoreML setup path. |
| Flux, HiDream, Hunyuan, Wan, Qwen Image, Z-Image workflows | No | N/A | These usually require separate diffusion, VAE, and text encoder files and are not one-click checkpoint loads in this app. |
| LoRA, ControlNet, VAE-only, text-encoder-only, or diffusion-only files | No | N/A | Companion files are not loaded as standalone image models. |

Known-good image models available from the Model Manager:

| Name | Filename | Type | Approx. size | Recommended use |
| :--- | :--- | :--- | :--- | :--- |
| Juggernaut XL v9 Lightning | `Juggernaut_RunDiffusionPhoto2_Lightning_4Steps.safetensors` | SDXL | 7.1 GB | High-quality photorealism on mid/high tier machines. |
| DreamShaper XL Lightning | `DreamShaperXL_Lightning.safetensors` | SDXL | 6.9 GB | General SDXL images, fantasy, renders, and illustration. |
| DreamShaper 8 | `DreamShaper_8_pruned.safetensors` | SD 1.5 | 2.1 GB | Faster, lower-memory image generation. |
| CyberRealistic V8 | `CyberRealistic_V8_FP16.safetensors` | SD 1.5 | 2.0 GB | Realistic SD 1.5 images and lower-memory systems. |
| Rev Animated | `rev-animated-v1-2-2.safetensors` | SD 1.5 | 2.0 GB | Stylized/anime SD 1.5 images. |
| LCM DreamShaper OpenVINO | `OpenVINO/LCM_Dreamshaper_v7-fp16-ov` | OpenVINO | 2.7 GB | Intel Core Ultra NPU test model. |

### Text, speech, and TTS

| Workspace | Supported model files | Put files in | Notes |
| :--- | :--- | :--- | :--- |
| Text Chat | `.gguf` llama.cpp models | `app/llm-models/` | Use single-file GGUF chat/instruct models. Vision models may also require a matching `mmproj` file. |
| Speech-to-Text | whisper.cpp `.bin` models | `app/speech-models/` | Use Whisper GGML/whisper.cpp model files. |
| Text-to-Speech | Kokoro `.json` manifests and model assets | `app/tts-models/` / `app/tts-runtime/` | Use the built-in Kokoro setup and Model Manager entries. |

> [!NOTE]
> Linux release binaries are built for Ubuntu 24.04-era systems and require `glibc 2.38+` plus `GLIBCXX_3.4.32+`. On older Ubuntu/Debian VMs, a model such as CyberRealistic may be valid but the backend can still fail before loading it. Upgrade the VM OS or build the backend from source.

---

## <a id="folder-architecture"></a>Folder layout

```
Raglic-Studio/
├── windows.bat                # Windows Launcher (Double-click entrypoint)
├── linux.sh                   # Linux Launcher (Terminal entrypoint)
├── mac.sh                     # macOS Launcher (Terminal entrypoint)
├── LICENSE                    # Raglic License (personal use)
├── .gitignore                 # Excludes models and output images from version control
├── README.md                  # Project documentation
├── scripts/
│   ├── setup/                 # Platform setup and backend installers
│   ├── reset/                 # Clean install & environment repair
│   ├── server/                # UI web server and backend lifecycle manager
│   ├── workers/               # Local worker processes
│   ├── build/                 # Optional source build helpers
│   └── config/                # Runtime configuration catalogs
└── app/
    ├── frontend/              # UI source code (Vite + React)
    ├── models/                # Place image weights here (.safetensors, .gguf, .ckpt)
    ├── llm-models/            # Place text GGUF weights here
    └── outputs/               # Saved images and parameters metadata
```

---

## <a id="getting-started"></a>Getting started

You need a modern web browser. Pick your system below. The first launch downloads what it needs and can take a few minutes.

### Windows Setup

1. **Launch.** Double-click **`windows.bat`**.
   > [!NOTE]
   > On the first run, the script downloads a portable copy of Node.js and sets up the graphics engines for your computer.
2. **Add a model.** Copy a `.safetensors`, `.gguf` or `.ckpt` file into `app/models/`, or download one from the **Models** screen.
3. **Start creating.** Open `http://localhost:1420` in your browser, pick your model and write a prompt.

### Linux Setup

1. **Make the launcher runnable.** Open a terminal in the project folder and run:
   ```bash
   chmod +x linux.sh
   ```
2. **Launch.** Run **`./linux.sh`**.
   - **NVIDIA GPU:** you are asked whether to set up the faster **CUDA** engine. It downloads a prebuilt one, or builds it from source if that is not possible.
   - **AMD Radeon GPU:** run **`./linux.sh --max-perf`** to add the ROCm engine (about 1.3 GB).
   - **Intel Core Ultra NPU:** run **`./linux.sh --setup-openvino`** to set up NPU support. This needs the Intel Linux NPU driver.
3. **Add a model.** Copy a model file into `app/models/`, or download one from the **Models** screen.
4. **Start creating.** Open `http://localhost:1420` in your browser.

### macOS Setup

1. **Make the launcher runnable.** Open a terminal in the project folder and run:
   ```bash
   chmod +x mac.sh
   ```
2. **Launch.** Run **`./mac.sh`**.
   > [!IMPORTANT]
   > The macOS engine is built for **Apple Silicon (M1 or newer)** and uses **Metal** for GPU speed. Intel Macs are not supported.
3. **Add a model.** Copy a model file into `app/models/`, or download one from the **Models** screen.
4. **Start creating.** Open `http://localhost:1420` in your browser.

---

## <a id="hardware-compatibility-acceleration"></a>Hardware support

### Windows

| GPU Vendor | Tech | Status | Notes |
| :--- | :--- | :--- | :--- |
| **Nvidia** | CUDA | Native | Maps `sd-cuda.exe` with Nvidia SDK 12 optimizations. |
| **AMD Radeon** | Vulkan | Native | Maps `sd-vulkan.exe` with Vulkan API acceleration. |
| **Intel Arc** | Vulkan | Native | Maps `sd-vulkan.exe` for Intel hardware. |
| **Integrated / None** | CPU | Fallback | Runs on logical CPU threads (slow). |

### Linux

| GPU Vendor | Primary | Fallback | Notes |
| :--- | :--- | :--- | :--- |
| **NVIDIA** | CUDA / Vulkan | Vulkan / CPU | Auto-detects NVIDIA. Prompt-driven CUDA setup downloads prebuilt or compiles from source. Falls back to Vulkan for GTX. |
| **AMD Radeon** | ROCm | Vulkan | ROCm provides best AMD performance when host ROCm drivers are available. |
| **Intel Arc / integrated** | Vulkan | CPU | Cross-vendor Vulkan support. |
| **Intel Core Ultra NPU** | OpenVINO NPU | CPU | Requires the Intel Linux NPU driver, kernel 6.6+, Python 3, and `./linux.sh --setup-openvino`. |
| **Integrated / None** | CPU | — | Runs on logical CPU threads (slow). |

### macOS

| Hardware | Primary | Fallback | Notes |
| :--- | :--- | :--- | :--- |
| **Apple Silicon (M1 or newer)** | Metal | CPU | Uses the official Darwin arm64 stable-diffusion.cpp backend. |

> [!IMPORTANT]
> **System Requirements & Notes:**
> - **64-bit Windows 10 or Windows 11** is required for the portable Node.js 22 runtime used by the Windows launcher.
> - **glibc 2.38 or newer** is required for the prebuilt Linux backends (Ubuntu 24.04, Fedora 40+, etc.). The setup script will warn you if your glibc is older.
> - **Linux runtime libraries:** The prebuilt backends require `libgomp.so.1`; Vulkan additionally requires `libvulkan.so.1` and a working GPU driver. The setup script now checks these before installing a backend and prints the exact distro package command when one is missing.
> - **Linux OpenVINO NPU:** Intel Core Ultra, x86_64 Linux, kernel 6.6+, a working `/dev/accel/accel0` device, Python 3 with `venv`, and the Intel Linux NPU driver are required.

---

## <a id="troubleshooting-faq"></a>Troubleshooting

<details>
  <summary><strong>A build fails, or you want a clean start</strong></summary>
  <p>Run <code>scripts/reset/reset.ps1</code> (Windows) or <code>scripts/reset/reset.sh</code> (Linux and macOS). This clears temporary build and package caches. Your models and generated images are kept.</p>
</details>

<details>
  <summary><strong>Linux backends fail to start with <code>GLIBC_2.38 not found</code></strong></summary>
  <p>The prebuilt binaries require glibc 2.38+ (e.g. Ubuntu 24.04). If your distribution uses an older glibc version, you can upgrade your operating system or compile the backend from source (see the <a href="#building-from-source">Building From Source</a> guide below).</p>
</details>

<details>
  <summary><strong>The default port is already in use</strong></summary>
  <p>The app opens on port <code>1420</code>. The image engine tries port <code>8080</code> first and moves to a free port by itself if <code>8080</code> is taken.</p>
</details>

<details>
  <summary><strong>Using the studio from another device on your network</strong></summary>
  <p>The app only accepts connections from the computer it runs on, because it has no login. To reach it from another device on purpose, start it with <code>RAGLIC_HOST=0.0.0.0</code> (for example <code>RAGLIC_HOST=0.0.0.0 ./linux.sh</code>, or <code>set RAGLIC_HOST=0.0.0.0</code> before running <code>windows.bat</code>). Anyone on that network can then use it.</p>
</details>

<details>
  <summary><strong>ROCm does not load on an AMD Radeon GPU</strong></summary>
  <p>Check that your AMD GPU and Linux kernel support ROCm 7.13. If ROCm cannot start, the app falls back to Vulkan automatically.</p>
</details>

<details>
  <summary><strong>Linux uses the integrated GPU instead of the discrete GPU</strong></summary>
  <p>On dual-GPU Linux systems, Vulkan device order can put the integrated Intel GPU at <code>vulkan0</code> and the discrete AMD/NVIDIA GPU at <code>vulkan1</code>. The launcher now tries to prefer a discrete Vulkan device when <code>vulkaninfo --summary</code> is available. To force a device manually, start the app with <code>SD_VULKAN_DEVICE=vulkan1 ./linux.sh</code> or use another index such as <code>vulkan0</code>/<code>vulkan2</code>.</p>
</details>

<details>
  <summary><strong>Windows exits with code <code>3221225781</code> (0xC0000135)</strong></summary>
  <p>This code means Windows could not locate a required backend DLL:</p>
  <ul>
    <li><strong>For AMD/Intel Vulkan:</strong> Rerun <code>scripts/setup/setup.ps1</code>. Setup installs the required Microsoft Visual C++ x64 runtime and replaces stale Vulkan binaries with the compatible pinned build. Approve the Windows administrator prompt when it appears.</li>
    <li><strong>For NVIDIA CUDA:</strong> Install or update your NVIDIA graphics driver, then rerun the setup script to restore the CUDA runtime DLLs.</li>
  </ul>
  <p>If setup cannot install the runtime, install Microsoft's official <a href="https://aka.ms/vc14/vc_redist.x64.exe">Visual C++ Redistributable for x64</a> manually, restart Windows, and rerun setup. A custom Vulkan build is not the first fix for this exit code.</p>
</details>

<details>
  <summary><strong>Windows exits with code <code>3221225501</code> (0xC000001D)</strong></summary>
  <p>This is an illegal CPU instruction from an older machine-specific Windows backend build; it is not evidence that the model or RTX GPU is unsupported. Rerun <code>scripts/setup/setup.ps1</code> to replace the CPU/CUDA binaries with runtime-dispatched builds and install the matching CUDA 12.8 runtime. The corrected CUDA package includes Blackwell targets for RTX 50-series GPUs.</p>
</details>

<details>
  <summary><strong>Generation says the server is not responding or crashed</strong></summary>
  <p>The engine process stopped. Look at the terminal where you started the app (<code>windows.bat</code>, <code>./linux.sh</code> or <code>./mac.sh</code>) for the exact error. Common causes are an old glibc version, missing Vulkan drivers, or running out of memory.</p>
</details>

---

## <a id="building-from-source"></a>Building from source

The setup script (`scripts/setup/setup.sh`) now automates building and setting up the CUDA backend from source when selected. If you want to manually build all backends (CPU, Vulkan, and CUDA) at once, you can run the included `scripts/build/build_from_source.sh` script.

For macOS, the included `scripts/build/build_from_source.sh` builds the Metal backend and copies it to `app/backend/mac/sd`.

### Requirements
- `git`, `cmake`, `make` (or `ninja`), and a C++17 compiler (`g++` / `clang++`).
- For **CUDA**: the NVIDIA CUDA toolkit (`nvcc`) must be on your `PATH`.
- For **Vulkan**: the Vulkan SDK / loader, a compatible driver, and `glslc` (Ubuntu/Debian package: `glslc`).
- For **ROCm**: AMD ROCm development libraries.
- For **macOS Metal**: Apple Command Line Tools or Xcode.

### Build commands

```bash
# 1. Clone upstream
git clone https://github.com/leejet/stable-diffusion.cpp.git
cd stable-diffusion.cpp
mkdir build && cd build

# 2. Configure for your backend (pick ONE)
# CPU only
cmake .. -DSD_BUILD_SHARED_LIBS=ON -DCMAKE_BUILD_TYPE=Release

# CUDA
cmake .. -DSD_CUDA=ON -DSD_BUILD_SHARED_LIBS=ON -DCMAKE_BUILD_TYPE=Release

# Vulkan
cmake .. -DSD_VULKAN=ON -DSD_BUILD_SHARED_LIBS=ON -DCMAKE_BUILD_TYPE=Release

# ROCm
cmake .. -DSD_HIPBLAS=ON -DSD_BUILD_SHARED_LIBS=ON -DCMAKE_BUILD_TYPE=Release

# macOS Metal
cmake .. -DSD_METAL=ON -DSD_BUILD_SHARED_LIBS=ON -DCMAKE_BUILD_TYPE=Release

# 3. Build
cmake --build . --config Release -j$(getconf _NPROCESSORS_ONLN 2>/dev/null || sysctl -n hw.ncpu)

# 4. Copy the binaries into this project
cp bin/sd* /path/to/Raglic-Studio/app/backend/linux/<backend>/
```

After copying, rename the server binary to match what `scripts/server/serve.cjs` expects:
- Vulkan: `sd` → `sd-vulkan`
- ROCm: `sd` → `sd-rocm`

Then restart the app with `./linux.sh` (Linux) or `./mac.sh` (macOS).

---

## <a id="licensing"></a>License and credits

Raglic Studio is made and maintained by Raglic. Copyright 2026 Raglic.

Raglic Studio is free for personal use under the Raglic License - see [LICENSE](LICENSE). Commercial use and redistribution need written permission from Raglic. Third-party code keeps its own license; see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

It also bundles or downloads these open-source engines, each under its own license: [stable-diffusion.cpp](https://github.com/leejet/stable-diffusion.cpp), [llama.cpp](https://github.com/ggml-org/llama.cpp), [whisper.cpp](https://github.com/ggml-org/whisper.cpp) and [Kokoro](https://github.com/hexgrad/kokoro). Model weights are subject to their respective creators' licenses.
