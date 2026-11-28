---
sidebar_position: 1
---

import Link from '@docusaurus/Link';

# electronBot

electronBot is an open-source desktop robot you can build yourself. This site covers the ESP32 version, which uses ESP-IDF and adds the Xiaozhi AI assistant.

![electronBot robot](/img/electronBot.webp)

## What is the ESP32 AI version of electronBot?

Peng Zhihui designed the original electronBot as a small desktop robot inspired by EVE from WALL-E. It can display images sent over USB and has six degrees of freedom. Each arm can roll and pitch, and the neck and waist each have one joint. Modified servos report their joint angles. The ESP32 version adds voice and AI features through Xiaozhi.

### Xiaozhi features

- **Connectivity** via Wi-Fi or an ML307 Cat.1 4G module
- **BOOT button controls** to wake or interrupt the assistant with a short or long press
- **Offline voice wake-up** powered by ESP-SR
- **Streaming voice conversations** over WebSocket or UDP
- **Multilingual speech recognition** in Mandarin, Cantonese, English, Japanese, and Korean through SenseVoice
- **Speaker identification** through 3D Speaker
- **Text-to-speech** through Volcano Engine or CosyVoice
- **Large language models** including Qwen, DeepSeek, and Doubao
- **Custom personas** with configurable prompts and voices
- **Short-term memory** that summarizes each conversation turn
- **OLED and LCD support** for displaying signal strength or conversation content
- **Animated expressions** on the LCD
- **Multilingual interface** with Chinese, English, and other languages

## What the guides cover

- Building the ESP32 AI version of electronBot from scratch
- Finding the electronic components and materials
- Assembling the robot with step-by-step instructions
- Flashing the ESP32 and setting up Xiaozhi
- Troubleshooting common problems

## Build your electronBot

<div className="container">
  <div className="row">
    <div className="col col--6">
      <div className="card">
        <div className="card__header">
          <h3>Getting started</h3>
        </div>
        <div className="card__body">
          <p>Review the tools and skills you need before you start.</p>
        </div>
        <div className="card__footer">
          <Link to="/docs/getting-started" className="button button--primary button--block">Read the getting started guide</Link>
        </div>
      </div>
    </div>
    <div className="col col--6">
      <div className="card">
        <div className="card__header">
          <h3>Get the parts</h3>
        </div>
        <div className="card__body">
          <p>Find the components, 3D print files, and purchasing options.</p>
        </div>
        <div className="card__footer">
          <Link to="/docs/bom" className="button button--primary button--block">View the parts list</Link>
        </div>
      </div>
    </div>
  </div>
</div>
