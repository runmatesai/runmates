"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenPayload = void 0;
var common_1 = require("@nestjs/common");
exports.TokenPayload = (0, common_1.createParamDecorator)(function (data, ctx) {
    var request = ctx.switchToHttp().getRequest();
    var payload = request.tokenPayload;
    if (!payload) {
        throw new common_1.UnauthorizedException('Token payload is missing');
    }
    return data ? payload[data] : payload; // Return the full payload or a specific field
});
