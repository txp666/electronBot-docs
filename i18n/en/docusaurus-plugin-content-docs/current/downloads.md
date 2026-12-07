---
id: downloads
title: Firmware and Flashing
sidebar_position: 5
---

import FirmwareFlasher from '@site/src/components/FirmwareFlasher';

# Firmware and Flashing

Flash electronBot from the browser, download a firmware image for manual flashing, or build from source.

<FirmwareFlasher defaultVersion="v2.5.3" />

## Source code

The [Xiaozhi ESP32 AI robot repository](https://github.com/txp666/xiaozhi-esp32) contains the ESP32 AI firmware, including Wi-Fi connectivity, speech recognition, and AI conversation. Use it to build or customize the firmware.

## Firmware downloads

> WebSocket debugging in the [Console](/playground) requires firmware `v2.2.6-2` or later. Earlier versions support voice interaction. The local control service at `ws://<IP>:8080/ws` was introduced in `v2.2.6-2`.

| Version | Release date | Changes | Download |
| --- | --- | --- | --- |
| v2.5.3 | 2026-12-07 | Added configurable servo min/max angle limits with stall protection and NVS persistence; updated to Xiaozhi 2.5.3. | [2.5.3](/files/electronBot2.5.3.bin) |
| v2.3.0 | 2026-07-16 | Expanded the expression set to 21. | [2.3.0](/files/electronBot2.3.0.bin) |
| v2.2.6-2 | 2026-06-16 | Added the WebSocket control service used by the Console. | [2.2.6-2](/files/electronbot2.2.6-2.bin) |
| v2.2.6 | 2026-06-10 | Smoothed the end of movements and the adaptive return to the home pose. Fixed UI issues. | [2.2.6](/files/electronBot2.2.6.bin) |
| v2.0.4 | 2025-11-03 | Updated to Xiaozhi 2.0. | [2.0.4](/files/electronBot2.0.4.bin) |
| v1.1.3 | 2025-06-13 | Added servo home-position calibration through MCP. For example, say “Calibrate the head by 10 degrees” or use a negative offset. | [1.1.3](/files/electronBot1.1.3.bin) |
| v1.1.2 | 2025-06-13 | Fixed an OTA update crash, updated to Xiaozhi 1.7.4, and added MCP control. | — |
| v1.0 | 2025-05-26 | Initial release. | — |

### Flashing tools

- [ESP32 Flash Download Tool](https://www.espressif.com.cn/sites/default/files/tools/flash_download_tool_3.9.5.zip) for Windows
- `esptool` for Linux, macOS, and Windows. Install it with `pip install esptool`.

### Merge firmware images

Choose the command for your firmware series when merging your own build.

#### v1.x (for example, v1.0, v1.1.2, or v1.1.3)

```bash
esptool.py --chip esp32s3 merge_bin -o merged-flash.bin --flash_mode dio --flash_size 16MB 0x0 build/bootloader/bootloader.bin 0x100000 build/xiaozhi.bin 0x8000 build/partition_table/partition-table.bin 0xd000 build/ota_data_initial.bin 0x10000 build/srmodels/srmodels.bin
```

#### v2.x (for example, v2.0.4, v2.2.6-2, v2.3.0, or v2.5.3)

```bash
esptool.py --chip esp32s3 merge_bin -o merged-flash.bin --flash_mode dio --flash_size 16MB 0x0 build/bootloader/bootloader.bin 0x8000 build/partition_table/partition-table.bin 0xd000 build/ota_data_initial.bin 0x20000 build/xiaozhi.bin 0x800000 build/generated_assets.bin
```

## Manual flashing

1. Download the latest firmware `.bin` file.
2. Download and install a flashing tool.
3. Connect electronBot to the computer with a USB data cable. **If this is the first time flashing the ESP32, hold BOOT before switching the robot on.**
4. Open the flashing tool and select the serial port for the robot. Select **ESP32-S3** if the tool prompts for the chip type.
5. Select the downloaded `.bin` file, enter flash address `0x0`, and set the baud rate to `921600`.
6. Click **Start** to flash the firmware.
7. **Restart the main board once flashing is complete.**

![Flash Download Tool chip and mode selection](/img/download1.webp)

![Flash Download Tool firmware, flash address, and serial port settings](/img/download2.webp)

## Troubleshooting

### Flashing fails

- Check the USB connection.
- Hold the main board's BOOT button when entering flash mode.
- Try setting the baud rate to `115200`.

### The firmware is incompatible with my hardware

- Verify that you are using the recommended ESP32 model.
- Check that the peripheral hardware matches the reference design.

## Open-source acknowledgments

- [ElectronBot](https://github.com/peng-zhihui/ElectronBot)
- [OttoDIYLib](https://github.com/OttoDIY/OttoDIYLib)
- [xiaozhi-esp32](https://github.com/78/xiaozhi-esp32)
- [OTTO_ESP32](https://github.com/txp666/OTTO_ESP32)
- [ElectronBot-Peripheral](https://github.com/maker-community/ElectronBot-Peripheral/tree/main)
