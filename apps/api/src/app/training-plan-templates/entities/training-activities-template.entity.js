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
exports.TrainingActivityTemplateEntity = void 0;
var typeorm_1 = require("typeorm");
var daily_training_plan_template_entity_1 = require("./daily-training-plan-template.entity");
var TrainingActivityTemplateEntity = function () {
    var _classDecorators = [(0, typeorm_1.Entity)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _id_decorators;
    var _id_initializers = [];
    var _id_extraInitializers = [];
    var _daily_training_plan_template_decorators;
    var _daily_training_plan_template_initializers = [];
    var _daily_training_plan_template_extraInitializers = [];
    var _activity_decorators;
    var _activity_initializers = [];
    var _activity_extraInitializers = [];
    var _distance_decorators;
    var _distance_initializers = [];
    var _distance_extraInitializers = [];
    var _description_decorators;
    var _description_initializers = [];
    var _description_extraInitializers = [];
    var TrainingActivityTemplateEntity = _classThis = /** @class */ (function () {
        function TrainingActivityTemplateEntity_1() {
            this.id = __runInitializers(this, _id_initializers, void 0);
            this.daily_training_plan_template = (__runInitializers(this, _id_extraInitializers), __runInitializers(this, _daily_training_plan_template_initializers, void 0));
            this.activity = (__runInitializers(this, _daily_training_plan_template_extraInitializers), __runInitializers(this, _activity_initializers, void 0));
            this.distance = (__runInitializers(this, _activity_extraInitializers), __runInitializers(this, _distance_initializers, void 0));
            this.description = (__runInitializers(this, _distance_extraInitializers), __runInitializers(this, _description_initializers, void 0));
            __runInitializers(this, _description_extraInitializers);
        }
        return TrainingActivityTemplateEntity_1;
    }());
    __setFunctionName(_classThis, "TrainingActivityTemplateEntity");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _id_decorators = [(0, typeorm_1.PrimaryGeneratedColumn)()];
        _daily_training_plan_template_decorators = [(0, typeorm_1.ManyToOne)(function () { return daily_training_plan_template_entity_1.DailyTrainingPlanTemplateEntity; }, function (dailyTrainingPlanTemplate) { return dailyTrainingPlanTemplate.id; })];
        _activity_decorators = [(0, typeorm_1.Column)()];
        _distance_decorators = [(0, typeorm_1.Column)({ type: 'float', nullable: true })];
        _description_decorators = [(0, typeorm_1.Column)({ nullable: true })];
        __esDecorate(null, null, _id_decorators, { kind: "field", name: "id", static: false, private: false, access: { has: function (obj) { return "id" in obj; }, get: function (obj) { return obj.id; }, set: function (obj, value) { obj.id = value; } }, metadata: _metadata }, _id_initializers, _id_extraInitializers);
        __esDecorate(null, null, _daily_training_plan_template_decorators, { kind: "field", name: "daily_training_plan_template", static: false, private: false, access: { has: function (obj) { return "daily_training_plan_template" in obj; }, get: function (obj) { return obj.daily_training_plan_template; }, set: function (obj, value) { obj.daily_training_plan_template = value; } }, metadata: _metadata }, _daily_training_plan_template_initializers, _daily_training_plan_template_extraInitializers);
        __esDecorate(null, null, _activity_decorators, { kind: "field", name: "activity", static: false, private: false, access: { has: function (obj) { return "activity" in obj; }, get: function (obj) { return obj.activity; }, set: function (obj, value) { obj.activity = value; } }, metadata: _metadata }, _activity_initializers, _activity_extraInitializers);
        __esDecorate(null, null, _distance_decorators, { kind: "field", name: "distance", static: false, private: false, access: { has: function (obj) { return "distance" in obj; }, get: function (obj) { return obj.distance; }, set: function (obj, value) { obj.distance = value; } }, metadata: _metadata }, _distance_initializers, _distance_extraInitializers);
        __esDecorate(null, null, _description_decorators, { kind: "field", name: "description", static: false, private: false, access: { has: function (obj) { return "description" in obj; }, get: function (obj) { return obj.description; }, set: function (obj, value) { obj.description = value; } }, metadata: _metadata }, _description_initializers, _description_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        TrainingActivityTemplateEntity = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return TrainingActivityTemplateEntity = _classThis;
}();
exports.TrainingActivityTemplateEntity = TrainingActivityTemplateEntity;
