---
sidebar_position: 4
---

import useBaseUrl from '@docusaurus/useBaseUrl';

export const GuideImage = ({src, alt}) => <img src={useBaseUrl(src)} alt={alt} />;

# Soldering Guide

## Soldering aids

![Soldering aid shown in figure 9](/img/Soldering/9.webp)

![Soldering aid shown in figure 10](/img/Soldering/10.webp)

## Component-specific notes

<div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
  <div style={{width: '48%', textAlign: 'center'}}>
    <GuideImage src="/img/Soldering/7.webp" alt="Component soldering reference, figure 7" />
    <div><em>7</em></div>
  </div>
  <div style={{width: '48%', textAlign: 'center'}}>
    <GuideImage src="/img/Soldering/8.webp" alt="Component soldering reference, figure 8" />
    <div><em>8</em></div>
  </div>
</div>

- **Microphone.** Solder all the way around pin 3 (GND). A poor ground joint can make the microphone unstable when it heats up and can damage it. Tin the pads first, melt the solder with hot air, then place the microphone promptly. Follow the soldering temperature profile in the datasheet.

  ![Microphone soldering temperature profile, figure 11](/img/Soldering/11.webp)

- **Audio amplifier.** Align the `+` mark with the white dot at the upper right.
- **ESP32.** Apply a small amount of solder paste to the pad underneath the module, then solder it on a hot plate or with hot air.
- **Charge indicator LED.** The cathode goes on the left. Place the green stripe on the left or check that the tip of the triangle on the underside points left. The LED may glow faintly without a battery connected.

## Tools

- Temperature-controlled soldering iron set to 320–350 °C
- 0.8 mm leaded solder wire (60/40 or 63/37)
- Flux
- Soldering iron stand
- Solder wick or a desoldering pump
- Tweezers for placing small components
- Magnifier or microscope for inspecting joints
- Alcohol for cleaning the PCB
- Hot-air gun for removing components (optional)

## Checks after soldering

1. Inspect the joints for poor solder connections and shorts.
2. Use a multimeter to check continuity at key points.
3. Clean the flux residue from the PCB with alcohol.
4. Check for a short between power and ground.
5. Connect USB and check that the computer detects the device.
6. Measure the voltage at key test points.

## Soldering tips

1. Limit heating each joint to 3–5 seconds.
2. Clean the iron tip regularly so it transfers heat well.
3. Hold the tip at about 45° so it touches both the pad and the pin.
4. Heat the pad and pin together.
5. Take your time when placing and soldering small components.

## Common questions

### Why does solder fail to stick to a pad?

The pad may be dirty or oxidized. Apply flux and check that the iron is hot enough.

### What does a good solder joint look like?

Look for a smooth, shiny joint with a tapered profile that wets both the pad and the pin.

### How can I solder closely spaced ESP32 pins?

Use a fine iron tip and flux, or use hot air with solder paste.

### How do I check for shorts after soldering?

Use the multimeter's continuity buzzer to check for accidental connections between adjacent pins.

### What are common beginner mistakes?

Applying too much or too little solder, heating the joint for the wrong amount of time, and skipping flux.

## Next steps

1. [Flash the firmware](downloads.md) onto the board.
2. [Assemble the robot](assembly.md) by installing the PCB in the 3D-printed enclosure.
