import { freezeDefinitions } from '../controlsGenerator.js'
import { LoupedeckModelId } from '../info.js'
import { LoupedeckDeviceBase } from './base.js'
import { LoupedeckCtV2ModelSpec } from './ct-v2.js'
import type { LoupedeckSerialConnection } from '../serial.js'
import type { LoupedeckDeviceOptions, ModelSpec } from './base.js'

const LoupedeckCtV1ModelSpec: ModelSpec = {
	...LoupedeckCtV2ModelSpec,
	splitTopDisplays: true,
	modelId: LoupedeckModelId.LoupedeckCtV1,

	framebufferFlush: true,
}

freezeDefinitions(LoupedeckCtV1ModelSpec.controls)

export class LoupedeckCtDeviceV1 extends LoupedeckDeviceBase {
	constructor(connection: LoupedeckSerialConnection, options: LoupedeckDeviceOptions) {
		super(connection, options, LoupedeckCtV1ModelSpec)
	}
}
