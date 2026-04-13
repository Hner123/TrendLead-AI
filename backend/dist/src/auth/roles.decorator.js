"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RequireOrgRoles = exports.REQUIRED_ROLES_KEY = void 0;
const common_1 = require("@nestjs/common");
exports.REQUIRED_ROLES_KEY = 'required_roles';
const RequireOrgRoles = (...roles) => (0, common_1.SetMetadata)(exports.REQUIRED_ROLES_KEY, roles);
exports.RequireOrgRoles = RequireOrgRoles;
//# sourceMappingURL=roles.decorator.js.map