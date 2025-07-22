"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserEntity = void 0;
var typeorm_1 = require("typeorm");
var UserEntity = function () {
    var _classDecorators = [(0, typeorm_1.Entity)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _id_decorators;
    var _id_initializers = [];
    var _id_extraInitializers = [];
    var _firebaseUid_decorators;
    var _firebaseUid_initializers = [];
    var _firebaseUid_extraInitializers = [];
    var _email_decorators;
    var _email_initializers = [];
    var _email_extraInitializers = [];
    var _photoURL_decorators;
    var _photoURL_initializers = [];
    var _photoURL_extraInitializers = [];
    var _name_decorators;
    var _name_initializers = [];
    var _name_extraInitializers = [];
    var _averagePace_decorators;
    var _averagePace_initializers = [];
    var _averagePace_extraInitializers = [];
    var _motivation_decorators;
    var _motivation_initializers = [];
    var _motivation_extraInitializers = [];
    var _frequency_decorators;
    var _frequency_initializers = [];
    var _frequency_extraInitializers = [];
    var _goal_decorators;
    var _goal_initializers = [];
    var _goal_extraInitializers = [];
    var UserEntity = _classThis = /** @class */ (function () {
        function UserEntity_1() {
            this.id = __runInitializers(this, _id_initializers, void 0);
            this.firebaseUid = (__runInitializers(this, _id_extraInitializers), __runInitializers(this, _firebaseUid_initializers, void 0));
            this.email = (__runInitializers(this, _firebaseUid_extraInitializers), __runInitializers(this, _email_initializers, void 0));
            this.photoURL = (__runInitializers(this, _email_extraInitializers), __runInitializers(this, _photoURL_initializers, void 0));
            this.name = (__runInitializers(this, _photoURL_extraInitializers), __runInitializers(this, _name_initializers, void 0));
            this.averagePace = (__runInitializers(this, _name_extraInitializers), __runInitializers(this, _averagePace_initializers, void 0));
            this.motivation = (__runInitializers(this, _averagePace_extraInitializers), __runInitializers(this, _motivation_initializers, void 0));
            this.frequency = (__runInitializers(this, _motivation_extraInitializers), __runInitializers(this, _frequency_initializers, void 0));
            this.goal = (__runInitializers(this, _frequency_extraInitializers), __runInitializers(this, _goal_initializers, void 0));
            __runInitializers(this, _goal_extraInitializers);
        }
        return UserEntity_1;
    }());
    __setFunctionName(_classThis, "UserEntity");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _id_decorators = [(0, typeorm_1.PrimaryGeneratedColumn)()];
        _firebaseUid_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        _email_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        _photoURL_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        _name_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        _averagePace_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        _motivation_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        _frequency_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        _goal_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        __esDecorate(null, null, _id_decorators, { kind: "field", name: "id", static: false, private: false, access: { has: function (obj) { return "id" in obj; }, get: function (obj) { return obj.id; }, set: function (obj, value) { obj.id = value; } }, metadata: _metadata }, _id_initializers, _id_extraInitializers);
        __esDecorate(null, null, _firebaseUid_decorators, { kind: "field", name: "firebaseUid", static: false, private: false, access: { has: function (obj) { return "firebaseUid" in obj; }, get: function (obj) { return obj.firebaseUid; }, set: function (obj, value) { obj.firebaseUid = value; } }, metadata: _metadata }, _firebaseUid_initializers, _firebaseUid_extraInitializers);
        __esDecorate(null, null, _email_decorators, { kind: "field", name: "email", static: false, private: false, access: { has: function (obj) { return "email" in obj; }, get: function (obj) { return obj.email; }, set: function (obj, value) { obj.email = value; } }, metadata: _metadata }, _email_initializers, _email_extraInitializers);
        __esDecorate(null, null, _photoURL_decorators, { kind: "field", name: "photoURL", static: false, private: false, access: { has: function (obj) { return "photoURL" in obj; }, get: function (obj) { return obj.photoURL; }, set: function (obj, value) { obj.photoURL = value; } }, metadata: _metadata }, _photoURL_initializers, _photoURL_extraInitializers);
        __esDecorate(null, null, _name_decorators, { kind: "field", name: "name", static: false, private: false, access: { has: function (obj) { return "name" in obj; }, get: function (obj) { return obj.name; }, set: function (obj, value) { obj.name = value; } }, metadata: _metadata }, _name_initializers, _name_extraInitializers);
        __esDecorate(null, null, _averagePace_decorators, { kind: "field", name: "averagePace", static: false, private: false, access: { has: function (obj) { return "averagePace" in obj; }, get: function (obj) { return obj.averagePace; }, set: function (obj, value) { obj.averagePace = value; } }, metadata: _metadata }, _averagePace_initializers, _averagePace_extraInitializers);
        __esDecorate(null, null, _motivation_decorators, { kind: "field", name: "motivation", static: false, private: false, access: { has: function (obj) { return "motivation" in obj; }, get: function (obj) { return obj.motivation; }, set: function (obj, value) { obj.motivation = value; } }, metadata: _metadata }, _motivation_initializers, _motivation_extraInitializers);
        __esDecorate(null, null, _frequency_decorators, { kind: "field", name: "frequency", static: false, private: false, access: { has: function (obj) { return "frequency" in obj; }, get: function (obj) { return obj.frequency; }, set: function (obj, value) { obj.frequency = value; } }, metadata: _metadata }, _frequency_initializers, _frequency_extraInitializers);
        __esDecorate(null, null, _goal_decorators, { kind: "field", name: "goal", static: false, private: false, access: { has: function (obj) { return "goal" in obj; }, get: function (obj) { return obj.goal; }, set: function (obj, value) { obj.goal = value; } }, metadata: _metadata }, _goal_initializers, _goal_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        UserEntity = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return UserEntity = _classThis;
}();
exports.UserEntity = UserEntity;
