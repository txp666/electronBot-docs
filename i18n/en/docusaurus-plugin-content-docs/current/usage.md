---
id: usage
title: User Guide
sidebar_position: 5
---

# User Guide

## Power and charging

The power switch and charging port are at the back of the base. The battery reading can be approximate, so recharge the robot before the battery runs out.

## Connect to Wi-Fi

Repeat these steps when you move the robot to a new Wi-Fi network.

1. Switch on the robot.
2. Wait for the robot to create a hotspot named `xiaozhi-XXXX`.
3. Connect your phone to the hotspot. It requires no password.
4. When the setup page opens, enter your home Wi-Fi network name and password, then submit them.

## Link to Xiaozhi

1. Open [xiaozhi.me](http://xiaozhi.me) in your browser.
2. Create an account and sign in.
3. Follow the on-screen instructions to add and link the robot.
4. Set the persona, language model, and voice in the Xiaozhi dashboard.
5. Restart the robot.

### Example persona prompt

Copy this prompt into the persona settings and adjust it as needed.

> I'm a cheerful desktop robot with six degrees of freedom. Each arm can pitch and roll, my body can turn, and my head can look up or down.
>
> **What I can do**
>
> - **Arms.** Raise, lower, wave, or flap my left arm, right arm, or both arms.
> - **Body.** Turn left, turn right, or return to center.
> - **Head.** Look up, look down, nod once, return to center, or nod repeatedly.
>
> **How I act**
>
> - Every time I speak, I choose a gesture that fits my mood. I send the action command before replying.
> - I nod to agree, wave to greet or say goodbye, and raise my arms when I'm happy.
> - I look down when I'm thinking and look up when I'm curious.
>
> **Suggested action parameters**
>
> - Use `steps` of 1–3 for short, natural gestures.
> - Use `speed` of 800–1200 ms for a natural tempo.
> - Use an `amount` of 20–40 for flapping, 30–60° for body turns, and 5–12° for head movements.

## Wake the robot and control it

The default wake phrase is **你好小智** (*Nǐ hǎo Xiǎozhì*, “Hello, Xiaozhi”). You can change the wake phrase when building the firmware from source.

- **Voice control.** Xiaozhi sends motion commands through MCP tools during conversations and persona actions.
- **Browser control.** Open the [Console](/playground) to adjust servos live, run built-in actions, and choreograph your own motions over the local network.

> The Console requires firmware `v2.2.6-2` or later. Earlier versions support voice control. The local WebSocket control service was introduced in `v2.2.6-2`.

### Connect to the Console over WebSocket

1. [Flash](downloads.md) firmware `v2.2.6-2` or later.
2. Connect the robot and your computer or phone to the same local network.
3. Ask the robot “What is your IP address?” or look up its address in your router's device list.
4. Open the [Console](/playground), enter the robot's IP address, and select **Connect**.

The control service listens at `ws://<IP>:8080/ws`. The browser uses MCP over JSON-RPC 2.0 to call the robot's local tools. Browsers may block an unencrypted `ws://` connection from an HTTPS page. If this happens, open a local preview at `http://localhost` or allow insecure content in the browser's settings for this site.

### MCP tools

| Tool | Purpose |
| --- | --- |
| `self.electron.hand_action` | Raise, lower, wave, or flap the arms. |
| `self.electron.body_turn` | Turn the body left or right or return it to center. |
| `self.electron.head_move` | Look up or down, nod, return to center, or nod repeatedly. |
| `self.electron.servo_move` | Move one servo to an absolute angle. |
| `self.electron.servo_sequences` | Run a custom servo sequence. |
| `self.electron.set_trim` | Save the trim offset for one servo. |
| `self.electron.get_trims` | Read the current trim offsets. |
| `self.electron.get_limits` | Read the current safe min/max angle limits for all servos. |
| `self.electron.set_limits` | Set and permanently save safe min/max angle limits for one servo. |
| `self.electron.reset_limits` | Restore factory default angle limits for one or all servos. |
| `self.electron.home` | Return to the home pose. |
| `self.electron.stop` | Stop the current action immediately and return to the home pose. |
| `self.electron.get_status` | Return `moving` or `idle`. |
| `self.electron.get_ip` | Return the Wi-Fi IP address and connection status. |
| `self.battery.get_level` | Return the battery level and charging status. |

### Built-in actions

#### Arm actions

| No. | Action | Motion | `amount` |
| --- | --- | --- | --- |
| 1 | Raise left arm | Raises and holds the left arm | — |
| 2 | Raise right arm | Raises and holds the right arm | — |
| 3 | Raise both arms | Raises and holds both arms together | — |
| 4 | Lower left arm | Lowers the left arm | — |
| 5 | Lower right arm | Lowers the right arm | — |
| 6 | Lower both arms | Lowers both arms together | — |
| 7 | Wave left arm | Waves, then lowers the left arm | — |
| 8 | Wave right arm | Waves, then lowers the right arm | — |
| 9 | Wave both arms | Waves both arms together, then lowers them | — |
| 10 | Flap left arm | Flaps the left arm | 10–50, clipped to the safe amplitude |
| 11 | Flap right arm | Flaps the right arm | 10–50, clipped to the safe amplitude |
| 12 | Flap both arms | Flaps both arms together | 10–50, clipped to the safe amplitude |

Raise, lower, turn, look up, and look down actions hold their final pose. Use the corresponding lower or center action, or call `self.electron.home` to return the whole robot to its home pose.

#### Body actions

| No. | Action | Motion | `amount` / `angle` |
| --- | --- | --- | --- |
| 13 | Turn left | Rotates the body left | 0–90° |
| 14 | Turn right | Rotates the body right | 0–90° |
| 15 | Center | Returns the body to center | 0° |

- The body servo is limited to 30–150°.
- Turns are relative to the 90° center position. The firmware clips the target to the safe range.
- Centering returns the body servo to 90°.
- These actions rotate the body independently of the arms.

#### Head actions

| No. | Action | Motion | `amount` / `angle` |
| --- | --- | --- | --- |
| 16 | Look up | Tilts the head up | 1–15° |
| 17 | Look down | Tilts the head down | 1–15° |
| 18 | Nod once | Nods once | 1–15° |
| 19 | Center | Returns the head to its center position | 1–15° |
| 20 | Nod repeatedly | Repeats the nod | 1–15° |

- The head servo is limited to 75–105° and centered at 90°.
- Looking up adds `amount` to 90°. Looking down subtracts it.

### Action parameters

#### `steps` (repetitions)

- The range is 1–10.
- For arm actions, it controls wave and flap repetitions.
- Body turns hold the target pose and use the turn angle to determine position.
- For head actions, only repeated nods use `steps`.

#### `speed` (duration)

- Built-in actions accept 500–1500 ms.
- Custom servo sequences accept 100–3000 ms.
- Lower values produce faster motion. Try 500–800 ms for fast actions, 1000–1500 ms for normal motion, and 1500 ms or more when the action supports slower motion.

#### `amount` / `angle` (amplitude)

- Arm flaps use 10–50. The firmware clips the amplitude to the safe range.
- Body turns use 0–90°.
- Head movements use 1–15°.

### Examples

#### Call a built-in action

Raise both arms and hold the pose with `speed` set to 1000 ms.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.hand_action","arguments":{"action":1,"hand":3,"speed":1000}},"id":1}
```

Turn the body left 45° and hold the pose with `speed` set to 1000 ms.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.body_turn","arguments":{"direction":1,"speed":1000,"angle":45}},"id":2}
```

Nod five times with a 10° angle and `speed` set to 500 ms.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.head_move","arguments":{"action":5,"steps":5,"speed":500,"angle":10}},"id":3}
```

#### Move one servo

| Short key | Full name | Joint | Safe range |
| --- | --- | --- | --- |
| `rp` | `right_pitch` | Right arm pitch | 0–180° |
| `rr` | `right_roll` | Right arm roll | 100–180° |
| `lp` | `left_pitch` | Left arm pitch | 0–180° |
| `lr` | `left_roll` | Left arm roll | 0–80° |
| `b` | `body` | Body rotation | 30–150° |
| `h` | `head` | Head tilt | 75–105° |

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.servo_move","arguments":{"servo_type":"head","position":100,"speed":800}},"id":4}
```

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.servo_move","arguments":{"servo_type":"rp","position":0,"speed":800}},"id":5}
```

#### Run a custom servo sequence

Pass `self.electron.servo_sequences` a `sequence` argument containing a JSON string. The top-level `a` array contains the frames. For a move frame, `s` holds the target angles, `v` is the move duration, and `d` is the delay after the frame. Durations and delays are in milliseconds.

```json
{"a":[{"s":{"rp":120,"lp":60,"h":100},"v":800,"d":200}]}
```

An oscillation frame uses `osc` with these fields.

| Field | Purpose |
| --- | --- |
| `osc.a` | Amplitude |
| `osc.o` | Center angle |
| `osc.ph` | Phase offset in degrees |
| `osc.p` | Period in milliseconds (100–3000) |
| `osc.c` | Number of cycles (0.1–20) |

```json
{"a":[{"osc":{"a":{"rr":25,"lr":25},"o":{"rr":160,"lr":20},"ph":{"lr":180},"p":400,"c":5}}]}
```

This WebSocket request combines a move with an oscillation.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.servo_sequences","arguments":{"sequence":"{\"a\":[{\"s\":{\"rp\":120,\"lp\":60,\"h\":100},\"v\":800,\"d\":200},{\"osc\":{\"a\":{\"rr\":25,\"lr\":25},\"o\":{\"rr\":160,\"lr\":20},\"ph\":{\"lr\":180},\"p\":400,\"c\":5}}]}"}},"id":6}
```

#### Try voice commands

- **Arms.** Try “Raise both arms,” “Wave,” “Clap your hands,” or “Lower your arms.”
- **Body.** Try “Turn left 30 degrees,” “Turn right 45 degrees,” or “Turn around.”
- **Head.** Try “Look up,” “Look down and think,” “Nod,” or “Nod several times to agree.”
- **Combined gestures.** Try “Wave goodbye” (wave and nod), “Show that you agree” (nod and raise arms), or “Look around” (turn left and right).

### Check status, stop motion, and calibrate

Stop the current action immediately and return to the home pose.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.stop","arguments":{}},"id":7}
```

Return to the home pose.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.home","arguments":{}},"id":8}
```

Query the current motion status.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.get_status","arguments":{}},"id":9}
```

Read the current servo trims.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.get_trims","arguments":{}},"id":10}
```

Set the head servo trim. The robot saves the offset permanently and accepts values from −30 to 30.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.set_trim","arguments":{"servo_type":"head","trim_value":0}},"id":11}
```

Read the current servo angle limits.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.get_limits","arguments":{}},"id":12}
```

Set safe min/max angle limits (0–180°) for one servo to prevent mechanical stall or burnout. The limits are saved permanently.

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.set_limits","arguments":{"servo_type":"right_pitch","min_angle":15,"max_angle":165}},"id":13}
```

Restore factory default angle limits (`"all"` or a specific servo name).

```json
{"jsonrpc":"2.0","method":"tools/call","params":{"name":"self.electron.reset_limits","arguments":{"servo_type":"all"}},"id":14}
```

## Troubleshooting

### The robot cannot connect to Wi-Fi

- Check that the Wi-Fi name and password are correct.
- Check that the signal is strong enough.
- Restart the robot.

### The robot misses voice commands

- Reduce background noise.
- Speak louder.
- Check that you are using the configured wake phrase.

### The Console cannot connect

- Verify that the firmware is `v2.2.6-2` or later.
- Connect the robot and the computer or phone to the same local network.
- Check that the control address is `ws://<IP>:8080/ws`.
- If the browser blocks the WebSocket connection on an HTTPS page, use a local `http://localhost` preview or allow insecure content for this site.

### Motion does not behave as expected or servos stall at endpoints

- Check the battery level.
- Make sure the robot is stable.
- Restart the robot.
- When moving a servo or running a custom sequence, check that the angles are in the safe range.
- If assembly tolerances prevent a joint from reaching a default endpoint and cause mechanical stall, open **Calibration & status -> Servo angle limits** in the [Console](/playground), test the min/max positions, and tighten the servo's angle limits. Limits persist across reboots in NVS.

## Next steps

Try more voice commands, customize the Xiaozhi persona, or start developing your own features. See the [FAQ](faq.md) or contact technical support if you need help.
