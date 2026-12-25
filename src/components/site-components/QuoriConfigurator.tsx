import { Configurator3D } from "@/components/ui/Configurator3D";
import {
	configurator3DConfigurations,
	configurator3DInitialConfigurationId,
	configurator3DModules,
} from "@/react-pages/platform/sections/configurator3d/spec";
import React from "react";

/**
 * Quori's 3D configurator, as the `quori.configurator` site component.
 * The address keeps the chosen configuration (`?config=`), so a link
 * opens it as it was shared.
 */
export default function QuoriConfigurator() {
	return (
		<Configurator3D
			initialConfigurationId={configurator3DInitialConfigurationId}
			configurations={configurator3DConfigurations}
			modules={configurator3DModules}
			worldOffset={[0, -0.8, 0]}
			urlSync
			urlParam="config"
		/>
	);
}
