import { config } from "/config/env.config.js";

import ServiceManager from "./managers/ServiceManager.js";
import services from "./data/services.js";

const ServiceManager = new ServiceManager(services)

console.log (ServiceManager.getServices());

console.log (`Servidor corriendo en el puerto ${config.port}`);
