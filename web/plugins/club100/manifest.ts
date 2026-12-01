import dynamic from "next/dynamic"
import type { PluginManifest } from "@/plugins/registry"

const manifest: PluginManifest = {
  key: "club100",
  name: "100 Club",
  slots: {
    "pos.gratis.actions": dynamic(() => import("./gratis-action")),
    "platform.plugin.config": dynamic(() => import("./platform-config")),
  },
}

export default manifest
