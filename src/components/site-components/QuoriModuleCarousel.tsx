import { ModuleCarousel } from "@/components/ui/ModuleCarousel";
import {
	configurator3DConfigurations,
	configurator3DModules,
} from "@/react-pages/platform/sections/configurator3d/spec";
import React from "react";

// The order the robots appear in: the full build first, then from the
// smallest build up.
const CONFIGURATION_IDS = [
	"base-torso-chest-arms-head-speaker",
	"base-speaker",
	"stand-head-speaker",
	"base-head-speaker",
	"base-torso-chest-head-speaker",
	"stand-torso-chest-arms-head-speaker",
];

/**
 * Quori in 3D across the screen, one configuration after another, as the
 * `quori.module-carousel` site component.
 */
export default function QuoriModuleCarousel() {
	return (
		<ModuleCarousel
			modules={configurator3DModules}
			configurations={configurator3DConfigurations}
			configurationIds={CONFIGURATION_IDS}
			autoAdvance
			autoAdvanceMs={6500}
		/>
	);
}
