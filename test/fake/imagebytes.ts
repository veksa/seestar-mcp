import type { AlpacaImage } from "../../src/alpaca/imagebytes.js";

/** Bytes of one pixel per ImageBytes element type: Int16, Int32, Byte, UInt16. */
const ELEMENT_BYTES: Record<number, number> = { 1: 2, 2: 4, 6: 1, 8: 2 };

/** The ImageBytes header: eleven 32-bit integers. */
const HEADER_BYTES = 44;

/** Build an ImageBytes block the way a device sends it — what `decodeImageBytes` reads. */
export function encodeImageBytes(image: AlpacaImage, transmissionElementType = 8): Uint8Array {
	const bytes = ELEMENT_BYTES[transmissionElementType];
	if (!bytes) throw new Error(`encoding element type ${transmissionElementType} is not supported`);

	const buffer = new Uint8Array(HEADER_BYTES + image.width * image.height * bytes);
	const view = new DataView(buffer.buffer);
	const header = [
		1,
		0,
		0,
		0,
		HEADER_BYTES,
		2,
		transmissionElementType,
		2,
		image.width,
		image.height,
		0,
	];
	header.forEach((value, index) => {
		view.setInt32(index * 4, value, true);
	});

	let at = HEADER_BYTES;
	for (let x = 0; x < image.width; x++) {
		for (let y = 0; y < image.height; y++) {
			const value = image.pixels[y * image.width + x] ?? 0;
			switch (transmissionElementType) {
				case 1:
					view.setInt16(at, value, true);
					break;
				case 2:
					view.setInt32(at, value, true);
					break;
				case 6:
					view.setUint8(at, value);
					break;
				default:
					view.setUint16(at, value, true);
			}
			at += bytes;
		}
	}
	return buffer;
}
