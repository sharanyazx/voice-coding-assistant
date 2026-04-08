# Voice Coding Assistant: System Architecture

The Voice Coding Assistant is a VS Code extension designed to enable hands-free coding through voice commands. It leverages state-of-the-art AI for speech recognition and code generation.

## Architecture Overview

![System Architecture Diagram](file:///C:/Users/NEW/.gemini/antigravity/brain/e8d58686-cbec-45a9-9a49-2d66c8016ee4/voice_coding_assistant_architecture_1774711324408.png)

### Core Components

```mermaid
graph TD
    subgraph "Input Layer"
        User([User Voice]) --> VR[Voice Recorder]
        VR --> WW[Wake Word Detector]
    end

    subgraph "Processing Layer"
        WW --> STT[Deepgram STT]
        STT --> CP[Command Parser]
        CP --> AE[AI Engine - OpenRouter]
        STT --> AE
    end

    subgraph "Action Layer"
        AE --> VC[VS Code Controller]
        CP --> VC
        VC --> Editor[(VS Code Editor)]
    end

    subgraph "Feedback Layer"
        VC --> VF[Voice Feedback - TTS]
        AE --> VF
        VF --> Audio([Audio Output / UI Notification])
    end

    subgraph "Management Layer"
        EM[Extension Entry Point] --> VMM[Voice Mode Manager]
        VMM --> VR
        VMM --> WW
        VMM --> VC
        VMM --> AE
        VMM --> VF
    end
```

## Component Breakdown

### 1. Management Layer
*   **Extension Entry Point (`extension.ts`)**: Initializes the extension, registers commands, and sets up status bar items.
*   **Voice Mode Manager (`voiceModeManager.ts`)**: The "brain" of the extension. It manages states (Idle, Listening, Processing) and coordinates between input, processing, and playback.

### 2. Input Layer
*   **Voice Recorder (`voiceRecorder.ts`)**: Handles low-level audio recording using `node-record-lpcm16`.
*   **Wake Word Detector (`wakeWordDetector.ts`)**: Continuously monitors audio for specific trigger phrases (e.g., "Hey Assistant") to activate the full processing pipeline.

### 3. Processing Layer
*   **Speech To Text (`speechToText.ts`)**: Sends recorded audio buffers to the **Deepgram API** for high-accuracy transcription, optimized for technical and coding terminology.
*   **Command Parser (`commandParser.ts`)**: A hybrid system that uses regex and rule-based logic to handle common editor commands (navigation, selection, files) quickly without AI overhead.
*   **AI Engine (`aiEngine.ts`)**: Leverages **OpenRouter** to access powerful LLMs (DeepSeek, GPT-4, Claude). It handles complex code generation, refactoring requests, and natural language "intent" analysis.

### 4. Action Layer
*   **VS Code Controller (`vscodeController.ts`)**: The bridge to the editor's internals. It translates parsed commands into VS Code API calls.

### 5. Feedback Layer
*   **Voice Feedback (`voiceFeedback.ts`)**: Provides multi-modal feedback using TTS to verbally confirm successful actions or explain errors.

## Data Flow
1.  **Microphone** captures raw audio.
2.  **Voice Recorder** streams audio to the **Wake Word Detector**.
3.  Upon activation, audio is sent to **Deepgram** for transcription.
4.  The **Command Parser** checks for direct editor commands.
5.  If not a direct command, the **AI Engine** processes the text to generate code or complex intent.
6.  The **VS Code Controller** executes the resulting action in the active editor.
7.  **Voice Feedback** confirms the action to the user.
