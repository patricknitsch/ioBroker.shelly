"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.shellyirctrlg4DynamicComponents = exports.shellyirctrlg4 = void 0;
const shellyHelperGen2 = __importStar(require("../gen2-helper"));
const shellyHelperDynamic = __importStar(require("../dynamic-helper"));
/**
 * Shelly IR Controller Gen 4 / shellyirctrlg4
 *
 * https://shelly-api-docs.shelly.cloud/gen2/Devices/Gen4/ShellyIRG4
 * https://kb.shelly.cloud/knowledge-base/shelly-ir-controller-gen4
 */
const shellyirctrlg4 = {};
exports.shellyirctrlg4 = shellyirctrlg4;
shellyHelperGen2.addIR(shellyirctrlg4, 0);
shellyHelperGen2.addIRUI(shellyirctrlg4);
// Instances are created/deleted on the device, the states are added for the existing ones only
const shellyirctrlg4DynamicComponents = {
    components: [
        { type: 'irdevice', add: shellyHelperDynamic.addIRDevice },
        { type: 'ircode', add: shellyHelperDynamic.addIRCode },
    ],
    refreshOnEvents: ['code_learned'],
};
exports.shellyirctrlg4DynamicComponents = shellyirctrlg4DynamicComponents;
//# sourceMappingURL=shellyirctrlg4.js.map