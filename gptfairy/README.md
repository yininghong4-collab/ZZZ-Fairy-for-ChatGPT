# Fairy · H.D.D. Terminal

An unofficial, fan-made browser theme for ChatGPT inspired by the visual atmosphere of Zenless Zone Zero. No affiliation with HoYoverse or OpenAI. No original game fonts, graphics or audio files are distributed.

## Features
- Custom display name (default: **Fairy**), stored locally.
- Animated terminal, themed chat, archive and buttons.
- Local synthesized UI sounds, optional automatic read-aloud, configurable shortcuts and preferred female local TTS when available.

## Install
1. Download or clone this repository and extract it if zipped.
2. Open `chrome://extensions/` or `edge://extensions/`. Enable Developer mode, then Load unpacked. Choose the folder containing `manifest.json`.
3. Refresh `https://chatgpt.com/`. Open the extension popup to customize the name. Leave the name blank to restore Fairy.

## Privacy and compatibility
Settings are stored in browser local extension storage. The content script reads rendered replies for local speech synthesis. No account credentials, external API calls or telemetry are included in this extension. ChatGPT's own normal network activity remains unchanged. The name is a local UI label, not a model or account identity change. Native voice settings are managed by ChatGPT. Auto-read may require a prior user interaction; local voices depend on the operating system. ChatGPT UI changes may break selectors. Tested with a simulated page; live account compatibility is not guaranteed.

中文安装说明见 `安装说明.txt`。

## 0.6.1 compatibility update
The base theme no longer requires a specific composer or main element to activate. The popup includes a local connection and CSS diagnostic. After updating the downloaded files, reload the unpacked extension and refresh ChatGPT. Live browser compatibility still needs verification.

## 0.6.4
Cinematic typography using local system fonts, orange voice control, animated filmstrip borders, white text and rainbow emphasis. Browser compatibility remains under testing.

To update an unpacked installation, extract the latest repository ZIP, copy the contents of its gptfairy folder over the existing local gptfairy folder, reload the extension at chrome://extensions/ and refresh ChatGPT. Keep the original installation path to retain local settings where possible.

## 0.8.0
- Restored an original, locally rendered wallpaper and compact CRT on the home view.
- The conversation CRT stays fixed at the right edge at supported widths. It yields space on narrow windows and when ChatGPT Canvas is open.
- Animated film rails track the chat area as the sidebar opens or closes. The motion preference and system reduced-motion setting pause both rails.
- Composer styling follows the active input and its dock when ChatGPT replaces them. The extension keeps ChatGPT's original send, stop, upload, and voice controls.
