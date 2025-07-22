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
exports.DailyTrainingPlanTemplateEntity = void 0;
var typeorm_1 = require("typeorm");
var training_plan_template_entity_1 = require("./training-plan-template.entity");
var DailyTrainingPlanTemplateEntity = function () {
    var _classDecorators = [(0, typeorm_1.Entity)()];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _id_decorators;
    var _id_initializers = [];
    var _id_extraInitializers = [];
    var _training_plan_template_decorators;
    var _training_plan_template_initializers = [];
    var _training_plan_template_extraInitializers = [];
    var _sequence_number_decorators;
    var _sequence_number_initializers = [];
    var _sequence_number_extraInitializers = [];
    var _intensity_decorators;
    var _intensity_initializers = [];
    var _intensity_extraInitializers = [];
    var _notes_decorators;
    var _notes_initializers = [];
    var _notes_extraInitializers = [];
    var _created_at_decorators;
    var _created_at_initializers = [];
    var _created_at_extraInitializers = [];
    var DailyTrainingPlanTemplateEntity = _classThis = /** @class */ (function () {
        function DailyTrainingPlanTemplateEntity_1() {
            this.id = __runInitializers(this, _id_initializers, void 0);
            this.training_plan_template = (__runInitializers(this, _id_extraInitializers), __runInitializers(this, _training_plan_template_initializers, void 0));
            this.sequence_number = (__runInitializers(this, _training_plan_template_extraInitializers), __runInitializers(this, _sequence_number_initializers, void 0));
            this.intensity = (__runInitializers(this, _sequence_number_extraInitializers), __runInitializers(this, _intensity_initializers, void 0));
            this.notes = (__runInitializers(this, _intensity_extraInitializers), __runInitializers(this, _notes_initializers, void 0));
            this.created_at = (__runInitializers(this, _notes_extraInitializers), __runInitializers(this, _created_at_initializers, void 0));
            __runInitializers(this, _created_at_extraInitializers);
        }
        return DailyTrainingPlanTemplateEntity_1;
    }());
    __setFunctionName(_classThis, "DailyTrainingPlanTemplateEntity");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _id_decorators = [(0, typeorm_1.PrimaryGeneratedColumn)()];
        _training_plan_template_decorators = [(0, typeorm_1.ManyToOne)(function () { return training_plan_template_entity_1.TrainingPlanTemplateEntity; }, function (trainingPlanTemplate) { return trainingPlanTemplate.id; })];
        _sequence_number_decorators = [(0, typeorm_1.Column)()];
        _intensity_decorators = [(0, typeorm_1.Column)({ type: 'int' })];
        _notes_decorators = [(0, typeorm_1.Column)()];
        _created_at_decorators = [(0, typeorm_1.Column)({ type: 'timestamp', default: function () { return 'CURRENT_TIMESTAMP'; } })];
        __esDecorate(null, null, _id_decorators, { kind: "field", name: "id", static: false, private: false, access: { has: function (obj) { return "id" in obj; }, get: function (obj) { return obj.id; }, set: function (obj, value) { obj.id = value; } }, metadata: _metadata }, _id_initializers, _id_extraInitializers);
        __esDecorate(null, null, _training_plan_template_decorators, { kind: "field", name: "training_plan_template", static: false, private: false, access: { has: function (obj) { return "training_plan_template" in obj; }, get: function (obj) { return obj.training_plan_template; }, set: function (obj, value) { obj.training_plan_template = value; } }, metadata: _metadata }, _training_plan_template_initializers, _training_plan_template_extraInitializers);
        __esDecorate(null, null, _sequence_number_decorators, { kind: "field", name: "sequence_number", static: false, private: false, access: { has: function (obj) { return "sequence_number" in obj; }, get: function (obj) { return obj.sequence_number; }, set: function (obj, value) { obj.sequence_number = value; } }, metadata: _metadata }, _sequence_number_initializers, _sequence_number_extraInitializers);
        __esDecorate(null, null, _intensity_decorators, { kind: "field", name: "intensity", static: false, private: false, access: { has: function (obj) { return "intensity" in obj; }, get: function (obj) { return obj.intensity; }, set: function (obj, value) { obj.intensity = value; } }, metadata: _metadata }, _intensity_initializers, _intensity_extraInitializers);
        __esDecorate(null, null, _notes_decorators, { kind: "field", name: "notes", static: false, private: false, access: { has: function (obj) { return "notes" in obj; }, get: function (obj) { return obj.notes; }, set: function (obj, value) { obj.notes = value; } }, metadata: _metadata }, _notes_initializers, _notes_extraInitializers);
        __esDecorate(null, null, _created_at_decorators, { kind: "field", name: "created_at", static: false, private: false, access: { has: function (obj) { return "created_at" in obj; }, get: function (obj) { return obj.created_at; }, set: function (obj, value) { obj.created_at = value; } }, metadata: _metadata }, _created_at_initializers, _created_at_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        DailyTrainingPlanTemplateEntity = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return DailyTrainingPlanTemplateEntity = _classThis;
}();
exports.DailyTrainingPlanTemplateEntity = DailyTrainingPlanTemplateEntity;
